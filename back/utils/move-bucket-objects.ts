import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { config } from "dotenv";
import {
  CopyObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
  paginateListObjectsV2,
  S3Client,
} from "@aws-sdk/client-s3";

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      prefix: { type: "string" },
      "strip-prefix": { type: "boolean", default: false },
      "delete-source": { type: "boolean", default: false },
    },
  });
  const [source, destination] = positionals;
  if (positionals.length !== 2 || !source || !destination || source === destination) {
    throw new Error("Usage: move-bucket-objects.ts <source> <destination> [--prefix products/ [--strip-prefix]] [--delete-source]");
  }
  if (values["strip-prefix"] && !values.prefix) {
    throw new Error("--strip-prefix requires a nonempty --prefix.");
  }

  config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });
  const { R2_ACCOUNT, ACCESS, SECRET_ACCESS } = process.env;
  if (!R2_ACCOUNT || !ACCESS || !SECRET_ACCESS) {
    throw new Error("Set R2_ACCOUNT, ACCESS, and SECRET_ACCESS in back/.env or the environment.");
  }

  const s3 = new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: ACCESS, secretAccessKey: SECRET_ACCESS },
  });

  try {
    const keys: string[] = [];
    for await (const page of paginateListObjectsV2({ client: s3 }, {
      Bucket: source,
      Prefix: values.prefix,
    })) {
      for (const object of page.Contents ?? []) {
        if (object.Key !== undefined && !(values["strip-prefix"] && object.Key === values.prefix)) {
          keys.push(object.Key);
        }
      }
    }

    for (const key of keys) {
      const sourceObject = { Bucket: source, Key: key };
      const targetKey = values["strip-prefix"] ? key.slice(values.prefix!.length) : key;
      const targetObject = { Bucket: destination, Key: targetKey };
      const original = await s3.send(new HeadObjectCommand(sourceObject));
      if (!original.ETag) throw new Error(`Missing source ETag for ${key}`);

      const existing = await s3.send(new HeadObjectCommand(targetObject)).catch((error: unknown) => {
        if (typeof error === "object" && error !== null &&
            "$metadata" in error &&
            (error.$metadata as { httpStatusCode?: number } | undefined)?.httpStatusCode === 404) {
          return undefined;
        }
        throw error;
      });

      let copied = existing;
      let expectedETag = original.ETag;
      if (!copied) {
        const copy = new CopyObjectCommand({
          ...targetObject,
          CopySource: [source, ...key.split("/")].map(encodeURIComponent).join("/"),
          CopySourceIfMatch: original.ETag,
          MetadataDirective: "COPY",
        });
        copy.middlewareStack.add(
          (next) => async (args) => {
            const request = args.request as { headers: Record<string, string> };
            request.headers["cf-copy-destination-if-none-match"] = "*";
            return next(args);
          },
          { name: "preventDestinationOverwrite", step: "build" },
        );
        const result = await s3.send(copy);
        if (!result.CopyObjectResult?.ETag) throw new Error(`Missing copy ETag for ${key}`);
        expectedETag = result.CopyObjectResult.ETag;
        copied = await s3.send(new HeadObjectCommand(targetObject));
      }

      if (copied.ETag !== expectedETag ||
          copied.ContentLength !== original.ContentLength ||
          copied.ContentType !== original.ContentType) {
        throw new Error(`Destination verification failed for ${key}. Source preserved.`);
      }

      if (values["delete-source"]) {
        const current = await s3.send(new HeadObjectCommand(sourceObject));
        if (current.ETag !== original.ETag ||
            current.LastModified?.getTime() !== original.LastModified?.getTime()) {
          throw new Error(`Source changed during the move for ${key}. Source preserved.`);
        }
        await s3.send(new DeleteObjectCommand(sourceObject));
      }
      console.log(`${values["delete-source"] ? "Moved" : "Verified"} ${key} -> ${targetKey}`);
    }

    console.log(`Processed ${keys.length} object(s) from ${source} to ${destination}.`);
  } finally {
    s3.destroy();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

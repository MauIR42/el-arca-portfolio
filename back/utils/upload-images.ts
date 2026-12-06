import "dotenv/config";
import { randomUUID } from "node:crypto";
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { db, pool } from "@/db/client";
import { mediaTable, productImageTable } from "@/db/schema";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const directory = fileURLToPath(new URL("../../image source/final/", import.meta.url));
const bucket = "el-arca-dev";

const S3 = new S3Client({
	region: "auto",
	endpoint: `https://${process.env.R2_ACCOUNT!}.r2.cloudflarestorage.com`,
	credentials: {
		accessKeyId: process.env.ACCESS!,
		secretAccessKey: process.env.SECRET_ACCESS!,
	},
});

const imgs: Record<string, { id: number; sortOrder: number }> = {
  'Cinco cuadernos artesanales sobre fondo blanco.webp': { id: 1, sortOrder: 1 },
  'Cuaderno rosa Lety con mariposas moradas.webp': { id: 2, sortOrder: 1 },
  'Cuatro cuadernos espiral personalizados sobre fondo blanco.webp': { id: 4, sortOrder: 1 },
  'Cuatro cuadernos coloridos sobre fondo blanco.webp': { id: 3, sortOrder: 1 },
  'Tres cuadernos rosas con muñecas.webp': { id: 5, sortOrder: 1 },
  'Organizador azul con niña y margaritas.webp': { id: 6, sortOrder: 1 },
  'Organizador de madera azul con abeja.webp': { id: 7, sortOrder: 1 },
  'Organizador lavanda con regla y transportador.webp': { id: 8, sortOrder: 1 },
  'Organizador rosa con abeja amarilla.webp': { id: 9, sortOrder: 1 },
  'Organizador de escritorio naranja y amarillo.webp': { id: 10, sortOrder: 1 },
  'Organizador de escritorio rosa con abeja.webp': { id: 11, sortOrder: 1 },
  'Organizador de escritorio turquesa y lavanda.webp': { id: 12, sortOrder: 1 },
  'Organizador rosa de escritorio con cajón abierto.webp': { id: 13, sortOrder: 2 },
  'Organizador rosa Mtra. Laura sobre fondo blanco.webp': { id: 13, sortOrder: 1 },
};

async function seedImageMetadata() {
  const files = readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(png|jpe?g|webp)$/i.test(entry.name));
  if (files.length === 0) throw new Error(`No images found in ${directory}`);

  const images: {
    media: typeof mediaTable.$inferInsert;
    link: Omit<typeof productImageTable.$inferInsert, "mediaId">;
  }[] = [];

  for (const file of files) {
    const imageConfig = imgs[file.name];
    if (!imageConfig) throw new Error(`No product ID mapped for ${file.name}`);
    const { id: productId, sortOrder } = imageConfig;

    const objectKey = `products/${productId}/${randomUUID()}`;
    const { data, info } = await sharp(path.join(file.parentPath, file.name))
      .autoOrient()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true });

    // This seed prepares database metadata only. Upload to R2 before
    // inserting these rows when enabling the object upload.
	const response = await S3.send(
		new PutObjectCommand({
			Bucket: bucket,
			Key: objectKey,
			Body: data,
			ContentType: "image/webp",
		}),
	);

	console.log(`Uploaded successfully. ETag: ${response.ETag}`);
    images.push({
      media: {
        bucket,
        objectKey,
        contentType: "image/webp",
        sizeBytes: BigInt(info.size),
        originalFilename: file.name,
        width: info.width,
        height: info.height,
      },
      link: { productId, sortOrder, altText: path.parse(file.name).name },
    });
  }

  await db.transaction(async (tx) => {
    const inserted = await tx.insert(mediaTable).values(images.map(({ media }) => media))
      .returning({ id: mediaTable.id, objectKey: mediaTable.objectKey });
    const mediaIds = new Map(inserted.map(({ objectKey, id }) => [objectKey, id]));

    await tx.insert(productImageTable).values(images.map(({ media, link }) => {
      const mediaId = mediaIds.get(media.objectKey);
      if (mediaId === undefined) throw new Error(`No inserted media row for ${media.objectKey}`);
      return { ...link, mediaId };
    }));
  });

  console.log(`Inserted metadata and product links for ${images.length} images.`);
}

try {
  await seedImageMetadata();
} finally {
  await pool.end();
}

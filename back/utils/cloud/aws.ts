import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import  { StorageBase } from "./main";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";


export class Storage extends StorageBase {

    readonly connection: S3Client;
    constructor(access:string,secret:string,account:string){
        super(access,secret, account);

        this.connection = new S3Client({
            region: "auto",
            endpoint: this.endpoint,
            requestChecksumCalculation: "WHEN_REQUIRED",
            credentials: {
                accessKeyId: access,
                secretAccessKey: secret,
            },
        });

    }

    async getPresign(bucket: string, key: string): Promise<string> {
        return getSignedUrl(
            this.connection,
            new GetObjectCommand({ Bucket: bucket, Key: key }),
            { expiresIn: 3600 },
        );
    }

    async putPresign(bucket: string, key: string, contentType: string): Promise<string> {
        console.log(bucket)
        return getSignedUrl(
            this.connection,
            new PutObjectCommand({
                Bucket: bucket,
                Key: key,
                ContentType: contentType,
            }),
            { expiresIn: 3600 },
        );
    }
}

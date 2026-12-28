import { extend } from "zod/mini";



export abstract class Cloud{
    access: string = '';
    secret: string = '';

    constructor(access:string,secret:string){
        this.access = access;
        this.secret = secret;
    }


}


export abstract class StorageBase extends  Cloud{

    endpoint: string = '';

    constructor(access:string,secret:string,account:string){
        super(access,secret);
        this.endpoint = `https://${account!}.r2.cloudflarestorage.com`
    }

    abstract getPresign(bucket: string, key:string): Promise<string>
    abstract putPresign(bucket: string, key:string, contentType: string): Promise<string>
}
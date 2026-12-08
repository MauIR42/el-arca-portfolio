import 'dotenv/config';

export function buildPublicImageUrl(key: string){
    let publicDomain = process.env.R2_URL;
    return `${publicDomain}/${key}`
}
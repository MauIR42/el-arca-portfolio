import 'dotenv/config';

export function buildPublicImageUrl(key: string){
    let bucket = process.env.PRODUCT_BUCKET;
    let publicDomain = process.env.PUBLIC_PRODUCTS;
    return `https://pub-${publicDomain}.r2.dev/${key}`
}
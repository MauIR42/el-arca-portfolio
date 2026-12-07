import { SocialMedias } from "../ui/socials";


export function Footer(){
    return (<div>
        <div className="flex flex-col items-center justify-between gap-4 bg-white px-4 py-6 text-center text-gray-600 sm:px-6 md:flex-row md:text-left">
            <div>
                <h3 className="text-primary font-heading text-3xl">Carpintería el arca</h3>
                <p>Creando con amor desde 2000</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
                <p className="hidden lg:block">Revisa nuestras redes sociales: </p>
                <SocialMedias></SocialMedias>
            </div>
        </div>
        
    </div>);
}

import Image from "next/image";
import { Button } from "../components/ui/button";
import { FaArrowRight } from "react-icons/fa";
import { IoHammerOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { LuAward } from "react-icons/lu";
import { JSX } from "react/jsx-runtime";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: string;
};


const icons: Record<string, JSX.Element>  = {
  'hammer': <IoHammerOutline className="text-4xl text-primary" /> ,
  'heart': <CiHeart className="text-4xl text-primary" />,
  'award': <LuAward className="text-4xl text-primary" />

}
function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <article className="text-black flex flex-col items-center justify-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFE5EC] to-[#E5F4FF] rounded-2xl mb-4">
        {icons[icon]}
      </div>
      <h3 className="mb-3 text-center"><b>{title}</b></h3>
      <p className="text-center">{description}</p>
      
    </article>
  );
}

function ExampleCard({ title, description, imageSrc }: { title: string; description: string; imageSrc: string }) {
  return (
    <div className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white
      group shadow-md transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image src={imageSrc} alt={title} width={400} height={300} className="relative  w-full h-full object-cover overflow-hidden 
        motion-safe:group-hover:scale-105 transition-transform duration-300 " />
        <div className="absolute inset-0  bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="flex-1 p-5 text-center">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF]">
      {/* <main className="flex flex-1 w-full  flex-col items-center justify-between   bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] sm:items-start"> */}
        <div className="flex flex-col justify-center">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 text-black sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12 lg:px-8 lg:py-20">
            <div className="flex min-w-0 flex-col items-start gap-4">
              <div className="px-3 rounded-full bg-pinkgradientstop text-center mb-4 py-2">
                <p className=" text-primary  ">Hecho con cuidado</p>
              </div>
              <h1 className="text-balance text-3xl leading-tight text-gray-900 sm:text-5xl lg:text-6xl">Creando hermosos momentos de madera</h1>
              <h3 className="text-base leading-relaxed sm:text-xl">Desde manualidades personalizadas para
                tus celebraciones especiales a muebles 
                de todo tipo, te traemos tus proyectos de madera
                a la realidad con dedicación y técnica.</h3>
                <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap">
                  <a href="gallery" className="cursor-pointer rounded-full bg-primary px-4 py-3 text-center font-bold text-white hover:bg-primaryhover">
                    Ve nuestra galería
                    <FaArrowRight className="ml-2 inline" />
                  </a>
                  <Button className="rounded-full bg-white px-4 py-3 font-bold text-gray-700 hover:bg-gray-100">
                    Contáctanos
                  </Button>
                </div>
                
            </div>
            <div className="flex min-w-0 items-center justify-center">
              <Image
                src="/images/landing-1.jpg"
                alt="Landing Image"
                width={1080}
                height={1620}
                className="aspect-[4/3] w-full max-w-lg rounded-xl object-cover lg:aspect-square"
              />
            </div>

          </div>
        </div>
        
        <section className="bg-white py-10 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            <FeatureCard title="Expert Craftsmanship" description="Every piece is handcrafted with attention to detail and passion." icon="hammer"></FeatureCard>
            <FeatureCard title="Made with Love" description="Each creation tells a story and carries the warmth of handmade quality." icon="heart"></FeatureCard>
            <FeatureCard title="Custom Designs" description="Personalized creations tailored to your special moments and needs." icon="award"></FeatureCard>
          </div>
        </section>

        <section className="flex flex-col items-center gap-5 bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] px-4 py-10 text-center text-black sm:px-6 sm:py-16 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 sm:text-5xl"> Nuestras creaciones</h3>
          <p>Explora en nuestro sitio nuestros trabajos en madera que tenemos para ti</p>
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ExampleCard title="Manualidades" description="Para todos sus eventos: bodas, cumpleaños, festividades escolares." imageSrc="/images/creation1.jpg" />
            <ExampleCard title="Muebles finos" description="Desde cajones y puertas hasta cocinas, dormitorios y estudios completos" imageSrc="/images/creation2.jpg" />
            <ExampleCard title="Decoraciones para la casa" description="Bonitos portaretratos, soportes para la cocina o balcón" imageSrc="/images/creation3.jpg" />
          </div>
          <div className="flex justify-center mt-8">
            <a href="gallery" className="cursor-pointer rounded-full bg-primary px-4 py-3 text-center font-bold text-white hover:bg-primaryhover">
              Ve nuestra galería
              <FaArrowRight className="ml-2 inline" />
            </a>
          </div>
        </section>
        {/* landing */}
        {/* badges */}
        {/* examples */}
      {/* </main> */}
    </div>
  );
}

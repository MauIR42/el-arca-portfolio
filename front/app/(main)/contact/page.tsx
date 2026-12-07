import { IoCallOutline } from "react-icons/io5";
import { SlLocationPin } from "react-icons/sl";
import { MdOutlineMail } from 'react-icons/md';
import { LuSend } from "react-icons/lu";
import WhislistSummary from "@/app/components/contact/whislist";
import { Suspense } from "react";


export function ContactElement(contact: {icon:string, text: string, title:string}){
    let icons: Record<string,any>= {
        "call": <IoCallOutline className="mx-auto text-center my-auto" size={24}></IoCallOutline>,
        "location": <SlLocationPin className="mx-auto text-center my-auto" size={24}></SlLocationPin>,
        "mail": <MdOutlineMail className="mx-auto text-center my-auto" size={24}></MdOutlineMail>
    }
    return (<div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 justify-center rounded-full bg-pinkgradientstop text-primary">{icons[contact.icon]}</div>
        <div className="min-w-0">
            <p className="text-xs text-black">{contact.title}</p>
            <p className="wrap-anywhere">{contact.text}</p>
        </div>
    </div>)
}

export default function Home() {
    
    return <div className="min-h-screen  bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] text-black">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
            <div className="mb-8">
                <h1 className="mb-4 text-center text-3xl font-bold sm:text-5xl">Contactanos</h1>
                <p className="mx-auto max-w-2xl text-center text-base text-gray-600 sm:text-xl"> ¿Lista para iniciar tu proyecto de carpintería a la medida?
                    Mandanos un mensaje y estaremos de vuelta contigo muy pronto.</p>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-12">
                <div className="space-y-8">
                    <div className="rounded-3xl bg-white p-5 sm:p-8 xl:px-12">
                        <h3 className="font-bold text-2xl text-gray-900">Información de contacto</h3>
                        <div className="flex flex-col gap-3 mt-5">
                            <ContactElement icon="mail" text="elarca.manualidades@gmail.com"  title="Correo"></ContactElement>
                            <ContactElement icon="call" text="+525517965905"  title="Teléfono"></ContactElement>
                            <ContactElement icon="location" text="Av. Chapultepec 19, Lomas de las Torres, 52918 Cdad. López Mateos, Méx."  title="Ubicación"></ContactElement>
                        </div>
                    </div>
                    <div className="rounded-3xl bg-white p-5 sm:p-8 xl:px-12">
                        <Suspense fallback={(<div>cargando productos</div>)}>
                            <WhislistSummary></WhislistSummary>
                        </Suspense>
                    </div>
                </div>
                <div className="min-w-0 rounded-3xl bg-white p-5 shadow-lg sm:p-8">
                    <h3 className="text-2xl text-gray-900 font-bold mb-4">Envíanos un mensaje</h3>
                    <form>
                        <div className="flex flex-col mb-2">
                            <label htmlFor="name" className="block text-gray-700 mb-2" >Nombre *</label>
                            <input type="text" name="name" placeholder="¡tu nombre!"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"></input>
                        </div>
                        <div className="flex flex-col mb-2">
                            <label htmlFor="email" className="block text-gray-700 mb-2" >Correo</label>
                            <input type="email" name="email" placeholder="tu@correo.com"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"></input>
                        </div>
                        <div className="flex flex-col mb-2">
                            <label htmlFor="phone" className="block text-gray-700 mb-2">Número</label>
                            <input type="tel" name="phone" placeholder="+52 55 xx xx xx xx"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"></input>
                        </div>
                        <div className="flex flex-col mb-2" >
                            <label htmlFor="message" className="block text-gray-700 mb-2">Mensaje</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                required
                                maxLength={2000}
                                className="min-h-32 w-full resize-y rounded-md border border-gray-300 p-3"
                                placeholder="Escríbenos tus dudas por aquí"
                            />
                        </div>
                        <button type="button" className="hover:bg-[#B84359] transition-colors bg-primary text-white  w-full text-center py-2.5 mx-auto inline rounded-xl"> 
                            <span className="mr-3">Enviar mensaje</span>
                            <LuSend className="text-center my-auto inline"></LuSend>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>;
}

import Link from 'next/link'
import { SocialMedias } from '../ui/socials'
import { TbUser } from "react-icons/tb";
import { PiSignIn } from "react-icons/pi";
import { RiUserAddLine } from "react-icons/ri";
import { FloatingMenu } from '../ui/floatingMenu';
import { OrderBadgeCount } from './order-count-badge';
import Image from "next/image";

// export function FloatingMenu({ children, className }: { children: React.ReactNode, className?:string}){
    
//     return <>
//         {children}
//     </>
// } 

export default  function MainNav() {
    return (
        <div className="sticky top-0 z-50 flex flex-col items-center gap-2 border-b border-gray-200 bg-white px-3 py-2 sm:px-6 lg:flex-row lg:justify-between lg:gap-6 lg:py-3">
            <div className="flex items-stretch gap-2">
                <h3 className="text-center font-heading text-lg leading-tight text-primary lg:text-3xl">Manualidades El Arca</h3>
                {/* <Image src="logo/logo-large-inter.svg" width={439} height={89} alt="logo con texto manualidades el arca"></Image> */}
                <div className="relative w-8 shrink-0 lg:w-10">
                    <Image
                    src="/logo/logo.svg"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40px, 32px"
                    className="object-contain"
                    />
                </div>
            </div>
            <div className='relative flex min-w-0 max-w-full items-center gap-2 sm:gap-4'>
                <nav className="m-0 flex list-none flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-gray-700 sm:gap-x-5 sm:text-base">
                    <li className="m-0 hover:text-primaryhover"><Link href="/">Inicio</Link></li>
                    <li className="m-0 hover:text-primaryhover"><Link href="/gallery">Galería</Link></li>

                    <li className="m-0 hover:text-primaryhover"><Link href="/contact">Contacto <OrderBadgeCount></OrderBadgeCount></Link></li>
                </nav> 
                <div className="hidden xl:block"><SocialMedias /></div>
                <FloatingMenu
                        trigger={<TbUser className="text-2xl text-gray-500 transition-colors hover:text-primaryhover" />}
                        >
                            <div className='absolute right-0 top-full z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-2xl'>
                                <div className='text-black bg-white rounded-2xl max-w-500 p-2'>
                                    <div className=' px-5 pt-5 pb-3 border-b border-gray-100'>
                                        <p className='text-gray-700 text-sm'>¡Bienvenido a nuestra plataforma!</p>
                                        <p className='text-gray-400 text-xs mt-0.5'>Inicia sesión para que puedas ver tus ordenes o crear una nueva</p>
                                    </div>

                                    <a className='flex items-center gap-3 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer'
                                        href='/login'>
                                        <PiSignIn className='text-center my-auto text-grey-100' color='grey'></PiSignIn>
                                        <span className='text-sm'>Iniciar sesión</span>
                                    </a>
                                    <a className='flex items-center gap-3 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer'
                                        href='/login'>
                                        <RiUserAddLine className='text-center my-auto text-grey-100' color='grey'></RiUserAddLine>
                                        <span className='text-sm'>Crear cuenta</span>
                                    </a>
                                </div>
                            </div>
                </FloatingMenu>
            </div>
            
        </div>)

    }




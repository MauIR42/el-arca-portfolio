import { authMe } from "@/app/lib/auth-api"
import { PiSignIn } from "react-icons/pi";
import { RiUserAddLine } from "react-icons/ri";
import { TbUser } from "react-icons/tb";
import { LuClipboardList } from "react-icons/lu";
import { FaGear } from "react-icons/fa6";
import { PiSignOutBold } from "react-icons/pi";
import { logout } from "@/app/(auth)/actions";
import Link from 'next/link'
import { hasPermission } from "@/app/lib/authorization";
import { PERMISSIONS } from "@el-arca/shared";
import { MdSecurity } from "react-icons/md";
import { FaStore } from "react-icons/fa";

export default async function AccountMenu({section} : {section?: "app" | "admin"}){
    let isAuth = await authMe();
    const adminAccess = await hasPermission(PERMISSIONS.ADMIN.READ);
    return (<>
        <div className='absolute right-0 top-10 z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-2xl'>
            <div className='text-black bg-white rounded-2xl max-w-500 p-2 px-5'>
            {!(isAuth.authenticated) ? 
                (<> 
                    <div className=' pt-5 pb-3 border-b border-gray-100'>
                        <p className='text-gray-700 text-sm'>¡Bienvenido a nuestra plataforma!</p>
                        <p className='text-gray-400 text-xs mt-0.5'>Inicia sesión para que puedas ver tus ordenes o crear una nueva</p>
                    </div>

                    <Link className='flex items-center gap-3  py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer'
                        href='/login'>
                        <PiSignIn className='text-center my-auto text-grey-100' color='grey'></PiSignIn>
                        <span className='text-sm'>Iniciar sesión</span>
                    </Link>
                    <Link className='flex items-center gap-3  py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer'
                        href='/signup'>
                        <RiUserAddLine className='text-center my-auto text-grey-100' color='grey'></RiUserAddLine>
                        <span className='text-sm'>Crear cuenta</span>
                    </Link>
                </>) 
                : 
                <>
                    <div className="flex justify-around my-3 border-solid pb-2 border-b-1 border-gray-200 gap-6">
                        <div className="flex flex-col overflow-hidden ">
                            <p className="text-md"><b>{isAuth.user?.name}</b></p> 
                            <p className="text-xs text-gray-400 ">{isAuth.user?.email}</p> 
                        </div>   
                        <div className="min-w-10 shrink-0 ">
                            <TbUser className="text-2xl text-primaryhover transition-colors hover:text-primaryhover bg-pinkgradientstop rounded-full w-10 h-10 p-2 m-auto" />
                        </div>
                    </div>
                    <div className="flex border-solid pb-2 border-b-1 border-gray-200 flex-col gap-2 my-3 ">
                        <button className="flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-gray-100">
                            <LuClipboardList className=" w-4 h-4 text-gray-400 "></LuClipboardList>
                            <p className="text-gray-500 text-sm"> Mis ordenes</p>
                        </button>
                        <button className="flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-gray-100">
                            <FaGear className=" w-4 h-4 text-gray-400 "></FaGear>
                            <p className=" text-gray-500 text-sm "> Ajustes</p>
                        </button>
                        {adminAccess &&
                            section != 'app' ?  
                            (<Link href="/gallery" className="flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-gray-100">
                                <FaStore className=" w-4 h-4 text-gray-400 "></FaStore>
                                <p className=" text-gray-500 text-sm "> Regresar a la tienda</p>
                            </Link>)
                            : (
                            <Link href="/admin" className="flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-gray-100">
                                <MdSecurity className=" w-4 h-4 text-gray-400 "></MdSecurity>
                                <p className=" text-gray-500 text-sm "> Panel administrativo</p>
                            </Link>)
                        }
                    </div>
                    <form action={logout}>
                        <button type="submit" className="py-0.5 flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-red-100"> 
                            <PiSignOutBold className="w-4 h-4 text-red-600"></PiSignOutBold> 
                            <span className="text-gray-500 text-sm  text-red-600"> Cerrar sesión</span> 
                        </button>
                    </form>
                </>   
            }
            </div>
        </div>
    </>)
}
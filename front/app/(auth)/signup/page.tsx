"use client";

import { signUpUser } from "@/app/components/signup/actions";
import { PasswordInput } from "@/app/components/ui/password-input";
import { ActionState } from "@el-arca/shared/types/action";
import { useActionState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { HiOutlinePhone } from "react-icons/hi2";
import { TbUser } from "react-icons/tb";



export default function Main(){

    const [state, formAction, pending] = useActionState(
        signUpUser,
        {
            status: "idle",
        }
    );
    console.log(state);
    return (<div className="min-h-screen  
                bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] text-black
                flex justify-center items-center">
            <div className="text-gray-400 text-sm bg-white py-9 px-8 max-w-120 rounded-2xl shadow-xl">
                <a className="pointer-cursor" href="/login"><FaArrowLeftLong className="mr-2 inline"></FaArrowLeftLong> Volver a inicio de sesión </a>
                <h1 className="text-lg text-bold text-black mt-10 mb-2 font-bold">Crea una cuenta y empieza a crear recuerdos</h1>
                <p>Posterior a crear tu cuenta enviaremos un correo parta confirmar la cuenta.</p>
                <div className="relative mt-8 mb-4">
                    {/* action={formAction} */}
                    <form action={formAction}>
                        <div>
                            <label htmlFor="email" className="block text-gray-700 text-xs">Correo electrónico</label>
                            <div className="relative">
                                <TbUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></TbUser>
                                <input type="email"
                                name="email" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                                placeholder="tu-email@madera.com"
                                ></input>
                            </div>
                            <PasswordInput name="password" required></PasswordInput>
                            <PasswordInput name="confirm-password" label="Confirmar contraseña" required></PasswordInput>
                            <div className="mt-2">
                                <label htmlFor="name" className="block text-gray-700 text-xs">Nombre</label>
                                <div className="relative">
                                    <TbUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></TbUser>
                                    <input type="text"
                                    name="name" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                                    placeholder="Madera Ruiz"
                                    ></input>
                                </div>
                            </div>
                            <div className="mt-2">
                                <label htmlFor="phone" className="block text-gray-700 text-xs">Teléfono</label>
                                <div className="relative flex">
                                    {/* <div className="w-1/4">
                                        <select name="" id="" className="w-full h-full">
                                            <option>test</option>
                                            <option>México</option>
                                        </select>
                                    </div> */}
                                    {/* <div className=" relative "> */}
                                        <HiOutlinePhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></HiOutlinePhone>
                                        {/* <select className="w-1/8">
                                            <option value={"+52"}>México</option>
                                            <option value={"+52"}>México</option>
                                        </select> */}
                                        <input type="number"
                                        name="phone" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                                        placeholder="5542265891"
                                        ></input>
                                    {/* </div> */}
                                </div>
                            </div>
                            <button type="submit" className="rounded-2xl text-white bg-primary w-full py-3 mt-4" >Crear cuenta</button>
                        </div>
                    </form>
                </div>
            </div>
            

    </div>)
}
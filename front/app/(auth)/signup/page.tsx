"use client";
import { FaArrowLeftLong } from "react-icons/fa6";
import { SignUpForm } from "./components/signup-form";



export default function Main(){

    return (<div className="min-h-screen  
                bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF] text-black
                flex justify-center items-center">
            <div className="text-gray-400 text-sm bg-white py-9 px-8 max-w-120 rounded-2xl shadow-xl">
                <a className="pointer-cursor" href="/login"><FaArrowLeftLong className="mr-2 inline"></FaArrowLeftLong> Volver a inicio de sesión </a>
                <h1 className="text-lg text-bold text-black mt-10 mb-2 font-bold">Crea una cuenta y empieza a crear recuerdos</h1>
                <p>Posterior a crear tu cuenta enviaremos un correo parta confirmar la cuenta.</p>
                <div className="relative mt-8 mb-4">
                    <SignUpForm></SignUpForm>
                </div>
            </div>
    </div>)
}
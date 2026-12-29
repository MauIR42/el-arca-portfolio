"use client"

import { TbUser } from "react-icons/tb";
import { SubmitEvent, useActionState, startTransition } from "react";
import { PasswordInput } from "../../../components/ui/password-input";
import { signUpUser } from "../actions";
import { HiOutlinePhone } from "react-icons/hi2";
import clsx from "clsx";
import InputError from "@/app/components/form/input-errors";

export function SignUpForm(){
    const [state, formAction, pending] = useActionState(
        signUpUser,
        {
            status: "idle",
        }
    );
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        startTransition(() => {
            formAction(formData);
        });
    }
    console.log(state);
    const errors = ('errors' in state) ? state.errors : {};

    return (<>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="email" className="block text-gray-700 text-xs">Correo electrónico</label>
                <div className="relative">
                    <TbUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></TbUser>
                    <input type="email"
                    name="email" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                    placeholder="tu-email@madera.com"
                    ></input>
                    <InputError error={errors?.['email']}></InputError>
                </div>
                <PasswordInput name="password" required errors={errors?.['password']}></PasswordInput>
                <PasswordInput name="confirmPassword" label="Confirmar contraseña" required errors={errors?.['confirmPassword']}></PasswordInput>
                <div className="mt-2">
                    <label htmlFor="name" className="block text-gray-700 text-xs">Nombre</label>
                    <div className="relative">
                        <TbUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></TbUser>
                        <input type="text"
                        name="name" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                        placeholder="Madera Ruiz"
                        ></input>
                        <InputError error={errors?.['name']}></InputError>
                    </div>
                </div>
                <div className="mt-2">
                    <label htmlFor="phone" className="block text-gray-700 text-xs">Teléfono</label>
                    <div className="relative flex">
                            <HiOutlinePhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></HiOutlinePhone>
                            <input type="number"
                            name="phone" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                            placeholder="5542265891"
                            ></input>
                        {/* </div> */}
                    </div>
                    <InputError error={errors?.['phone']}></InputError>
                </div>
                <button type="submit" className="rounded-2xl text-white bg-primary w-full py-3 mt-4" >Crear cuenta</button>
            </div>
        </form>
        {(state.status != 'idle') &&
        <div className={clsx({"border-1 border-green-700 background-green-500 text-green-700": state.status == 'success', "border-1 border-red-700 background-red-300 text-red-700": state.status == 'error'}, "mt-2 text-center text-black rounded-xl")}>
            <p>{state.message}</p>
        </div>
        }
    </>)
}

import { inputProps } from "./base-input";


export function TextAreaInput({hidden=false, defaultValue, name, disabled=false, label, type='text', required=false, className=''}: inputProps){
    return( <div className={"flex justify-center items-center grow gap-2 "} >
        <label htmlFor={name} className="w-24 inline-block text-gray-700 text-sm">{label}:</label>
        <textarea
        name={name}
        defaultValue={defaultValue ?? '' }
        className={"w-full px-2 py-1 \
        border-2 border-gray-200 rounded-xl \
        focus:border-[#D4516A] focus:outline-none transition-colors " + className}
        disabled={disabled}
        required={required}
        hidden={hidden}
        />
    </div>)
}
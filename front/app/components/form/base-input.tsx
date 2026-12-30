import InputErrors from "./input-errors"

export type inputProps = {
    defaultValue? : string | number, 
    name: string, 
    disabled?: boolean, 
    label: string,
    type?: 'text' | 'number' | 'hidden',
    required?: boolean,
    hidden?: boolean,
    className?: string
    placeholder?: string,
    errors?: string[] | undefined
}

export function BaseInput({hidden=false, defaultValue, name, disabled=false, label, type='text', required=false, placeholder, errors=undefined}: inputProps){
    return( <div className="flex flex-col">
    <div className="flex justify-center items-center gap-2">
        {type != 'hidden' && <label htmlFor={name} className="w-24 inline-block text-gray-700 text-sm">{label}:</label>}
        <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? '' }
        className="w-full px-2 py-1 
        border-2 border-gray-200 rounded-xl 
        focus:border-[#D4516A] focus:outline-none transition-colors"
        disabled={disabled}
        required={required}
        hidden={hidden}
        placeholder={placeholder ?? `Ingresa el ${label}`}
        />
    </div>
    <InputErrors error={errors}></InputErrors>
    </div>)
}

export type inputProps = {
    defaultValue? : string | number, 
    name: string, 
    disabled?: boolean, 
    label: string,
    type?: 'text' | 'number',
    required?: boolean,
    hidden?: boolean,
    className?: string
}

export function BaseInput({hidden=false, defaultValue, name, disabled=false, label, type='text', required=false}: inputProps){
    return( <div className="flex justify-center items-center gap-2">
        <label htmlFor={name} className="w-24 inline-block text-gray-700 text-sm">{label}:</label>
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
        />
    </div>)
}
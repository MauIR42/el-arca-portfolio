import { inputProps } from "./base-input";
import InputErrors from "./input-errors";

export type SelectProps<K extends {id:number | string}> = Omit<inputProps, 'defaultValue' | 'type'> & {
    data: K[],
    selected?: K['id'] | undefined,
    getLabel: (item: K) => string,
    onSelect?: (item: K) => void
}
export function SelectInput<T extends {id:number | string}>({hidden=false, name, disabled=false, label, required=false, data, selected=undefined, getLabel, onSelect, errors}: SelectProps<T>){

    function handleOnChange(event: React.ChangeEvent<HTMLSelectElement>){
        let id = parseInt(event.target.value);
        let element = data.find( e => e.id == id)
        console.log(id);
        if(element)
            onSelect?.(element);
    }
    
    return (<>
        <div className="flex justify-center items-center gap-2">
            <label htmlFor={name} className="w-24 inline-block text-gray-700 text-sm">{label}:</label>
            <select
            name={name}
            className="w-full px-2 py-1 
            border-2 border-gray-200 rounded-xl 
            focus:border-[#D4516A] focus:outline-none transition-colors"
            disabled={disabled}
            defaultValue={selected}
            required={required}
            onChange={handleOnChange}
            hidden={hidden}
            >
                <option value={undefined}>Seleccione una opción</option>
                {data.map( d => <option key={`${name}-${d.id}`} value={d.id} >{getLabel(d)}</option>)}
            </select>
        </div>
        <InputErrors error={errors}></InputErrors>
        </>
        )

}
import TagList from "@/app/(main)/gallery/components/pill";
import { SelectInput, SelectProps } from "./select-input";
import { useState } from "react";


export function SelectPillInput<T extends {id: number}>(props: SelectProps<T>){
    let [selected, setSelected] = useState<T[]>([]);

    function onSelect(element: T){
        let exists = selected.find( (e: T) => e.id == element.id)
        if(exists)
            return;
        setSelected([...selected, element]);
        
    }

    function onRemove(element: T){
        console.log(element)
        console.log(selected.filter( e => e.id != element.id));
        setSelected(selected.filter( e => e.id != element.id))
    }
    return (<div>
        <SelectInput {...props} onSelect={onSelect} ></SelectInput>
        <TagList maxVisible={100}  className="mt-2" items={selected} getLabel={props.getLabel} getKey={(e)=> e.id } onRemove={onRemove} ></TagList>
        {selected.map( item => 
            <input key={item.id} type="hidden" name={props.name} value={item.id}></input>
        )}
    </div>)

}
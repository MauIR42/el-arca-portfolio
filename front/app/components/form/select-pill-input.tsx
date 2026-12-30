import TagList from "@/app/(main)/gallery/components/pill";
import { SelectInput, SelectProps } from "./select-input";
import { Dispatch, SetStateAction, useState } from "react";
import InputErrors from "./input-errors";

type selectPills<T extends {id: number}> = Omit<SelectProps<T>,'selected'> & {
    pills: T[]
    setPills: Dispatch<SetStateAction<T[]>>
}

export function SelectPillInput<T extends {id: number}>(props: selectPills<T>){
    const {pills, setPills} = props;
    function onSelect(element: T){
        let exists = pills.find( (e: T) => e.id == element.id)
        if(exists)
            return;
        setPills([...pills, element]);
    }

    function onRemove(element: T){
        console.log(element)
        console.log(pills.filter( e => e.id != element.id));
        setPills(pills.filter( e => e.id != element.id))
    }
    return (<div>
        <SelectInput {...props} name="" required={false} onSelect={onSelect} ></SelectInput>
        <TagList maxVisible={100}  className="mt-2" items={pills} getLabel={props.getLabel} getKey={(e)=> e.id } onRemove={onRemove} ></TagList>
        {pills.map( item => 
            <input key={item.id} type="hidden" name={props.name} value={item.id}></input>
        )}
    </div>)

}
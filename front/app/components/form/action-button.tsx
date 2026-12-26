'use client';

import { FormComponentProps } from "@/app/types/component-prop";
import { ComponentProps, ComponentType, useState } from "react";

type ActionButtonProps<T> = Omit<ComponentProps<"button">, "onClick"> & {
    formComponent: ComponentType<FormComponentProps<T>>;
    data?: T;
};

export function ActionButton<T>({formComponent, disabled = false, data, children, ...buttonProps}:ActionButtonProps<T>){
    const FormComponent = formComponent;
    const [isActive, setActive] = useState<boolean>(false);
    return (<>
        <button disabled={disabled} onClick={()=>!disabled && setActive(true)} className={buttonProps.className}>{children}</button>
        {FormComponent && isActive && <FormComponent data={data}  onClose={()=> setActive(!isActive)}></FormComponent>}
    </>)
}
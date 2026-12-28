import { useState } from "react"


export function SwitchCheck({label, name, disabled = false, checked}: {label:string,name:string,disabled?:boolean, checked?: boolean}){
    const [active, setActive] = useState(checked ?? true)
    return (<>
        <span className="w-24 text-sm text-gray-700">{label}: </span>
        <label className="inline-flex cursor-pointer items-center gap-3">
            <input
            name={name}
            type="checkbox"
            className="peer sr-only"
            disabled={disabled}
            checked={active}
            onChange={event => setActive(event.target.checked)}
            />
            <div className="
                relative h-6 w-11 rounded-full bg-gray-300
                transition-colors duration-200
                peer-checked:bg-primary
                peer-focus-visible:ring-2
                peer-focus-visible:ring-primary
                peer-focus-visible:ring-offset-2
                after:absolute after:top-0.5 after:left-0.5
                after:size-5 after:rounded-full after:bg-white
                after:shadow-sm after:transition-transform
                after:duration-200 after:content-['']
                peer-checked:after:translate-x-5
            " />
        </label>
    </>)
}
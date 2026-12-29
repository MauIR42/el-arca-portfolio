

export default function InputErrors({error}: {error:string[] | undefined}){

    return (
        <>
            {error && error.map( (err, idx) => <span className="text-xs mt-2 text-red-500" key={idx}>{err}</span>) 
            // <div className="width-[1px]"></div>
            }
        </>
    )
}
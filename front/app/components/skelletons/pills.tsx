

export default function PillRow({pillCount = 4}: {pillCount: number}){

    return (<div className="flex gap-2 mb-2">{Array.from({ length: 6 }, (_, index) => (
        <Pill key={index}></Pill>
    ))}</div>)
}

export function Pill(){
    return (<div className=" flex justify-center align-center animate-pulse h-8 w-20 rounded-xl border border-gray-200 px-1  bg-white">
        <div className="bg-gray-200 w-full rounded-full h-3 m-auto"></div>
    </div>)
}
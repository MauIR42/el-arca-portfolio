

export function Modal({children}: {children: React.ReactNode}){
    return (<>
    <div className="fixed inset-0 z-50 flex justify-center items-center">
        <div className="relative">
            {children}
            <button className="top-50 absolute rounded-full bg-primary h-5 w-5 text-white flex items-center justify-center"> x</button>
        </div>
        
    </div>
    <div className="fixed inset-0 z-48 w-full h-full bg-black opacity-50"></div>
    </>)
}
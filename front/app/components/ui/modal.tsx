import { useEffect, useRef } from "react";


export function Modal({children, onClose}: {children: React.ReactNode, onClose: (()=>void)}){
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleOutsideClick(event: PointerEvent) {
            const modal = modalRef.current;

            if (modal && !modal.contains(event.target as Node)) {
                onClose();
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
            onClose();
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);


  
    return (<>
    <div className="fixed inset-0 z-50 flex justify-center items-center">
        <div className="relative" ref={modalRef}>
            {children}
            <button onClick={(()=>onClose())} className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary h-5 w-5 text-white flex items-center justify-center"> x</button>
        </div>
        
    </div>
    <div className="fixed inset-0 z-48 w-full h-full bg-black opacity-50"></div>
    </>)
}
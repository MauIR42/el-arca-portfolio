import { Image } from "@el-arca/shared/types/common";
import { useCallback, useState } from "react";
import {useDropzone} from "react-dropzone";

export function MultiImageInput({originalImg}: {originalImg: Image[]}){
    let [images, setImages] = useState(originalImg);
    const onDrop = useCallback((acceptedFiles:any) => {
    // Do something with the files
        console.log(acceptedFiles);
    }, []);
    const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop});
    return (<div className="h-full flex flex-col px-3" {...getRootProps()}>
        <input {...getInputProps()} />
        
        {images.length ? 
        <div>
        </div>
        : 
        <div className="grow flex justify-center items-center text-gray-400 bg-gray-100">
            {isDragActive ? <p>Suelta aquí las imagenes ...</p> : <p>Sin imagenes, arrastra una o varias imagenes para agregar una nueva Imagen</p>}
        </div>
        }
        
        
    </div>)
    
}
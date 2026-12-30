import { ProductCarousel } from "@/app/(main)/gallery/components/product-list";
import {type Image as PImage } from "@el-arca/shared/types/common";
import clsx from "clsx";
import useEmblaCarousel from "embla-carousel-react";
import { Dispatch, SetStateAction, useCallback, useState } from "react";
import {useDropzone} from "react-dropzone";
import Image from "next/image";
import { DotButton, useDotButton } from "../carousel/carousel-dots";
import { IoClose } from "react-icons/io5";
import { MdDriveFolderUpload } from "react-icons/md";
import InputErrors from "./input-errors";


export type ProductImage =
    | {
        type: "existing";
        image: PImage;
        id: number | string;
    }
    | {
        type: "new";
        file: File;
        image: PImage
        id: number | string;
    };

export function ImagePreview({images, onRemove}: {images:ProductImage[], onRemove: (image: ProductImage)=>void}){
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, axis: "y", align: 'start',  slidesToScroll: "auto" });
    const [selectedImage, setSelected] = useState<ProductImage | null>(images?.[0] ?? null);
    const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

    function handleSelect(image:ProductImage){
        setSelected(image);
    }

    return (
    <div className="h-full flex w-full py-2">
        <div className="bg-[#FFF5F7] p-2 h-full w-3/4 overflow-hidden rounded-xl relative">
            {selectedImage ? <Image src={selectedImage.image.url} 
                alt={selectedImage.image.name}
                width={selectedImage.image.width}
                height={selectedImage.image.height}
                className="h-full w-full object-contain"
            /> : <h1>No hay imagenes por mostrar</h1>}
        </div>
        <div className="mx-2 bg-[#FFF5F7] embla relative flex items-center flex-col w-1/4 h-full w-1/3 min-w-0">
            <div className="embla__viewport min-h-0 min-w-0 flex-1" ref={emblaRef}>
                <div className="embla__container embla__container--vertical py-2 h-full gap-2">
                {images.map((image, index) => (
                    <div className="relative" key={image.id}>
                        <button
                        
                        type="button"
                        onClick={() => handleSelect(image)}
                        className={clsx(
                            "relative size-20 shrink-0 overflow-hidden rounded-lg",
                            "cursor-pointer transition-opacity",
                            selectedImage?.id === image.id
                                ? "border-2 border-primary"
                                : "opacity-70 hover:opacity-100"
                        )}
                    >
                                <Image
                                    src={image.image.url}
                                    alt={image.image.name}
                                    width={image.image.width}
                                    height={image.image.height}
                                    className={clsx({"border-1 border-primary ":image.id == selectedImage?.id},"object-cover transition-transform duration-300 hover:scale-105")}
                                />
                        </button>
                        <button type="button" className="absolute w-4 h-4 rounded-full 
                        bg-primary top-0 right-0 -translate-y-1/5 text-white flex justify-center items-center"
                        onClick={()=>onRemove(image)}><IoClose ></IoClose></button>
                    </div>
                ))}
                </div>
            </div>
            <div className="embla__dots ">
            {scrollSnaps.map((_, index) => (
                <DotButton
                key={index}
                onClick={() => onDotButtonClick(index)}
                className={'embla__dot'.concat(
                    index === selectedIndex ? ' embla__dot--selected' : ''
                )}
                ><p className={clsx({},"text-primary")}>{index + 1}</p></DotButton>
            ))}
            </div>
        </div>
    </div>)
}

export function MultiImageInput({images, onChange, errors = undefined}: {images: ProductImage[], onChange: Dispatch<SetStateAction<ProductImage[]>>, errors?: string[] | undefined}){
    const onDrop = useCallback(async (files: File[]) => {
        console.log(files);
        const newImages = await Promise.all(
        files.map(async (file): Promise<ProductImage> => {
            const bitmap = await createImageBitmap(file);
            const { width, height } = bitmap;
            bitmap.close();
            return {
                type: "new",
                file,
                image: {
                    url: URL.createObjectURL(file),
                    width,
                    height,
                    name: file.name,
                    size: file.size
                },
                id: crypto.randomUUID()
            };
            })
        );

        onChange(prev => [...prev, ...newImages]);
    }, []);

    function onRemove(image: ProductImage){
        if (image.type === "new") {
            URL.revokeObjectURL(image.image.url);
        }
        onChange(prev => prev.filter( img => img.id != image.id))
    }

    
    const {getRootProps, getInputProps, isDragActive} = useDropzone({noClick: true,onDrop});
    return (<div className="h-full flex flex-col px-3 rounded-xl border-1 border-gray-400 mx-1" {...getRootProps()}>
        <input {...getInputProps()} />
        
        {images.length ? 
            <div className="relative min-h-0 flex-1">
                <ImagePreview images={images} onRemove={onRemove}></ImagePreview>
            </div>
        : 
            <div className="min-h-0 flex-1 flex justify-center items-center text-gray-400">
                {isDragActive ? <p>Suelta aquí las imagenes ...</p> : 
                <div className="flex flex-col items-center">
                    <MdDriveFolderUpload className="w-12 h-12 text-primary"></MdDriveFolderUpload>
                    <p className="font-bold text-black">Sin imagenes, arrastra una o varias imagenes para agregar una nueva Imagen</p>
                    <p className="font-bold text-gray-400 text-sm">Solo archivos JPG, PNG, WebP son validos</p>
                </div>
                
                }
            </div>
        }
        {errors?.length ? (
            <div className="flex shrink-0 flex-col">
                <InputErrors error={errors} />
            </div>
        ) : null}
        
    </div>)
    
}

'use client'

import { CircleArrowDown, Zap } from "lucide-react"
import { useCallback } from "react"
import { useDropzone } from "react-dropzone"


const FileUploader = () => {

    const onDrop = useCallback((acceptedFiles: File[]) => {

        console.log(acceptedFiles)

    }, [])
    const { getRootProps, getInputProps, isDragActive,isFocused , isDragAccept} = useDropzone({ onDrop })

    return (
        <div className="flex flex-col gap-4 items-center max-w-7xl mx-auto ">
            {/* loding.... next video */}
            <div {...getRootProps()}
            className={`p-10 border-2 border-dashed mt-10 w-[90%]  border-indigo-600 text-indigo-600 rounded-lg h-96 flex items-center justify-center ${isFocused || isDragAccept ? 'bg-blue-300' : 'bg-indigo-100'}`}
            >
                <input {...getInputProps()} />
                <div className="flex flex-col justify-center items-center">
                {
                    isDragActive ?
                    <>
                        <Zap className="w-20 h-20 animate-ping"/>
                    </>
                :
                <>
                <CircleArrowDown className="w-20 h-20 animate-bounce" />
                <p>Drag 'n' drop some files here, or click to select files</p>
                </>
                }
                </div>
            </div>
        </div>



    )
}

export default FileUploader

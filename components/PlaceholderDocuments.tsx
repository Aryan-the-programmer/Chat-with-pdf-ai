'use client'
import { Button } from "./ui/button"
import { PlusCircleIcon } from "lucide-react"
import { useRouter } from "next/navigation"



const PlaceholderDocuments = () => {
    const router = useRouter();

    const handleClick = () => {
        // Check if the user is FREE tier and if there over the file limit , push to the upgrade page
        router.push("/dashboard/upload");
    
    }
  return (
    <Button onClick={handleClick} className="flex flex-col items-center w-64 h-80 rounded-xl bg-gray-200 text-gray-400 drop-shadow-md  ">
        <PlusCircleIcon className="h-16 w-16"/>
        <p>Add a document</p>
    </Button>
  )
}

export default PlaceholderDocuments
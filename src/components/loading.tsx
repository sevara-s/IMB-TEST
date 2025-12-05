
import { Spinner } from "./ui/spinner"

export default function Loading(){
    return (
        <>
       <div className="h-full flex items-center justify-center">
        <Spinner className="text-[500px] text-[#FF6E2E]"/>
       </div>
        
        
        </>
    )
}
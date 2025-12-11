import { Button } from "@/components/ui/button";
import {GraduationCap} from "lucide-react"
import Link from "next/link";

export default function Header(){
    return (
        <header className="flex justify-between bg-white shadow-md items-center h-16 p-4 sticky top-0 z-100 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
            <div className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-blue-500"/>
                <span className="hidden sm:block sm:text-xl font-bold">EduManager</span>
            </div>
            <div>
                <Link href="/signin">
                    <Button variant={"success"}>Sign In</Button>
                </Link>
                
            </div>
        </header>
    )
}
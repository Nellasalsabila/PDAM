import Link from "next/link"
export default function LoginPage() {
    return (
        <div className="w-full h-dvh flex justify-center items-center">
        <div className="bg-slate-100 w-full md:w-1/2 lg:w-1/3 p-5 rounded-2xl shadow-md">
        <h1 className="font-bold text-2xl text-center mb-5">
                Log in
        </h1>
        <input type="text"
        placeholder="Type your username"
         className="w-full p-2 border rounded-2xl mb-6"/>
        <input type="password"
        placeholder="Type your password"
         className="w-full p-2 border rounded-2xl"/>
        <button className="w-full bg-[#213448] text-white p-2 rounded-2xl mt-5 hover:bg-[#547792] transition cursor-pointer">
             <Link href="/dashboard">Log in</Link>
        </button>
        <h1 className="text-sm text-center mt-5 cursor-pointer">
           <Link href="/register">Register new account</Link>
        </h1>
         </div>   

        </div>
    )
}
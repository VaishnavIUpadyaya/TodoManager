"use client"

import {auth} from "../firebase";
import{signOut} from "firebase/auth";
import { useRouter } from "next/navigation";
export default function dashPage(){
    const user=auth.currentUser;
   const router=useRouter();
    return(<div className="bg-pink-200 min-h-screen w-full flex flex-col items-center justify-center">

      <div className=" p-20 flex flex-col items-center justify-center border-2 border-pink-950 rounded-2xl bg-pink-900 text-white">
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <h3 className="text-3xl mt-2">User Info</h3>
        <p className="text-2xl mt-2">Email: {user?.email}</p>
        <p className="text-2xl mt-2">UID: {user?.uid}</p>

        <button
        className="bg-purple-200 text-pink-950 font-bold w-[200px] p-4 mt-5 rounded-2xl"
        onClick={() => signOut(auth)}>Logout</button>
      
      <button
              className="bg-purple-200 text-pink-950 font-bold w-[200px] p-4 mt-5 rounded-2xl"

      onClick={async(event)=> router.push('/todos')}>Go to Todos</button>
    </div>
    </div>
  );
}
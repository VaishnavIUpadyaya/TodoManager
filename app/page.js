"use client";
import { useState, useEffect } from "react";
import { login, createAccount, listenToAuthChanges } from "./core/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    listenToAuthChanges((user) => {
      if (user) {
        router.replace("/landing");
      }
    });
  }, [router]);

  return (
    <div className="bg-pink-200 min-h-screen w-full flex flex-col items-center justify-center">
      <div className="text-5xl text-pink-950 font-bold">Todo Manager</div>
      <input
        type="email"
        placeholder="abc@gmail.com"
        className="w-[400px] bg-white text-black p-4 rounded-2xl mt-2"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="XXXXX"
        className="w-[400px] bg-white text-black p-4 mt-2 rounded-2xl"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={async () => {
          await login(email, password);
          router.replace("/landing"); 
        }}
        className="bg-pink-800 text-black font-bold w-[200px] p-4 mt-5 rounded-2xl"
      >
        Login
      </button>

      <button
        onClick={async () => {
          const result = await createAccount(email, password);
          if (result) {
           
            router.replace("/landing");
          }
        }}
        className="bg-purple-400 text-white rounded-2xl w-[200px] p-4 mt-5"
      >
        Sign Up
      </button>
    </div>
  );
}

"use client";
import Link from "next/link";
import { use, useState } from "react";
export default function RegisterPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      //prepare request data
      const requestData = {
        username,
        password,
        name,
        phone,
      };
      // prepare url address
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins`;
      // send request to server
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "App-Key": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
        body: JSON.stringify(requestData),
      });
      // handle response
      if (!response.ok) {
        alert("Failed to register");
      }
      const responseData = await response.json();
      const message = responseData.message || "Registration successful";
      alert(message);
    } catch (error) {
      console.error("Error during registration:", error);
    }
  }
  return (
    <div className="min-h-screen flex">
      <div className="flex flex-col justify-center items-center w-full md:w-1/2">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-center mb-6">
            Create Account
          </h1>

          <div className="flex gap-3 mb-4 cursor-pointer">
            <button className="w-1/2 border rounded-2xl py-2 flex items-center justify-center gap-2">
              <img src="/google.png" className="w-4" />
              <Link href="https://www.instagram.com/jhannell_/">Google</Link>
            </button>
            <button className="w-1/2 border rounded-2xl py-2 flex items-center justify-center gap-2">
              <img src="/instagram.png" className="w-4" />
              <Link href="https://www.instagram.com/jhannell_/">Instagram</Link>
            </button>
          </div>

          <div className="flex items-center gap-2 my-5">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-2 border rounded-2xl mb-4"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Email Address"
              className="w-full p-2 border rounded-2xl mb-4"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border rounded-2xl mb-4"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Confirm Password"
              className="w-full p-2 border rounded-2xl mb-6"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-full bg-[#213448] text-white py-3 rounded-2xl hover:bg-[#547792] transition cursor-pointer"
            >
              Create Account
            </button>

            <p className="text-sm text-center mt-4 text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-black hover:underline cursor-pointer"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
      <div className="hidden md:block w-1/2 bg-[#213448] rounded-l-[3rem] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-32 h-32 bg-white rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/50 rotate-45"></div>
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-white text-center px-8">
          <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
          <p className="text-lg mb-8">
            To keep connected with us please login <br /> with your personal
            info.
          </p>
          <button className="px-8 py-2 text-white rounded-2xl hover:bg-[#547792] border-2 border-white cursor-pointer">
           lorem
          </button>
        </div>
      </div>
    </div>
  );
}

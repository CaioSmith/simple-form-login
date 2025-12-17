import { useState } from "react"
import { Eye, EyeOff } from 'lucide-react'
import { FcGoogle } from "react-icons/fc"

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <form className="w-full max-w-sm space-y-4">

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white">
          Eclipse
        </h1>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 text-sm">
        <p className="text-white text-2xl font-bold">
          Log in to your account
        </p>
        <div className="flex items-center gap-1">
          <span className="text-gray-400">
            Don’t have an account?
          </span>
          <a href="#" className="text-purple-500 hover:underline">
            Get access
          </a>
        </div>
      </div>
      <div className="space-y-6">
        <div className="flex flex-col gap-3">
          <label htmlFor="email" className="text-white text-base">Email</label>
          <input id="email" type="email" className="w-full rounded-md border border-slate-600 px-3 py-2 bg-slate-700 text-white outline-none transition-colors focus:border-purple-500" />
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="password" className="text-white text-base">Password</label>
          <div className="relative">
            <input id="password" type={showPassword ? "text" : "password"} className="w-full rounded-md border border-slate-600 px-3 py-2 bg-slate-700 text-white outline-none transition-colors focus:border-purple-500" />
            <button type="button" onClick={() => setShowPassword(prev => !prev)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition">
              {showPassword ? < EyeOff size={18} /> : <Eye size={18}/>}
            </button>
          </div>
        </div>
        <button className="w-full bg-white text-black px-4 py-2 rounded-md transition hover:bg-gray-200 active:scale-[0.98] outline-none">
          Sign in
        </button>
        <button className="flex items-center justify-center gap-2 w-full bg-slate-800 rounded-md text-white px-4 py-2 transition hover:bg-slate-700 active:scale-[0.98] outline-none">
          < FcGoogle size={20} />
          Continue with Google
        </button>
      </div>
    </form>
  )
}

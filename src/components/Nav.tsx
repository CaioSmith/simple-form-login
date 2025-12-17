import { ChevronRight } from "lucide-react"

export function Nav(){
  return (
    <nav className="flex items-center justify-between px-12 py-2">
      <h1 className="font-semibold text-white text-2xl">
        <a href="#">Eclipse</a>
      </h1>
      <div className="flex gap-4 text-white text-sm">
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">FAQs</a>
      </div>
      <button className="group flex items-center gap-1 px-5 py-2 rounded-full cursor-pointer bg-[#1c2430] text-white text-sm font-medium border border-white/20 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-300 hover:border-white/40 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] active:opacity-70 active:duration-75">
        Start now 
        <ChevronRight size={16} className="opacity-70 transition-transform duration-300 group-hover:translate-x-1"/>
      </button>
    </nav>
  )
}
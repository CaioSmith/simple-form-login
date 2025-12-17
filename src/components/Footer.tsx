import { Facebook, Twitter } from "lucide-react"

export const Footer = () => {
  return (
    <footer>
      <div className="w-full max-w-5xl mx-auto p-4 md:py-8 text-slate-800">
        <hr className="my-6 border-default sm:mx-auto lg:my-4"></hr>
        <div className="flex justify-between">
          <span className="text-slate-400 text-sm">© 2023 Inside Labs. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="p-2 border border-slate-600 rounded-md"><Facebook /></a>
            <a href="#" className="p-2 border border-slate-600 rounded-md"><Twitter /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
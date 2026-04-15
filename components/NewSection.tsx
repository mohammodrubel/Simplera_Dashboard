import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

function NavSection({ title, items, isMobileOpen, setMobileOpen }: any) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex w-full items-center justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-all duration-300"
      >
        {title}
        <ChevronDown 
          className={`h-3 w-3 transition-transform duration-300 ${isOpen ? "rotate-0" : "-rotate-90"}`} 
        />
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[400px] opacity-100 mt-1" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 ml-2 border-l border-white/20">
          {items.map((item: any, i: number) => (
            <Link
              key={i}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center rounded-xl px-4 py-2 text-sm text-slate-600 transition-all duration-200 hover:bg-white/80 hover:text-indigo-600 hover:translate-x-1"
            >
              <item.icon className="mr-3 h-4 w-4 flex-shrink-0" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}


export default NavSection
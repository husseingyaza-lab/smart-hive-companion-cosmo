"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Activity, Bell, BookOpenCheck, Boxes, ClipboardList, Flower2, LayoutDashboard, LogOut, Menu, PackageCheck, Sprout, X } from "lucide-react";
const nav = [
  ["/dashboard","Overview",LayoutDashboard], ["/apiaries","Apiaries",Sprout], ["/hives","Hive register",Boxes], ["/inspections","Inspections",ClipboardList], ["/harvests","Harvest records",PackageCheck], ["/tasks","Follow-up tasks",Bell], ["/support-export","Community export",BookOpenCheck]
] as const;
function Sidebar({path,close,signOut}:{path:string;close:()=>void;signOut:()=>void}) { return <aside className="flex h-full flex-col bg-forest-900 px-4 py-6 text-white">
    <Link href="/dashboard" className="mb-9 flex items-center gap-3 px-2"><div className="grid h-10 w-10 place-items-center rounded-xl bg-honey-400 text-forest-900"><Flower2/></div><div><div className="font-bold leading-tight">Smart Hive</div><div className="text-xs text-white/60">Companion</div></div></Link>
    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/40">Workspace</p>
    <nav className="space-y-1">{nav.map(([href,label,Icon])=><Link key={href} href={href} onClick={close} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${path===href ? "bg-white/12 font-semibold text-honey-200" : "text-white/70 hover:bg-white/8 hover:text-white"}`}><Icon className="h-[18px] w-[18px]"/>{label}</Link>)}</nav>
    <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-honey-200"><Activity className="h-4 w-4"/>Connected workspace</div><p className="text-xs leading-relaxed text-white/60">Records are saved to your secure cloud account. Internet access is required.</p><button onClick={signOut} className="mt-4 flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white"><LogOut className="h-4 w-4"/>Sign out</button></div>
  </aside>;
}

export default function AppShell({ children, email }: { children: React.ReactNode; email: string }) {
  const path = usePathname(); const [open,setOpen]=useState(false);
  async function signOut(){await createClient().auth.signOut();window.location.href="/login";}
  return <div className="min-h-screen bg-cream lg:flex"><div className="hidden w-64 shrink-0 lg:block"><Sidebar path={path} close={()=>setOpen(false)} signOut={signOut}/></div>
    {open && <div className="fixed inset-0 z-50 lg:hidden"><button aria-label="Close navigation" className="absolute inset-0 bg-black/40" onClick={()=>setOpen(false)}/><div className="relative h-full w-72"><button onClick={()=>setOpen(false)} className="absolute right-3 top-3 z-10 rounded-lg p-2 text-white"><X/></button><Sidebar path={path} close={()=>setOpen(false)} signOut={signOut}/></div></div>}
    <div className="min-w-0 flex-1"><header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-line bg-cream/90 px-4 backdrop-blur md:px-8"><div className="flex items-center gap-3"><button className="rounded-xl border border-line bg-white p-2 lg:hidden" onClick={()=>setOpen(true)} aria-label="Open navigation"><Menu className="h-5 w-5"/></button><div><p className="text-xs text-muted">Your apiary workspace</p><p className="text-sm font-semibold text-forest-900">Connected & secure</p></div></div><div className="flex items-center gap-3"><div className="hidden max-w-[220px] truncate text-right text-xs text-muted sm:block">{email}</div><div className="grid h-9 w-9 place-items-center rounded-full bg-honey-200 text-sm font-bold text-forest-800">{email.slice(0,1).toUpperCase()}</div></div></header><main className="mx-auto max-w-[1440px] p-4 md:p-8">{children}</main></div>
  </div>;
}

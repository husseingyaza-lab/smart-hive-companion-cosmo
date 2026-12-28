"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Flower2, LoaderCircle, Mail, ShieldCheck } from "lucide-react";
export default function LoginForm() {
  const [mode, setMode] = useState<"signin"|"signup">("signin");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const result = mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback` } });
      if (result.error) throw result.error;
      if (mode === "signup" && !result.data.session) setMessage("Account created. Confirm your email, then return here to sign in.");
      else window.location.href = "/dashboard";
    } catch (err) { setMessage(err instanceof Error ? err.message : "Unable to authenticate. Please try again."); }
    finally { setBusy(false); }
  }
  return <main className="min-h-screen bg-cream lg:grid lg:grid-cols-[1.05fr_.95fr]">
    <section className="relative hidden min-h-screen overflow-hidden bg-forest-900 lg:block">
      <Image src="https://images.unsplash.com/photo-1758522965213-78cef40679bd?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=1800" alt="Beekeeper carefully inspecting a honeycomb frame in an apiary" fill priority className="object-cover opacity-65" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/25 to-forest-900/10" />
      <div className="absolute left-12 top-12 flex items-center gap-3 text-white"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-honey-400 text-forest-900"><Flower2 /></div><span className="text-xl font-bold">Smart Hive Companion</span></div>
      <div className="absolute bottom-16 left-12 right-16 text-white"><p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-honey-200">A clearer view of every hive</p><h1 className="max-w-xl text-5xl font-semibold leading-tight">Better records. Stronger colonies. More confident beekeeping.</h1><p className="mt-5 max-w-lg text-lg text-white/80">A practical digital workspace for the people who care for our pollinators and communities.</p></div>
    </section>
    <section className="flex min-h-screen items-center justify-center px-5 py-12"><div className="w-full max-w-md">
      <div className="mb-9 flex items-center gap-3 lg:hidden"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-honey-200 text-forest-800"><Flower2 /></div><span className="text-lg font-bold">Smart Hive Companion</span></div>
      <div className="mb-8"><p className="text-sm font-semibold uppercase tracking-[.18em] text-honey-700">Welcome to your apiary workspace</p><h2 className="mt-2 text-3xl font-bold text-forest-900">{mode === "signin" ? "Good to see you again." : "Create your account."}</h2><p className="mt-2 text-sm text-muted">Sign in to manage apiaries, hive histories and follow-up work.</p></div>
      <form onSubmit={submit} className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-card">
        <div><label className="field-label" htmlFor="email">Email address</label><div className="relative mt-1"><Mail className="absolute left-3 top-3 h-4 w-4 text-muted"/><input id="email" type="email" required autoComplete="email" className="field pl-10" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></div></div>
        <div><label className="field-label" htmlFor="password">Password</label><input id="password" type="password" minLength={8} required autoComplete={mode === "signin" ? "current-password" : "new-password"} className="field" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" /></div>
        {message && <p role="status" className="rounded-xl bg-honey-50 p-3 text-sm text-forest-800">{message}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? <LoaderCircle className="h-4 w-4 animate-spin"/> : <ShieldCheck className="h-4 w-4"/>}{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button>
        <p className="text-center text-sm text-muted">{mode === "signin" ? "New to Smart Hive Companion?" : "Already have an account?"} <button type="button" className="font-semibold text-forest-700 underline" onClick={()=>{setMode(mode === "signin" ? "signup" : "signin");setMessage("")}}>{mode === "signin" ? "Create an account" : "Sign in"}</button></p>
      </form>
      <div className="mt-5 text-center"><Link href="/demo" className="font-semibold text-forest-700 underline">Explore a fictional sample workspace (no account)</Link></div><p className="mt-6 text-center text-xs leading-relaxed text-muted">Your records are private to your account. An internet connection is required to use this workspace. Illustrative photography is not evidence of a pilot apiary.</p>
    </div></section>
  </main>;
}

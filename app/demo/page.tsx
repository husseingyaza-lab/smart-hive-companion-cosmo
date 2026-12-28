"use client";
import { useState } from "react";
import Link from "next/link";
import { Dashboard, RecordForm } from "@/components/workspace";
import { applyDemoInspection,createDemoRecords,type DemoInspectionInput } from "@/lib/demo";
import { readinessSummary,taskState,toCsv } from "@/lib/domain";
import { Flower2,Download,RotateCcw,ShieldCheck } from "lucide-react";
export default function DemoPage(){
  const [records,setRecords]=useState(createDemoRecords);
  const [showForm,setShowForm]=useState(false),[notice,setNotice]=useState("");
  const overdue=records.tasks.filter(t=>taskState(t.due_at,t.status)==="overdue");
  const hiveName=(id:string)=>records.hives.find(h=>h.id===id)?.label??"Sample hive";
  function save(table:string,payload:Record<string,unknown>){
    if(table!=="inspections")return;
    setRecords(r=>applyDemoInspection(r,payload as DemoInspectionInput,`demo-${crypto.randomUUID()}`));
    setShowForm(false);setNotice("Sample inspection added in this browser. No real account or database was changed.");
  }
  function exportSample(){
    const rows=records.inspections.map(i=>({sample:true,hive:hiveName(i.hive_id),date:i.inspected_at,activity:i.activity_status,follow_up:i.action_required,notes:i.notes}));
    const url=URL.createObjectURL(new Blob([toCsv(rows)],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="fictional-sample-inspections.csv";a.click();URL.revokeObjectURL(url);setNotice("Fictional sample CSV prepared.");
  }
  return <main className="min-h-screen bg-cream">
    <header className="border-b border-line bg-forest-900 text-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-honey-400 text-forest-900"><Flower2/></div><div><b>Smart Hive Companion</b><p className="text-xs text-white/70">College/University · Cosmo Hacks 2026</p></div></div><Link href="/login" className="rounded-xl bg-honey-400 px-4 py-2 text-sm font-semibold text-forest-900">Open real workspace</Link></div></header>
    <div className="mx-auto max-w-6xl space-y-6 p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-honey-200 bg-honey-50 p-4"><div className="flex gap-3"><ShieldCheck className="mt-1 text-forest-700"/><div><h1 className="font-bold text-forest-900">Public sample tour</h1><p className="text-sm text-muted">Fictional data only. Try recording an inspection in memory; refresh resets the demo. Real records require an authenticated online account.</p></div></div><button className="btn-secondary" onClick={()=>{setRecords(createDemoRecords());setNotice("Sample reset.");}}><RotateCcw className="h-4 w-4"/>Reset sample</button></div>
      {notice&&<p role="status" className="rounded-xl bg-forest-50 p-4 text-sm text-forest-800">{notice}</p>}
      <Dashboard {...records} overdue={overdue} hiveName={hiveName} onAdd={()=>setShowForm(true)}/>
      <section className="grid gap-4 md:grid-cols-2"><article className="card"><h2 className="font-bold text-forest-900">Sample follow-up tasks</h2><div className="mt-3 space-y-2">{records.tasks.map(t=><div key={t.id} className="flex items-center justify-between gap-2 rounded-xl border border-line p-3"><div><p className="text-sm font-semibold">{t.title}</p><p className="text-xs text-muted">{t.due_at?.slice(0,10)??"No due date"}</p></div><button className="btn-secondary" onClick={()=>setRecords(r=>({...r,tasks:r.tasks.map(x=>x.id===t.id?{...x,status:x.status==="completed"?"open":"completed"}:x)}))}>{t.status==="completed"?"Reopen":"Complete"}</button></div>)}</div></article>
      <article className="card"><h2 className="font-bold text-forest-900">Sample harvest record</h2>{records.harvests.map(h=><div key={h.id} className="mt-3 rounded-xl bg-honey-50 p-4"><p className="font-semibold">{hiveName(h.hive_id)} · {h.status}</p><p className="mt-2 text-sm">Beekeeper checklist: {readinessSummary(h.readiness_checklist).checked}/{readinessSummary(h.readiness_checklist).total} confirmed</p><p className="mt-2 text-xs text-muted">The checklist records human assessment; it never certifies honey readiness. Sample quantity: {h.quantity} {h.quantity_unit}.</p></div>)}</article></section>
      <section className="card flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-bold text-forest-900">Extension and cooperative support</h2><p className="mt-1 text-sm text-muted">Download fictional sample inspection records. Real record sharing requires the beekeeper’s permission.</p></div><button className="btn-primary" onClick={exportSample}><Download className="h-4 w-4"/>Sample CSV</button></section>
      <p className="text-center text-xs text-muted">Illustrative photography and sample records are not evidence of a pilot. No sensors, automated diagnosis or offline operation is claimed.</p>
    </div>
    {showForm&&<RecordForm view="inspections" editing={null} apiaries={records.apiaries} hives={records.hives} busy={false} onClose={()=>setShowForm(false)} onSave={save}/>}
  </main>
}

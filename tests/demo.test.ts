import { describe,expect,it } from "vitest";
import { applyDemoInspection,createDemoRecords } from "../lib/demo";
describe("public sample tour",()=>{
 it("contains only labelled sample data",()=>{const x=createDemoRecords();expect(x.apiaries.every(a=>a.name.startsWith("DEMO"))).toBe(true);expect(x.hives.every(h=>h.label.startsWith("DEMO"))).toBe(true);});
 it("adds a sample inspection and follow-up without mutating initial records",()=>{
   const x=createDemoRecords(); const y=applyDemoInspection(x,{hive_id:x.hives[0].id, inspected_at:"2026-12-28T12:00:00Z",activity_status:"normal",brood_observations:"observed",stores_status:"low",concern_flags:["other"],notes:"Sample follow-up",action_required:true,follow_up_due_at:"2027-01-03T00:00:00Z"},"demo-new");
   expect(y.inspections.length).toBe(x.inspections.length+1);expect(y.tasks.length).toBe(x.tasks.length+1);expect(y.tasks[0].hive_id).toBe(x.hives[0].id);expect(x.inspections.some(i=>i.id==="demo-new")).toBe(false);
 });
});

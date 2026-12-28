import type { Apiary, Hive, Inspection, Harvest, Task } from "./types";
export type DemoRecords={apiaries:Apiary[];hives:Hive[];inspections:Inspection[];harvests:Harvest[];tasks:Task[]};
const date="2026-12-23T09:00:00Z";
const owner="demo-fictional";
export function createDemoRecords():DemoRecords {
  const apiary:Apiary={id:"demo-apiary",user_id:owner,name:"DEMO: Community Apiary",district:"Illustrative Uganda",subcounty:null,notes:"Fictional sample; not a pilot location.",created_at:date,archived_at:null};
  const hives:Hive[]=[{id:"demo-h01",user_id:owner,apiary_id:apiary.id,label:"DEMO-H01",hive_type:"Langstroth",installed_on:"2026-12-20",notes:"Sample colony",created_at:date,archived_at:null},{id:"demo-h02",user_id:owner,apiary_id:apiary.id,label:"DEMO-H02",hive_type:"Kenyan Top Bar",installed_on:"2026-12-20",notes:"Sample colony",created_at:date,archived_at:null}];
  const inspection:Inspection={id:"demo-i1",user_id:owner,hive_id:hives[0].id,inspected_at:date,activity_status:"lower than expected",brood_observations:"observed",stores_status:"low",concern_flags:["other"],notes:"Sample observation; recheck stores.",action_required:true,follow_up_due_at:"2026-12-24T00:00:00Z",created_at:date};
  const harvest:Harvest={id:"demo-harvest",user_id:owner,hive_id:hives[1].id,status:"planned",harvested_at:null,quantity:4.5,quantity_unit:"kg",method:"Example method",readiness_checklist:{"0":true,"1":true},readiness_notes:"Fictional beekeeper assessment.",notes:"No actual harvest or measured yield.",created_at:date};
  const task:Task={id:"demo-task",user_id:owner,apiary_id:null,hive_id:hives[0].id,title:"DEMO: Recheck hive stores",description:"Sample reminder",due_at:inspection.follow_up_due_at,status:"open",priority:"normal",created_at:date};
  return {apiaries:[apiary],hives,inspections:[inspection],harvests:[harvest],tasks:[task]};
}
export type DemoInspectionInput=Pick<Inspection,"hive_id"|"inspected_at"|"activity_status"|"brood_observations"|"stores_status"|"concern_flags"|"notes"|"action_required"|"follow_up_due_at">;
export function applyDemoInspection(records:DemoRecords,input:DemoInspectionInput,id:string):DemoRecords{
  if(!records.hives.some(h=>h.id===input.hive_id))throw new Error("Choose a sample hive.");
  const inspection:Inspection={...input,id,user_id:owner,created_at:input.inspected_at};
  const task:Task={id:id+"-task",user_id:owner,apiary_id:null,hive_id:input.hive_id,title:"DEMO: Follow up after inspection",description:input.notes??"Sample inspection follow-up",due_at:input.follow_up_due_at,status:"open",priority:"normal",created_at:input.inspected_at};
  return {...records,inspections:[inspection,...records.inspections],tasks:input.action_required?[task,...records.tasks]:records.tasks};
}

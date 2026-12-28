import { describe, expect, it } from "vitest";
import { taskState, readinessSummary, toCsv } from "../lib/domain";
describe("domain helpers",()=>{
  it("marks overdue open tasks",()=>expect(taskState("2020-01-01","open",new Date("2021-01-01"))).toBe("overdue"));
  it("does not mark completed tasks overdue",()=>expect(taskState("2020-01-01","completed",new Date("2021-01-01"))).toBe("completed"));
  it("keeps an open due-today task upcoming",()=>expect(taskState("2026-12-28T00:00:00Z","open",new Date("2026-12-28T10:00:00Z"))).toBe("upcoming"));
  it("counts all five readiness checks, even when unchecked keys are absent",()=>expect(readinessSummary({"0":true,"2":true})).toEqual({checked:2,total:5}));
  it("shows five unchecked readiness checks for empty records",()=>expect(readinessSummary({})).toEqual({checked:0,total:5}));
  it("quotes CSV values safely",()=>expect(toCsv([{name:'Hive "A"',count:2}])).toBe('"name","count"\n"Hive ""A""","2"'));
  it("neutralizes spreadsheet formulas in user-entered text",()=>expect(toCsv([{note:'=1+1'},{note:'   @SUM(A1:A2)'}])).toBe('"note"\n"\'=1+1"\n"\'   @SUM(A1:A2)"'));
});

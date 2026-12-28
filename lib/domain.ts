export function taskState(dueAt: string | null, status: string, now = new Date()) {
  if (status === "completed") return "completed" as const;
  if (!dueAt) return "upcoming" as const;
  const localDay = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return dueAt.slice(0, 10) < localDay ? "overdue" as const : "upcoming" as const;
}
export function readinessSummary(checklist: Record<string, boolean>) {
  const keys = ["0", "1", "2", "3", "4"];
  return { checked: keys.filter(key => checklist[key] === true).length, total: keys.length };
}
export function csvEscape(value: unknown) {
  let text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  // CSV quoting alone does not prevent spreadsheet formula execution.
  if (typeof value === "string" && /^[\s\uFEFF]*[=+\-@]/u.test(text)) text = "'" + text;
  return `"${text.replaceAll('"', '""')}"`;
}
export function toCsv(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const keys = [...new Set(rows.flatMap(row => Object.keys(row)))];
  return [keys.map(csvEscape).join(","), ...rows.map(row => keys.map(key => csvEscape(row[key])).join(","))].join("\n");
}

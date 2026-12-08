import { initialReports } from "@/data/reports";
import type { Category, ItemReport, ReportKind } from "@/types";

export const REPORTS_STORAGE_KEY = "findit:reports";

export function getReports(userReports: ItemReport[] = []) {
  return [...userReports, ...initialReports];
}

export function createReport(input: {
  kind: ReportKind;
  title: string;
  category: Category;
  location: string;
  description: string;
  occurredAt?: string;
}): ItemReport {
  return {
    ...input,
    id: `report-${Date.now()}`,
    status: input.kind,
    community: input.location.split(",")[0] ?? "Nearby",
    reportedAt: new Date().toISOString().slice(0, 10),
    occurredAt: input.occurredAt,
    color: "sage",
    icon: input.category === "Electronics" ? "phone" : input.category === "Pets" ? "paw" : input.category === "Documents" ? "card" : "bag",
  };
}

export function filterReports(
  reports: ItemReport[],
  options: {
    query?: string;
    kind?: ReportKind | "all";
    category?: Category | "all";
    community?: string | "all";
    sort?: "latest" | "oldest";
    pastWeek?: boolean;
  },
) {
  const query = options.query?.trim().toLowerCase() ?? "";
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  return reports.filter((report) => {
    const matchesKind = !options.kind || options.kind === "all" || report.kind === options.kind;
    const matchesCategory = !options.category || options.category === "all" || report.category === options.category;
    const matchesCommunity = !options.community || options.community === "all" || report.community === options.community;
    const matchesDate = !options.pastWeek || new Date(`${report.reportedAt}T12:00:00`) >= weekAgo;
    const text = `${report.title} ${report.category} ${report.location} ${report.description}`.toLowerCase();
    return matchesKind && matchesCategory && matchesCommunity && matchesDate && (!query || text.includes(query));
  }).sort((a, b) => {
    const direction = options.sort === "oldest" ? 1 : -1;
    return direction * a.reportedAt.localeCompare(b.reportedAt);
  });
}

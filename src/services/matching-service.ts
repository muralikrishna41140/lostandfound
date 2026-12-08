import { initialMatches, initialReports } from "@/data/reports";
import type { ItemReport, MatchCandidate } from "@/types";

export const MATCHES_STORAGE_KEY = "findit:matches";

export function getMatches() {
  return initialMatches;
}

export function findPotentialMatches(report: ItemReport, reports: ItemReport[]) {
  return reports
    .filter((candidate) => candidate.id !== report.id && candidate.kind !== report.kind)
    .map((candidate) => {
      const sameCategory = candidate.category === report.category;
      const sameCommunity = candidate.community === report.community;
      const confidence = Math.min(98, 42 + (sameCategory ? 30 : 0) + (sameCommunity ? 20 : 0));
      return { candidate, confidence };
    })
    .filter(({ confidence }) => confidence >= 62)
    .sort((a, b) => b.confidence - a.confidence);
}

export function createReportMatches(userReports: ItemReport[]) {
  const reports = [...userReports, ...initialReports];
  return userReports.flatMap((report) => findPotentialMatches(report, reports).map(({ candidate, confidence }) => ({
    id: `generated-${report.id}-${candidate.id}`,
    lostReportId: report.kind === "lost" ? report.id : candidate.id,
    foundReportId: report.kind === "found" ? report.id : candidate.id,
    title: candidate.title,
    location: candidate.location,
    category: candidate.category,
    confidence,
    reasons: [
      ...(report.category === candidate.category ? ["Matching category"] : []),
      ...(report.community === candidate.community ? ["Same community"] : []),
      "Recent reports",
    ],
    status: "new" as const,
  })));
}

export function updateMatchStatus(matches: MatchCandidate[], id: string, status: MatchCandidate["status"]) {
  return matches.map((match) => match.id === id ? { ...match, status } : match);
}

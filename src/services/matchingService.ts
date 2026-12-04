import { demoUsers } from "../data/demo";
import type { Concern, DemoUser } from "../types/domain";

export type ResearcherMatch = { researcher: DemoUser; score: number; expertise: string[]; explanation: string };

export function getResearcherMatches(concern: Concern): ResearcherMatch[] {
  const haystack = `${concern.title} ${concern.description ?? ""} ${concern.category}`.toLowerCase();
  const categoryTerms = concern.category.toLowerCase() === "flooding" ? ["flood", "drainage", "rain"] : concern.category.toLowerCase().includes("water") ? ["water", "drought", "irrigation"] : concern.category.toLowerCase() === "drought" ? ["drought", "heat", "agriculture"] : [concern.category.toLowerCase()];
  return demoUsers
    .filter((user) => user.role === "Student / Researcher")
    .map((researcher) => {
      const expertise = (researcher.expertiseTags ?? []).filter((tag) => haystack.includes(tag.toLowerCase()) || categoryTerms.some((term) => tag.toLowerCase().includes(term)));
      const interestText = researcher.researchInterests?.toLowerCase() ?? "";
      const interest = Boolean(interestText) && haystack.split(/\s+/).some((word) => word.length > 4 && interestText.includes(word));
      const score = Math.min(98, expertise.length * 24 + (interest ? 12 : 0) + (researcher.specialization?.toLowerCase().includes(concern.category.toLowerCase()) ? 10 : 0));
      return { researcher, score, expertise, explanation: expertise.length ? `Matches ${expertise.join(", ")} expertise.` : interest ? "Research interests overlap with this concern." : "General climate-resilience research profile." };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score || a.researcher.name.localeCompare(b.researcher.name))
    .slice(0, 5);
}

export function isResearchEligible(concern: Concern) {
  return ["Matching", "In Research"].includes(concern.status) || concern.reviewDecision === "Verified";
}

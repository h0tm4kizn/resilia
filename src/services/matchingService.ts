import { demoUsers } from "../data/demo";
import type { Concern, DemoUser } from "../types/domain";
import { climateCategoryKeywords } from "../utils/climateCategories";

export type ResearcherMatch = {
  researcher: DemoUser;
  score: number;
  expertise: string[];
  matchingCriteria: string[];
  explanation: string;
};

export function getResearcherMatches(concern: Concern): ResearcherMatch[] {
  const haystack = `${concern.title} ${concern.description ?? ""} ${concern.category}`.toLowerCase();
  const categoryTerms = climateCategoryKeywords[concern.category] ?? [concern.category.toLowerCase()];
  return demoUsers
    .filter((user) => user.role === "Student / Researcher")
    .map((researcher) => {
      const expertise = (researcher.expertiseTags ?? []).filter((tag) => haystack.includes(tag.toLowerCase()) || categoryTerms.some((term) => tag.toLowerCase().includes(term)));
      const interestText = researcher.researchInterests?.toLowerCase() ?? "";
      const interestWords = [...new Set(haystack.split(/\s+/).filter((word) => word.length > 4 && interestText.includes(word)))];
      const interest = interestWords.length > 0;
      const specializationMatch = Boolean(researcher.specialization?.toLowerCase().includes(concern.category.toLowerCase()));
      const score = Math.min(98, expertise.length * 24 + (interest ? 12 : 0) + (specializationMatch ? 10 : 0));
      const matchingCriteria = [
        expertise.length ? `Relevant expertise in ${expertise.join(", ")}` : "",
        interest ? `Research interests related to ${interestWords.join(", ")}` : "",
        specializationMatch ? `Academic specialization aligned with ${concern.category}` : "",
      ].filter(Boolean);
      const explanation = matchingCriteria.length
        ? `${matchingCriteria.join("; ")}.`
        : "A broader climate-resilience profile produced a limited relevance signal.";
      return { researcher, score, expertise, matchingCriteria, explanation };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score || a.researcher.name.localeCompare(b.researcher.name))
    .slice(0, 5);
}

export function isResearchEligible(concern: Concern) {
  return concern.reviewDecision === "Verified" && ["Matching", "In Research", "Completed"].includes(concern.status);
}

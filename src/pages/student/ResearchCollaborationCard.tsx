import { ChevronRight, CircleCheck, MapPin, UsersRound } from "lucide-react";
import { demoUniversities, demoUsers } from "../../data/demo";
import { getCollaborationProgress } from "../../services/collaborationStore";
import type { ResearchCollaboration } from "../../types/domain";
import type { BadgeComponent } from "./types";

type Props = {
  collaboration: ResearchCollaboration;
  Badge: BadgeComponent;
  onViewDetails: () => void;
};

export default function ResearchCollaborationCard({ collaboration, Badge, onViewDetails }: Props) {
  const progress = getCollaborationProgress(collaboration);
  const completed = collaboration.milestones.filter((milestone) => milestone.status === "Completed").length;
  const nextMilestone = collaboration.milestones.find((milestone) => milestone.status !== "Completed");
  const leadResearcher = demoUsers.find((user) => user.id === collaboration.leadResearcherId)?.name ?? "Unassigned";
  const universities = collaboration.universityIds
    .map((id) => demoUniversities.find((university) => university.id === id)?.name)
    .filter(Boolean) as string[];

  return (
    <article className="student-research-card">
      <div className="student-research-card-head">
        <Badge>{collaboration.status}</Badge>
        <span className="student-research-progress-percent">{progress}%</span>
      </div>
      <h2>{collaboration.title}</h2>
      <p className="student-research-description">{collaboration.communityNeeds}</p>
      <div className="student-research-meta">
        <span><MapPin size={15} aria-hidden="true" />{collaboration.location}</span>
        <span><UsersRound size={15} aria-hidden="true" />{universities.length} participating {universities.length === 1 ? "university" : "universities"}</span>
      </div>
      <div className="student-research-lead"><strong>Lead researcher</strong><span>{leadResearcher}</span></div>
      {universities.length > 0 && <div className="student-research-universities"><strong>Participating universities</strong><span>{universities.join(" · ")}</span></div>}
      <div className="student-research-progress">
        <div className="student-research-progress-label"><strong>Progress</strong><span>{completed}/{collaboration.milestones.length} milestones complete</span></div>
        <div className="project-progress-track" aria-label={`${progress}% complete`}><span style={{ width: `${progress}%` }} /></div>
        <span className="student-research-next">{nextMilestone ? `Next: ${nextMilestone.title}` : "All milestones completed"}</span>
      </div>
      <div className="student-research-milestones">
        {collaboration.milestones.slice(0, 3).map((milestone) => (
          <span key={milestone.id} className={milestone.status === "Completed" ? "completed" : ""}>
            <CircleCheck size={15} aria-hidden="true" />{milestone.title}
          </span>
        ))}
      </div>
      <button className="text-link student-research-details" type="button" onClick={onViewDetails}>View details <ChevronRight size={15} /></button>
    </article>
  );
}

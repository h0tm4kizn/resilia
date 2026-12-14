import { useEffect, useState } from "react";
import { Building2, ChevronRight, CheckSquare, CloudRain, MapPin, Network } from "lucide-react";
import { demoUniversities, demoUsers } from "../../data/demo";
import { getCollaborationProgress } from "../../services/collaborationStore";
import type { ResearchCollaboration } from "../../types/domain";
import type { AdministratorPageProps } from "./types";
import Pagination from "../../components/ui/Pagination";

const PROJECTS_PER_PAGE = 6;

function ProjectDetails({ collaboration, concern, proposal, dependencies: { Modal, Badge }, onClose }: { collaboration: ResearchCollaboration; concern?: { title: string; description?: string }; proposal?: { title: string; focus: string }; dependencies: AdministratorPageProps["dependencies"]; onClose: () => void }) {
  const progress = getCollaborationProgress(collaboration);
  const researchers = collaboration.researcherIds.map((id) => demoUsers.find((user) => user.id === id)?.name).filter(Boolean);
  const universities = collaboration.universityIds.map((id) => demoUniversities.find((university) => university.id === id)?.name).filter(Boolean);
  return <Modal className="admin-project-detail-modal" title={`Research project: ${collaboration.title}`} onClose={onClose}>
    <div className="admin-project-detail-content">
      <div className="admin-project-detail-header"><div><span className="section-kicker">Research Project</span><h2>{collaboration.title}</h2></div><Badge>{collaboration.status}</Badge></div>
      <section className="admin-project-detail-section"><span className="section-kicker">Project Overview</span><div className="submission-detail-grid"><div><span>Related community concern</span><strong>{concern?.title ?? "Unavailable"}</strong></div><div><span>Climate category</span><strong>{collaboration.category || "Unavailable"}</strong></div><div><span>Affected location</span><strong>{collaboration.location || "Unavailable"}</strong></div><div><span>Partner universities</span><strong>{universities.length ? universities.join(", ") : "Unavailable"}</strong></div><div><span>Researcher / team</span><strong>{researchers.length ? researchers.join(", ") : "Unavailable"}</strong></div><div><span>Implementation status</span><strong>{collaboration.implementationStatus}</strong></div></div>{concern?.description && <p className="modal-note">{concern.description}</p>}{proposal?.focus && <p className="modal-note">Research focus: {proposal.focus}</p>}</section>
      <section className="admin-project-detail-section"><div className="admin-project-detail-section-heading"><span className="section-kicker">Research Progress</span><strong>{progress}%</strong></div><div className="project-progress-track"><span style={{ width: `${progress}%` }} /></div>{collaboration.milestones.length ? <div className="admin-project-milestone-list">{collaboration.milestones.map((milestone) => <div className="admin-project-milestone" key={milestone.id}><div><b>{milestone.title}</b><span>{milestone.description}</span></div><Badge>{milestone.status}</Badge></div>)}</div> : <p className="modal-note">No milestone records are available.</p>}</section>
      <section className="admin-project-detail-section"><span className="section-kicker">Research Outputs</span>{collaboration.outputs.length ? <div className="admin-project-output-list">{collaboration.outputs.map((output) => <div key={output.id}><b>{output.title}</b><span>{output.description}</span><Badge>{output.status}</Badge></div>)}</div> : <p className="modal-note">No research outputs are recorded.</p>}</section>
      <section className="admin-project-detail-section"><span className="section-kicker">Project Activity</span>{collaboration.feedback.length ? <div className="admin-project-output-list">{collaboration.feedback.map((feedback) => <div key={feedback.id}><b>{feedback.type}</b><span>{feedback.note}</span><small>{feedback.date}</small></div>)}</div> : <p className="modal-note">No project activity is recorded.</p>}<p className="modal-note">Last updated: {collaboration.updatedAt || "Unavailable"}</p></section>
    </div>
  </Modal>;
}

export default function ProjectManagement({ dependencies }: AdministratorPageProps) {
  const { Shell, Badge, Modal, getCollaborations, getStored, getStoredProposals } = dependencies;
  const collaborations = getCollaborations();
  const concerns = getStored();
  const proposals = getStoredProposals();
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ResearchCollaboration | null>(null);
  const totalPages = Math.max(1, Math.ceil(collaborations.length / PROJECTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = collaborations.slice((currentPage - 1) * PROJECTS_PER_PAGE, currentPage * PROJECTS_PER_PAGE);
  useEffect(() => setPage(1), [collaborations.length]);
  const selectedConcern = selected ? concerns.find((concern) => concern.id === selected.concernId) : undefined;
  const selectedProposal = selected ? proposals.find((proposal) => proposal.id === selected.proposalId) : undefined;

  return <Shell>
    <div className="workspace-page admin-workspace">
      <div className="page-title"><div><div className="section-kicker">Platform administration</div><h1>Research Projects</h1><p>Monitor community–university collaborations and their current progress.</p></div></div>
      {collaborations.length ? <>
        <section className="admin-project-grid">
          {visible.map((collaboration) => {
            const progress = getCollaborationProgress(collaboration);
            return <article className="panel admin-project-card admin-project-record" key={collaboration.id}>
              <div className="panel-head"><div><h2>{collaboration.title}</h2></div><Badge>{collaboration.status}</Badge></div>
              <div className="admin-project-meta"><span><small><CloudRain size={14} aria-hidden="true" />Climate category</small><strong>{collaboration.category}</strong></span><span><small><MapPin size={14} aria-hidden="true" />Affected location</small><strong>{collaboration.location}</strong></span></div>
              <div className="admin-project-progress"><div><span>Research progress</span><strong>{progress}%</strong></div><div className="project-progress-track" role="progressbar" aria-label={`Research progress for ${collaboration.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div></div>
              <div className="admin-project-footer"><span><small><Building2 size={14} aria-hidden="true" />Partner universities</small><strong>{collaboration.universityIds.length}</strong></span><span><small><CheckSquare size={14} aria-hidden="true" />Implementation status</small><strong>{collaboration.implementationStatus}</strong></span></div>
              <button className="admin-project-details-action" type="button" onClick={() => setSelected(collaboration)} aria-label={`View project details for ${collaboration.title}`}>View project details <ChevronRight size={16} aria-hidden="true" /></button>
            </article>;
          })}
        </section>
        {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} ariaLabel="Research project pages" />}
      </> : <section className="panel matching-empty"><Network size={30} /><h2>No research projects recorded</h2><p>Active collaborations will appear here when demo records exist.</p></section>}
    </div>
    {selected && <ProjectDetails collaboration={selected} concern={selectedConcern} proposal={selectedProposal} dependencies={dependencies} onClose={() => setSelected(null)} />}
  </Shell>;
}

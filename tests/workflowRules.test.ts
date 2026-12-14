import assert from "node:assert/strict";
import { canTransitionCollaboration, getAllowedCollaborationStatuses, isConcernReviewable, nextMilestoneStatus } from "../src/services/workflowRules.ts";

{
  assert.equal(isConcernReviewable("Submitted"), true);
  assert.equal(isConcernReviewable("Resubmitted"), true);
  assert.equal(isConcernReviewable("Under Review"), true);
  assert.equal(isConcernReviewable("Clarification Requested"), false);
  assert.equal(isConcernReviewable("Matching"), false);
}

{
  assert.equal(canTransitionCollaboration("Planning", "Active"), true);
  assert.equal(canTransitionCollaboration("Active", "Completed"), true);
  assert.equal(canTransitionCollaboration("Completed", "Active"), false);
  assert.deepEqual(getAllowedCollaborationStatuses("Discontinued"), []);
}

{
  assert.equal(nextMilestoneStatus("Not Started"), "In Progress");
  assert.equal(nextMilestoneStatus("In Progress"), "Completed");
  assert.equal(nextMilestoneStatus("Completed"), "In Progress");
}

console.log("Workflow rule assertions passed.");

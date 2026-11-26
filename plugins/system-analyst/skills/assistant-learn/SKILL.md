---
name: assistant-learn
description: "Propose one reusable analyst working lesson, wait for confirmation and save it in the appropriate workspace-owned file. Use after a correction or non-obvious discovery; not for silently changing shared system facts or global memory."
---

# Learn from analytical work

Read `../../context/assistant-maintenance.md` before proceeding. Its ownership,
confirmation, privacy and Git rules apply to this workflow.

## Procedure

1. Establish the analytical workspace and read its instructions, existing
   learnings, relevant case context and personal skills. Identify one durable
   working lesson from the supplied correction and its observed outcome.
   Check for duplicates and contradictory rules. If no useful new lesson exists,
   say so and stop without editing. Do not reconstruct missing earlier evidence.
2. Choose the narrowest justified destination:
   - A workspace working rule belongs in `AGENTS.md`, preferably under the
     existing learning section or `## Confirmed learnings`.
   - A longer lesson may use `learnings/<topic>.md` with an explicit reference
     from `AGENTS.md`; include both paths in the proposed change.
   - A repeatable personal analytical procedure belongs in the workspace's
     own `.agents/skills/<name>/SKILL.md`; pass the approved change to
     `assistant-skill` rather than editing a distributed skill.
   - A case-only observation belongs with that case, not as a durable rule.
   - A codebase fact or shared source catalog correction needs original evidence
     and a separately authorized source-maintenance task in the owning repo.
     Give a scoped handoff instead of treating it as a personal/global fact.
   - A reusable team procedure can later be generalized with `assistant-share`.
3. Inspect the selected targets' Git status and staged/unstaged diffs. Preserve
   existing content. Show the exact proposed English text/diff, destination,
   scope, evidence or limitation, and why the lesson will help again.
   A user-confirmed working rule is not proof of a DB object, deployed behavior,
   causal diagnosis or stakeholder approval.
4. Ask the user to confirm the complete change and wait. Rejection or no answer
   means no writes, no memory operation and no commit. Do not persist sensitive
   content even if it appeared in the correction.
5. For a profile/note, apply only the approved patch and review the diff.
   For a skill, invoke `assistant-skill` from this plugin with the confirmed
   patch, workspace and intended scope before writing it. That skill owns
   authoring/discovery and any requested commit; do not pre-apply the patch
   or produce a duplicate commit. If invocation is unavailable, state the
   pending handoff instead of claiming the skill was updated.
6. State what was saved and where future sessions find it. Commit only when
   explicitly requested under the maintenance contract. Do not push or change
   the installed plugin, shared catalog, application repository or global
   Copilot Memory as part of this workspace learning.

## Done when

- The exact lesson and destination were confirmed before any write.
- The lesson is new, scoped and discoverable without converting a hypothesis
  or a single-case observation into a universal system rule.
- Only the agreed workspace content changed, or a precise source handoff is pending.
- A skill change is handled by `assistant-skill`; write, discovery and optional
  commit status are reported accurately.

## Example

"We confused main with the deployed release. Use assistant-learn to propose a
lesson." Propose a release-verification working rule, not an invented deployment
mapping or a change to the shared source catalog.

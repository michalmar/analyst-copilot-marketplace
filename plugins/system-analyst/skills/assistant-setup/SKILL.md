---
name: assistant-setup
description: "Set up or revise an analytical workspace's working profile through a focused conversation, then apply the confirmed AGENTS.md changes. Use for first setup or changed analyst/team working preferences, not plugin installation or application configuration."
---

# Set up the analyst workspace

Read `../../context/assistant-maintenance.md` before proceeding. Its ownership,
confirmation, privacy and Git rules apply to this workflow.

## Inputs and boundaries

Use the user's selected analytical workspace, such as an analyst playground, not
the installed plugin or marketplace maintenance repository. Do not assume a
machine path or require a remote. The analyst agent, analytical methods and
shared source catalog are already distributed by the plugin; setup personalizes
how the analyst works, not another copy of them. It does not connect services,
clone repositories, configure Git or install skills.

## Procedure

1. Establish the workspace Git root and read its `AGENTS.md`, `CONTEXT.md` when
   present and existing profile/learnings. Inspect the intended files' status
   and diffs. If the root or ownership is uncertain, ask before writing.
2. Reuse the confirmed analytical scope and preferences already present. Ask one
   focused question at a time about missing information that matters:
   - Which target systems, modules or analytical activities the workspace focuses on.
   - Team collaboration, review and approval process, when known.
   - Additional systems or source restrictions not covered by shared context.
   - Communication, output format and working preferences.
   Do not collect personal identifiers, real customer records, credentials or
   other unnecessary private details. Allow an area to remain explicitly
   unspecified. On repeat runs, ask what changed instead of repeating the full
   interview.
3. Propose a concise English profile in `AGENTS.md`, reusing suitable existing
   headings or adding `## Analyst profile`. Show the exact diff and destination.
   Preserve existing routing, safety rules, evidence requirements and confirmed
   learnings; never replace the entire file with a generic profile. State that
   the rules apply to this workspace and may be visible to its collaborators.
4. Do not duplicate the plugin's `sources.yaml`. If local checkout/environment
   bindings are needed, explain the optional workspace `context.local.yaml`
   convention and propose any requested local-only edit separately. A catalog
   entry or local binding is not proof of access. Leave missing connections
   and source mappings explicit rather than manufacturing them.
5. Ask for confirmation of the proposed profile and wait. Apply only the
   confirmed changes, then inspect the resulting diff. If the user rejects
   the proposal, write nothing. If it already matches, report no change.
6. Report the resulting profile, remaining setup gaps and actual write status.
   Commit only on an explicit commit request under the shared maintenance
   contract; never configure template pulls, change `origin` or push.

## Done when

- The selected workspace profile reflects confirmed working preferences or
  explicit choices to leave information unspecified.
- Existing workspace instructions and lessons remain intact.
- The exact profile was confirmed before writing, and the actual write/commit
  status and missing source access are clear.
- No shared catalog, installed plugin or application source was edited.

## Example

"Use assistant-setup in this analyst playground. Help me define how I want to
prepare analyses and handovers." Start from its existing instructions; do not
rerun installation or invent the team's approval process.

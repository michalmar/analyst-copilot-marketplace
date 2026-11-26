---
name: assistant-skill
description: "Create or improve a project-scoped analytical skill in the selected analyst workspace and check its discoverability. Use to turn a repeatable personal procedure into a skill; cross-workspace installation requires a separate explicit request."
---

# Build an analyst's workspace skill

Read `../../context/assistant-maintenance.md` before proceeding. Its ownership,
confirmation, privacy and Git rules apply to this workflow.

## Scope

Keep editable personal source in the analytical workspace's
`.agents/skills/<name>/`. The plugin supplies common procedures; do not patch
or copy a distributed `assistant-*` or `analyst-*` skill to personalize it.
A workspace skill needs no user-scope installation to be a project skill.
It is not automatically available in other repositories.

## Procedure

1. Establish the workspace root, read its instructions and inspect the target
   skill plus all required supporting files. Inspect status and staged/unstaged
   diffs. Clarify the task, trigger, inputs, outputs and safeguards if missing.
   Reuse a complete confirmed patch from `assistant-learn`; do not ask for its
   content approval again or broaden it without confirmation.
2. Agree on a lowercase English kebab-case name of at most 64 characters.
   Reserve `assistant-*` and `analyst-*` for distributed workflows. Check existing
   workspace and available installed skills for collisions; do not overwrite an
   unrelated skill or claim uniqueness when installed inventory is unavailable.
3. Propose the exact English `SKILL.md` and necessary supporting files. Use
   YAML frontmatter with a matching `name` and a description stating the
   result and trigger. Include actionable steps, inputs, analytical boundaries,
   evidence handling and observable completion criteria. Do not invent business
   rules, source access or a need for executable tooling.
4. Keep references portable. A shared analytical procedure may read the plugin's
   context only through a location actually available in that host; never copy
   a plugin-relative path into an unrelated project skill. Prefer the
   workspace's documented source-access route. If that context cannot be
   located, report it as missing. Include needed supporting resources with the
   personal skill and remove machine paths, secrets and installation metadata.
5. Show the patch, destination and project scope and wait for confirmation
   unless that exact change was already confirmed. Then write only those
   files. Preserve existing behavior when updating a skill. No confirmation
   means no source writes.
6. Check frontmatter, name/directory agreement, referenced resources and the
   intended trigger. Try a representative redacted/synthetic task when the
   host and required sources permit it; respect the new skill's own approval
   and action boundaries. Distinguish a static review or supplied example from
   an actual invocation and observed result. Report unperformed/blocked trials.
7. Use the host's available skill discovery/reload mechanism, or explain that a
   new session may be needed. Verify the resolved skill path belongs to this
   workspace before reporting it available. File creation alone does not prove
   the current session loaded it.
8. Default to project scope. Only if the user separately requests cross-workspace
   installation, establish the exact destination, inspect the installed tool's
   supported command and confirm any replacement before proceeding. Never run
   a force/user-scope install as an automatic authoring step. Installation
   failures must leave the editable source and pending step visible; they do
   not authorize another destination. For team reuse, use `assistant-share`.
9. Review the final source diff. Commit only on an explicit commit request,
   following the shared contract. Report source path, scope, discovery/trial
   result and any pending installation. Do not push.

## Done when

- The confirmed personal procedure has valid editable source in the workspace,
  without modifying or shadowing distributed skill names.
- Referenced files resolve, and trial/discovery results reflect actual observations.
- Project scope is explicit; any cross-workspace installation/replacement was
  separately requested and its actual status is reported.
- No automatic global install, forced overwrite, publication or commit occurred.

## Example

"Turn my repeated analytical handover checklist into a personal skill."
Create a distinct workspace skill such as `my-handover-checklist`; do not edit
the installed `analyst-handover` or install globally without a separate request.

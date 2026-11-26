---
name: assistant-share
description: "Generalize a workspace-owned analytical skill and prepare an approved local contribution to the analyst-copilot marketplace's system-analyst plugin. Use for sharing with colleagues; remote publication is a separate operation."
---

# Share an analytical skill with colleagues

Read `../../context/assistant-maintenance.md` before proceeding. Its ownership,
confirmation, privacy and Git rules apply to this workflow.

## Destination and stop point

The intended destination is the maintained **`analyst-copilot` marketplace** and
its **`system-analyst` plugin**. Do not hard-code a GitHub owner/repository or
derive the source checkout from the installed package. The user must select the
writable marketplace source. Local contribution needs no remote, push access,
pull request or additional marketplace-maintenance plugin. Stop at a sanitized
local candidate or an approved local source change; publication is never implicit.

## Procedure

1. Establish the analytical workspace. Read the selected workspace-owned
   skill and every supporting resource it needs. Clarify the reusable goal
   and audience. Preserve the personal source. If asked to share a distributed
   skill, stop and identify it as a source-maintenance request instead of
   presenting another copy as a new personal contribution.
2. Inspect the intended candidate location `sharing/<name>/` and any existing
   content/diffs. Generalize before writing: remove personal/third-party
   details, case evidence, local paths, credentials, sensitive/log payloads and
   installation tracking metadata. Preserve useful analytical behavior.
   If safe separation is impossible, stop without writing the sensitive content.
3. Prepare the sanitized English candidate under the selected workspace's
   `sharing/<name>/`, including required supporting files. Check references:
   copied personal project paths and installed-plugin paths must not leak into
   the shared package. Propose only a distinct, noncolliding skill name; reserve
   `assistant-*` and `analyst-*` for existing distributed workflows unless a
   separately approved source-maintenance change explicitly targets them.
   The candidate is a draft, not an installed or published skill.
4. Ask for the maintained marketplace source path if not explicitly selected.
   Verify its Git root and base revision. Read
   `.github/plugin/marketplace.json` and require `name: analyst-copilot`.
   Resolve the `system-analyst` entry's local `source` path and verify that it
   stays within this Git root, including symlink resolution. Read that plugin's
   root `plugin.json`; require the matching name and Agent Plugins 1.0 schema.
   A different destination, missing source checkout or unverifiable manifest
   is a blocker, not permission to retarget/create a repository.
5. Inspect the marketplace targets' status and staged/unstaged diffs. Compare
   existing skill names and behavior to avoid duplicates. Show the sanitized
   candidate diff, removed context categories without their values, exact
   source destination and intended local stop point. Propose portable resource
   references and necessary agent/docs updates. Apply the repository's version
   policy; for this marketplace, propose a version increment consistently in
   plugin manifest, marketplace entry and marketplace metadata.
6. Ask for explicit confirmation of the complete transfer and source changes.
   Until confirmed, do not edit the marketplace. If approval or write access
   is unavailable, report the candidate and a self-contained handoff:
   workspace/candidate path, selected marketplace root and base revision,
   plugin path, proposed name/behavior/files/version and pending confirmation
   or access. Do not claim a contribution was applied.
7. After confirmation, apply only the approved contribution when this session
   is allowed to maintain that source checkout; otherwise hand it off to a
   permitted source-maintenance session. Do not register repos in an app,
   depend on another plugin's helper skills or edit a cached installation.
   Recheck target revision/diffs before transfer if work continued elsewhere.
   A live-mounted source checkout is allowed only after the explicit selection
   and source verification above.
8. Run the destination's relevant validation and inspect references, metadata,
   naming, privacy and routing/docs changes. Test discovery or a representative
   task in an isolated configuration only when available; do not alter the
   user's installation as validation. Report failed or unperformed steps.
   Commit only if explicitly requested, using confirmed source paths.
9. Report whether the result is a draft candidate or a validated local source
   contribution, and its actual commit status. A local change is not publication.
   Do not add/change remotes, push, open a PR or install/update globally.

## Done when

- The personal original remains intact and the candidate contains only safe,
  portable, reusable analytical instructions/resources.
- The exact local destination is verified or a precise missing-source handoff
  is reported; no external default or unrelated plugin dependency was inferred.
- Marketplace changes occur only after confirmation, with consistent versions
  and honest validation/discovery status.
- Candidate, source contribution, commit and publication status are unambiguous.

## Example

"Share my analytical checklist with colleagues." Prepare a sanitized candidate,
ask for the maintained `analyst-copilot` source checkout, and confirm the local
contribution. An absent `origin` is normal for a local pilot or demo.

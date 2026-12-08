# Marketplace maintenance

This repository distributes the universal `system-analyst` plugin, not target
application source code. Keep the marketplace and plugin local until publication
is explicitly requested. Do not configure a remote, publish, install globally,
connect services or clone application repositories as a side effect of
maintaining the package.

Use English for agent and skill instructions and Czech for analyst-facing
documentation unless another language is requested. Preserve the five core
analytical workflows, their supplementary skills and their boundaries: analysis is not
implementation, approval, ticket publication or production work. The opt-in
Dynamic Workflow must leave scope decisions and release to the analyst. The four
`assistant-*` workflows maintain analyst-owned workspace content. Keep their
confirmation and ownership rules in
`plugins/system-analyst/context/assistant-maintenance.md`; do not turn personal
setup/learning into implicit shared-plugin edits, commits or global installs.

Shared system context belongs in `plugins/system-analyst/context/`. Preserve
provenance and distinguish stakeholder-reported catalog entries from verified
sources. Do not invent repository URLs, module ownership, database objects or
releases. Keep credentials, local paths, personal/customer data and
case-specific evidence out of the distributable package. Once populated with
organization-specific sources, the package requires access-controlled
distribution.

Use the Agent Plugins 1.0 layout: root plugin manifest, `skills/`, the
Copilot-specific agent under `com.github.copilot/agents/` and the optional
workflow extension under `com.github.copilot/extensions/`. Keep the marketplace
entry aligned with the plugin name and version. Check relative references after
moving or editing a component. YAML context is read by agent instructions; it
does not configure Copilot permissions or connections.

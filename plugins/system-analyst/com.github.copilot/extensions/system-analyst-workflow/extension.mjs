import { readFile } from "node:fs/promises";
import { defineWorkflow, joinSession } from "@microsoft/copilot-sdk/extension";
import { defineCaseWorkflow } from "./workflow.mjs";

const workflow = defineWorkflow(defineCaseWorkflow((skill) =>
    readFile(new URL(`../../../skills/${skill}/SKILL.md`, import.meta.url), "utf8"),
));

await joinSession({ workflows: [workflow] });

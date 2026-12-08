import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { defineCaseWorkflow } from "../plugins/system-analyst/com.github.copilot/extensions/system-analyst-workflow/workflow.mjs";

const plugin = new URL("../plugins/system-analyst/", import.meta.url);
const definition = defineCaseWorkflow((name) => readFile(new URL(`skills/${name}/SKILL.md`, plugin), "utf8"));
const intake = {
    mode: "discover", redacted: true, caseId: "demo",
    sources: [{ id: "S1", version: "1", reference: "Demo, goal", excerpt: "See current project status." }],
};
const blocker = { reference: "S1", question: "Who can change the status?" };

function execute(args, overrides = {}, history = {}) {
    const calls = [];
    const result = definition.run({
        args, agents: { author: "test-author", reviewer: "test-reviewer" },
        session: { workflow: { getRun: async (id) => history[id] } },
        phase() {},
        parallel: (work) => Promise.all(work.map(async (fn) => {
            try { return await fn(); } catch { return null; }
        })),
        async agent(prompt, { label, agent }) {
            calls.push({ label, agent, prompt });
            if (overrides[label] instanceof Error) throw overrides[label];
            if (label in overrides) return overrides[label];
            return { markdown: `Report for ${label}`, blockers: [] };
        },
    });
    return { calls, result };
}

const completed = (result) => ({ status: "completed", result });
async function discover() {
    const discovery = await execute(intake, { discovery: { markdown: "Unclear authority", blockers: [blocker] } }).result;
    return {
        history: { discovery: completed(discovery) },
        args: {
            mode: "analyze", redacted: true, discoveryRunId: "discovery",
            scope: {
                revision: discovery.revision, reference: "decisions.md#D-01",
                clarification: "Analyst confirms: the portfolio manager changes status.",
            },
        },
    };
}

test("discovery returns scoped questions without running the analysis", async () => {
    const run = execute(intake, { discovery: { markdown: "Unclear authority", blockers: [blocker] } });
    const result = await run.result;
    assert.equal(result.state, "awaiting-scope");
    assert.deepEqual(result.discovery.blockers, [blocker]);
    assert.deepEqual(run.calls.map((call) => call.label), ["discovery"]);
});

test("analysis requires a real discovery result and a matching scope record before calling agents", async () => {
    const { args, history } = await discover();
    const missing = execute(args);
    await assert.rejects(missing.result, /completed .* awaiting-scope/);
    assert.deepEqual(missing.calls, []);
    const stale = execute({ ...args, scope: { ...args.scope, revision: "stale" } }, {}, history);
    await assert.rejects(stale.result, /scope decision revision does not match/);
    assert.deepEqual(stale.calls, []);
    await assert.rejects(execute({ ...intake, redacted: false }).result, /synthetic or redacted/);
});

test("reviews the assembled analysis separately and never treats a draft as approved", async () => {
    const { args, history } = await discover();
    const analysis = execute(args, {}, history);
    const result = await analysis.result;
    assert.equal(result.state, "awaiting-analyst");
    assert.match(result.revision, /^[a-f0-9]{64}$/);
    assert.equal(analysis.calls.some(({ label }) => label === "discovery"), false);
    const process = analysis.calls.find(({ label }) => label === "process");
    assert.match(process.prompt, /Who can change the status/);
    assert.match(process.prompt, /the portfolio manager changes status/);
    const review = analysis.calls.find((call) => call.label === "review");
    assert.equal(review.agent, "test-reviewer");
    assert.match(review.prompt, /See current project status/);
    assert.match(review.prompt, /Report for data/);
});

test("preserves partial drafts on a parallel failure, oversized report, or blocking review", async () => {
    const { args, history } = await discover();
    const parallel = await execute(args, { motivation: new Error("Worker error") }, history).result;
    assert.equal(parallel.state, "blocked");
    assert.equal(parallel.stage, "motivation");
    assert.match(parallel.reason, /motivation task failed/);
    assert.ok(parallel.drafts.process);

    const oversized = await execute(args, { requirements: { markdown: "a".repeat(10001), blockers: [] } }, history).result;
    assert.equal(oversized.stage, "requirements");
    assert.match(oversized.reason, /10000/);
    assert.ok(oversized.drafts.process);

    const analysis = execute(args, { review: { markdown: "Unresolved conflict", blockers: [blocker] } }, history);
    const result = await analysis.result;
    assert.equal(result.state, "blocked");
    assert.equal(result.stage, "review");
    assert.equal(result.revision, undefined);
});

test("only reviews a handover for the exact analysis revision; release is manual", async () => {
    const prior = await discover();
    const analysis = await execute(prior.args, {}, prior.history).result;
    const history = { analysis: completed(analysis) };
    const args = {
        mode: "review-handover", redacted: true, analysisRunId: "analysis",
        decision: {
            reference: "decisions.md#D-02", revision: analysis.revision,
            excerpt: "Analyst approves the status change scenario for the cited revision.",
        },
        handover: "Draft item, acceptance criterion and test.",
    };
    const stale = execute({ ...args, decision: { ...args.decision, revision: "other" } }, {}, history);
    await assert.rejects(stale.result, /decision revision does not match/);
    assert.deepEqual(stale.calls, []);
    const forged = execute({ ...args, analysis }, {}, {});
    await assert.rejects(forged.result, /completed .* awaiting-analyst/);
    assert.deepEqual(forged.calls, []);

    const review = execute(args, {}, history);
    const result = await review.result;
    assert.equal(result.state, "awaiting-release-decision");
    assert.match(result.handoverRevision, /^[a-f0-9]{64}$/);
    assert.deepEqual(review.calls.map(({ label, agent }) => [label, agent]), [["handover", "test-reviewer"]]);
    assert.match(review.calls[0].prompt, /Analyst approves the status change scenario/);

    const blocked = await execute(args, { handover: { markdown: "Decision scope mismatch", blockers: [blocker] } }, history).result;
    assert.equal(blocked.state, "blocked");
    assert.deepEqual(blocked.review.blockers, [blocker]);
});

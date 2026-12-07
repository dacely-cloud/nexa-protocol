// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/**
 * Maestro: the orchestrating model a user selects beside Athena.
 *
 * @remarks
 * Maestro picks the model and reasoning effort for every step of a task, can change model in the
 * middle of a task, starts sub-agents that each run as a full Maestro on the environment their
 * goal needs, and commits only work that passed its checks. It prefers the user's own plans and
 * keys over Nerva-provided access and never stops a task because one model failed or refused.
 * Every amount of money on this wire is a decimal string of USD micros (1 USD = 1000000), except
 * the exact charges of {@link MaestroPayerCost}, which are USD microcents (1 USD = 100000000) as the
 * wallet records them.
 */
/** What Maestro aims for when it picks models, roles and attempts. */
export const MaestroGoal = {
    /** Every role plays and each step goes to the model most likely to get it right. */
    BestResult: 'best-result',
    /** A builder and a reviewer, each the best value for its step. */
    Balanced: 'balanced',
    /** Starts on the base model and moves up only when a check fails. */
    LowestCost: 'lowest-cost',
};
/**
 * How Maestro runs a task.
 *
 * @remarks
 * Both strategies keep the user's plans first, fail over when a model fails or refuses, start
 * sub-agents when the work asks for them, and keep going until the work passes or no frontier model
 * is left. They differ in how many models share one task.
 */
export const MaestroStrategy = {
    /**
     * One strong model does the whole task; a model of another family judges the result with the
     * checks Maestro ran, and other families repair a result it rejects.
     */
    Focused: 'focused',
    /**
     * Several models share the task: a plan beside the build, checks written by another family,
     * parallel builders, reviews, and escalation to stronger models until the checks pass.
     */
    Orchestrated: 'orchestrated',
};
/** Where the access to a model comes from, in the order Maestro prefers them. */
export const MaestroConnectionKind = {
    /** The user's own plan, such as Claude Code or Codex signed in on the user's VM. */
    Plan: 'plan',
    /** The user's own provider API key. */
    Key: 'key',
    /** Access Nerva provides when the user has added none. */
    Nerva: 'nerva',
};
/** The roles of the orchestra. */
export const MaestroRole = {
    Plan: 'plan',
    Build: 'build',
    Review: 'review',
    Fix: 'fix',
    /** Supporting work done by the base model: exploration, test writing, log reading. */
    Support: 'support',
    /** A direct conversational answer. */
    Answer: 'answer',
};
/** The closed set of failure classes every provider error maps to. */
export const MaestroFailureClass = {
    /** Network error, server error or deadline. */
    Transport: 'transport',
    /** Rate limit or exhausted quota. */
    RateLimit: 'rate-limit',
    /** The request did not fit the model's context window. */
    ContextOverflow: 'context-overflow',
    /** Invalid tool calls or unparseable output. */
    MalformedOutput: 'malformed-output',
    /** No progress within the step budget. */
    Stall: 'stall',
    /** The attempt's checks failed. */
    CheckFailed: 'check-failed',
    /** Running cost reached a limit the user set. */
    BudgetExceeded: 'budget-exceeded',
    /** The provider declined the request. */
    Refusal: 'refusal',
    /** The usage-policy check after a refusal did not allow a reroute. */
    RerouteDeclined: 'reroute-declined',
};
/** Why Maestro chose or changed a model. */
export const MaestroRouteCause = {
    /** The first model of a run or sub-agent. */
    Start: 'start',
    /** The next step needs something different. */
    Step: 'step',
    /** A subtask was handed to another model with a written handover. */
    Handover: 'handover',
    /** The previous model failed; see the failure class. */
    Failure: 'failure',
    /** The previous model declined and the request passed the usage-policy check. */
    Refusal: 'refusal',
    /** A check failed and a stronger model starts fresh. */
    Escalation: 'escalation',
    /** The user's own connection failed and Nerva-provided access continues. */
    ConnectionFailed: 'connection-failed',
};
/** How the attempts of a task or subtask are arranged. */
export const MaestroPattern = {
    Single: 'single',
    Cascade: 'cascade',
    Critique: 'critique',
    BestOfN: 'best-of-n',
    FanOut: 'fan-out',
    Race: 'race',
    Roles: 'roles',
};
/** Model capability tier, used by the optional model ceiling. */
export const MaestroTier = {
    /** Nerva's own base model. */
    Base: 'base',
    Light: 'light',
    Mid: 'mid',
    Frontier: 'frontier',
};
/** What Maestro does when a provider declines a request. */
export const MaestroRefusalHandling = {
    /** Check the request once against Nerva's usage policy, then move to the best other model. */
    Reroute: 'reroute',
    /** Return the refusal without moving. */
    Off: 'off',
    /** Ask the user before moving. */
    Ask: 'ask',
};
/** Default for accounts without a Mutation Testing override. The registry resolves its carriers. */
export const MAESTRO_MUTATION_MODEL_DEFAULT = Object.freeze({
    provider: 'deepseek',
    model: 'deepseek-v4.1-flash',
});
/** What a community report says about a model for one kind of work. */
export const MaestroReportStance = {
    /** The best or top model for the work. */
    Best: 'best',
    /** Does the work well, above most others. */
    Strong: 'strong',
    /** Does the work poorly, below most others. */
    Weak: 'weak',
};
/** Who published a community report, judged from the page's address alone. */
export const MaestroReportPublisher = {
    /** A leaderboard, an evaluation, a paper or a benchmark repository that measures models. */
    Independent: 'independent',
    /** A news site, a review or a blog that is neither a vendor nor a forum. */
    Aggregator: 'aggregator',
    /** A forum or discussion where practitioners report their own experience. */
    Practitioner: 'practitioner',
    /** A model vendor's own site. */
    Vendor: 'vendor',
};
/** Lifecycle of a Maestro run or sub-agent. */
export const MaestroAgentState = {
    Queued: 'queued',
    Running: 'running',
    Checking: 'checking',
    Fixing: 'fixing',
    Done: 'done',
    Failed: 'failed',
    Stopped: 'stopped',
};
/** Kinds of environment Maestro can place work on. */
export const MaestroEnvironmentKind = {
    /** The account's managed Nerva VM. */
    Managed: 'managed',
    /** A computer linked through the Nerva Connector. */
    Connector: 'connector',
    /** An environment an API client attached to its own connection. */
    Attached: 'attached',
};
/** Operating systems an environment can run. */
export const MaestroPlatform = {
    Linux: 'linux',
    Windows: 'windows',
    Macos: 'macos',
    Other: 'other',
};
/**
 * Lifecycle of one subtask in a plan's task tree.
 *
 * @remarks
 * A subtask that was split into finer subtasks reports the state of its refinement as a whole.
 */
export const MaestroSubtaskState = {
    /** Not started yet; it may still be split before it runs. */
    Pending: 'pending',
    /** Being worked on, checked or fixed. */
    Running: 'running',
    /** Finished and its checks passed. */
    Passed: 'passed',
    /** Finished without passing its checks and no further attempt is planned. */
    Failed: 'failed',
    /** Will not run: the plan dropped it, another result made it unnecessary, or the run stopped first. */
    Skipped: 'skipped',
};
/** A linked step a sub-agent performs beside a task's build, for clients that show it apart. */
export const MaestroStage = {
    /** Plans the work, or maps the workspace, while the build starts. */
    Plan: 'plan',
    /** Writes the acceptance checks and screens them on the untouched start. */
    Checks: 'checks',
};
/** Lifecycle of one check. */
export const MaestroCheckState = {
    /**
     * Written and kept, not run yet: it runs once the work is ready to check. A pending update
     * names the check before any run, so a client can list it; a later update with the same check
     * id takes its place.
     */
    Pending: 'pending',
    Running: 'running',
    Passed: 'passed',
    Failed: 'failed',
    Skipped: 'skipped',
};
/** Where a check came from. */
export const MaestroCheckSource = {
    /** Found in the repository: its build, type check and test commands. */
    Repository: 'repository',
    /** Named by the task contract or the host's verification commands. */
    Contract: 'contract',
    /** The explicitly requested command was itself the task. */
    Observation: 'observation',
    /** Written by the base model from the brief alone, never from an attempt. */
    Generated: 'generated',
    /** The command the builder reported as the test of its work, run by Maestro itself. */
    Builder: 'builder',
    /** Written by a model of another family than the builder before any attempt. */
    Acceptance: 'acceptance',
    /** Written by the strict reviewer to show a defect it found; it saw the attempt. */
    Review: 'review',
};
/** What running a check on the untouched starting state showed about it. */
export const MaestroCheckSignal = {
    /** It failed before any attempt, so passing it shows the work was done. */
    Informative: 'informative',
    /** It already passed before any attempt: it only guards against breaking what worked. */
    Guard: 'guard',
    /** Its declared suite was absent before the author, so a pass is supporting evidence. */
    Dependent: 'dependent',
    /** It was not run on the starting state, or the environment could not run it there. */
    Unscreened: 'unscreened',
};
/** Whether a check's result counts toward Maestro's verdict. */
export const MaestroCheckStanding = {
    /** Its result counts. */
    Counts: 'counts',
    /** It runs and is shown, but its result does not decide the verdict. */
    Advisory: 'advisory',
    /** Its requirement is disputed and no settled replacement confirmed it. */
    Disputed: 'disputed',
    /** It failed on every attempt and was set aside as wrong after re-examination. */
    SetAside: 'set-aside',
    /** It was dropped before the work: broken, too long to read, or testing the method. */
    Dropped: 'dropped',
};
/** What happened on a run's channel, where its agents coordinate while they work at the same time. */
export const MaestroChannelAction = {
    /** An agent posted an update to the agents around it or wrote to one agent. */
    Message: 'message',
    /** An agent published a named result that other agents can wait for. */
    Publish: 'publish',
    /** An agent began waiting for a named result from another agent. */
    Wait: 'wait',
    /** A wait ended. */
    Unblock: 'unblock',
    /** Waits formed a cycle that none of the waiting agents can break; their common parent resolves it. */
    Deadlock: 'deadlock',
};
/** Who a channel message is for, seen from the agent that sent it. */
export const MaestroChannelAudience = {
    /** The agents with the same parent as the sender. */
    Siblings: 'siblings',
    /** The sender's parent. */
    Parent: 'parent',
    /** The sender's own sub-agents. */
    Children: 'children',
    /** Every agent of the run. */
    All: 'all',
    /** One agent, the one working the node {@link MaestroChannelMessage.toNodeId} names. */
    Node: 'node',
};
/** How a wait ended. */
export const MaestroWaitResolution = {
    /** The result was published, by the agent waited on or by another one. */
    Met: 'met',
    /** The agents' common parent decided the result itself and published it. */
    Decided: 'decided',
    /** The parent told the waiting agent to do that part of the work itself. */
    Redirected: 'redirected',
    /** The agent waited on finished without publishing the result. */
    Ended: 'ended',
    /** The waiting agent stopped waiting: it was stopped, or the run ended first. */
    Cancelled: 'cancelled',
};

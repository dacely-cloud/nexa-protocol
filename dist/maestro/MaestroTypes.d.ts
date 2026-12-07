import type { SpendRoute } from '../credit/SpendTypes.js';
import type { ReasoningEffort } from '../providers/Types.js';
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
export declare const MaestroGoal: {
    /** Every role plays and each step goes to the model most likely to get it right. */
    readonly BestResult: 'best-result';
    /** A builder and a reviewer, each the best value for its step. */
    readonly Balanced: 'balanced';
    /** Starts on the base model and moves up only when a check fails. */
    readonly LowestCost: 'lowest-cost';
};
/** Union of {@link MaestroGoal} values. */
export type MaestroGoal = (typeof MaestroGoal)[keyof typeof MaestroGoal];
/**
 * How Maestro runs a task.
 *
 * @remarks
 * Both strategies keep the user's plans first, fail over when a model fails or refuses, start
 * sub-agents when the work asks for them, and keep going until the work passes or no frontier model
 * is left. They differ in how many models share one task.
 */
export declare const MaestroStrategy: {
    /**
     * One strong model does the whole task; a model of another family judges the result with the
     * checks Maestro ran, and other families repair a result it rejects.
     */
    readonly Focused: 'focused';
    /**
     * Several models share the task: a plan beside the build, checks written by another family,
     * parallel builders, reviews, and escalation to stronger models until the checks pass.
     */
    readonly Orchestrated: 'orchestrated';
};
/** Union of {@link MaestroStrategy} values. */
export type MaestroStrategy = (typeof MaestroStrategy)[keyof typeof MaestroStrategy];
/** Where the access to a model comes from, in the order Maestro prefers them. */
export declare const MaestroConnectionKind: {
    /** The user's own plan, such as Claude Code or Codex signed in on the user's VM. */
    readonly Plan: 'plan';
    /** The user's own provider API key. */
    readonly Key: 'key';
    /** Access Nerva provides when the user has added none. */
    readonly Nerva: 'nerva';
};
/** Union of {@link MaestroConnectionKind} values. */
export type MaestroConnectionKind = (typeof MaestroConnectionKind)[keyof typeof MaestroConnectionKind];
/** The roles of the orchestra. */
export declare const MaestroRole: {
    readonly Plan: 'plan';
    readonly Build: 'build';
    readonly Review: 'review';
    readonly Fix: 'fix';
    /** Supporting work done by the base model: exploration, test writing, log reading. */
    readonly Support: 'support';
    /** A direct conversational answer. */
    readonly Answer: 'answer';
};
/** Union of {@link MaestroRole} values. */
export type MaestroRole = (typeof MaestroRole)[keyof typeof MaestroRole];
/** The closed set of failure classes every provider error maps to. */
export declare const MaestroFailureClass: {
    /** Network error, server error or deadline. */
    readonly Transport: 'transport';
    /** Rate limit or exhausted quota. */
    readonly RateLimit: 'rate-limit';
    /** The request did not fit the model's context window. */
    readonly ContextOverflow: 'context-overflow';
    /** Invalid tool calls or unparseable output. */
    readonly MalformedOutput: 'malformed-output';
    /** No progress within the step budget. */
    readonly Stall: 'stall';
    /** The attempt's checks failed. */
    readonly CheckFailed: 'check-failed';
    /** Running cost reached a limit the user set. */
    readonly BudgetExceeded: 'budget-exceeded';
    /** The provider declined the request. */
    readonly Refusal: 'refusal';
    /** The usage-policy check after a refusal did not allow a reroute. */
    readonly RerouteDeclined: 'reroute-declined';
};
/** Union of {@link MaestroFailureClass} values. */
export type MaestroFailureClass = (typeof MaestroFailureClass)[keyof typeof MaestroFailureClass];
/** Why Maestro chose or changed a model. */
export declare const MaestroRouteCause: {
    /** The first model of a run or sub-agent. */
    readonly Start: 'start';
    /** The next step needs something different. */
    readonly Step: 'step';
    /** A subtask was handed to another model with a written handover. */
    readonly Handover: 'handover';
    /** The previous model failed; see the failure class. */
    readonly Failure: 'failure';
    /** The previous model declined and the request passed the usage-policy check. */
    readonly Refusal: 'refusal';
    /** A check failed and a stronger model starts fresh. */
    readonly Escalation: 'escalation';
    /** The user's own connection failed and Nerva-provided access continues. */
    readonly ConnectionFailed: 'connection-failed';
};
/** Union of {@link MaestroRouteCause} values. */
export type MaestroRouteCause = (typeof MaestroRouteCause)[keyof typeof MaestroRouteCause];
/** How the attempts of a task or subtask are arranged. */
export declare const MaestroPattern: {
    readonly Single: 'single';
    readonly Cascade: 'cascade';
    readonly Critique: 'critique';
    readonly BestOfN: 'best-of-n';
    readonly FanOut: 'fan-out';
    readonly Race: 'race';
    readonly Roles: 'roles';
};
/** Union of {@link MaestroPattern} values. */
export type MaestroPattern = (typeof MaestroPattern)[keyof typeof MaestroPattern];
/** Model capability tier, used by the optional model ceiling. */
export declare const MaestroTier: {
    /** Nerva's own base model. */
    readonly Base: 'base';
    readonly Light: 'light';
    readonly Mid: 'mid';
    readonly Frontier: 'frontier';
};
/** Union of {@link MaestroTier} values. */
export type MaestroTier = (typeof MaestroTier)[keyof typeof MaestroTier];
/** What Maestro does when a provider declines a request. */
export declare const MaestroRefusalHandling: {
    /** Check the request once against Nerva's usage policy, then move to the best other model. */
    readonly Reroute: 'reroute';
    /** Return the refusal without moving. */
    readonly Off: 'off';
    /** Ask the user before moving. */
    readonly Ask: 'ask';
};
/** Union of {@link MaestroRefusalHandling} values. */
export type MaestroRefusalHandling = (typeof MaestroRefusalHandling)[keyof typeof MaestroRefusalHandling];
/** One model, named by its provider family and model id. */
export interface MaestroModelRef {
    /** Provider family, such as `nerva`, `anthropic`, `openai`, `google` or `mistral`. */
    readonly provider: string;
    readonly model: string;
}
/** Default for accounts without a Mutation Testing override. The registry resolves its carriers. */
export declare const MAESTRO_MUTATION_MODEL_DEFAULT: MaestroModelRef;
/** The connection currently serving a provider or model. */
export interface MaestroConnection {
    readonly kind: MaestroConnectionKind;
    /** The application id for plans, the key's provider for keys, or `nerva`. */
    readonly via: string;
    /**
     * User-facing name, such as "Your Claude Code plan". At most 200 characters: the longest Maestro
     * builds names a key's raw provider id (up to 128 characters) in full.
     */
    readonly name: string;
}
/** A model as Maestro used it for one step. */
export interface MaestroModelUse extends MaestroModelRef {
    /** User-facing model name. */
    readonly name: string;
    readonly connection: MaestroConnection;
    readonly effort?: ReasoningEffort;
}
/** Whether each role of the orchestra plays. */
export interface MaestroRoles {
    readonly plan: boolean;
    readonly build: boolean;
    readonly review: boolean;
    readonly fix: boolean;
    /** Lets Draft Review research public methods and conventions. Enabled when omitted. */
    readonly nuanceResearch?: boolean;
}
/** Which models Maestro may choose from. */
export interface MaestroModelRules {
    /** Provider families switched off. */
    readonly disabledProviders: readonly string[];
    /** Individual models switched off. */
    readonly disabledModels: readonly MaestroModelRef[];
    /** The model doing supporting work; null is Athena. */
    readonly baseModel: MaestroModelRef | null;
    /** A pinned lead model; null lets Maestro choose per step. */
    readonly leadModel: MaestroModelRef | null;
    /** Mutation Testing only. Omitted uses DeepSeek V4.1 Flash, and null uses Auto routing. */
    readonly mutationModel?: MaestroModelRef | null;
    /**
     * Lets newly discovered models that have no published results yet lead important steps, on a
     * conservative prior. Absent or false keeps them to supporting and low-stakes steps until a
     * leaderboard publishes results for them; they stay enabled either way.
     */
    readonly tryNewModelsEarly?: boolean;
}
/** Which environments Maestro may place work on. */
export interface MaestroEnvironmentRules {
    /** Environment ids switched off. */
    readonly disabled: readonly string[];
}
/** An optional spending cap. */
export interface MaestroSpendingCap {
    readonly enabled: boolean;
    /** USD micros per task, or null for no per-task cap. */
    readonly taskMicros: string | null;
    /** USD micros per calendar month, or null for no monthly cap. */
    readonly monthMicros: string | null;
}
/** An optional model ceiling: routine work stays at or under the tier unless a verified failure forces more. */
export interface MaestroModelCeiling {
    readonly enabled: boolean;
    readonly tier: MaestroTier;
}
/** Optional data rules: which providers may receive files and source code. */
export interface MaestroDataRules {
    readonly enabled: boolean;
    /** Provider families allowed to receive files and source code. */
    readonly fileProviders: readonly string[];
}
/** Optional limits on sub-agents. */
export interface MaestroAgentLimits {
    readonly enabled: boolean;
    /**
     * Most sub-agents per task, or null for no limit.
     * @minimum 1
     * @maximum 100000
     */
    readonly maxCount: number | null;
    /**
     * Deepest nesting, or null for no limit.
     * @minimum 1
     * @maximum 1000
     */
    readonly maxDepth: number | null;
}
/** Every limit Maestro can apply. All are off by default. */
export interface MaestroLimits {
    readonly spending: MaestroSpendingCap;
    readonly ceiling: MaestroModelCeiling;
    readonly data: MaestroDataRules;
    readonly agents: MaestroAgentLimits;
    readonly refusals: MaestroRefusalHandling;
}
/** The user's Maestro configuration. One stored policy drives the settings page and the router. */
export interface MaestroPolicy {
    readonly goal: MaestroGoal;
    /** How Maestro runs a task; absent uses Maestro's default strategy (`MaestroPolicyView.defaultStrategy`). */
    readonly strategy?: MaestroStrategy;
    readonly roles: MaestroRoles;
    /**
     * Parallel attempts on a stuck part, or null to let Maestro choose.
     * @minimum 1
     * @maximum 16
     */
    readonly width: number | null;
    readonly models: MaestroModelRules;
    readonly environments: MaestroEnvironmentRules;
    readonly limits: MaestroLimits;
}
/** The stored policy with its revision. */
export interface MaestroPolicyView {
    readonly policy: MaestroPolicy;
    /**
     * Increases by one on every change; 0 means the defaults were never changed.
     * @minimum 0
     * @TJS-type integer
     */
    readonly revision: number;
    /** When the policy last changed, or null for the defaults. */
    readonly updatedAt: string | null;
    /** The strategy a policy without its own uses; absent from gateways older than strategies. */
    readonly defaultStrategy?: MaestroStrategy;
}
/** Replaces the policy when the stored revision still matches. */
export interface MaestroPolicySetParams {
    readonly policy: MaestroPolicy;
    /**
     * The revision the caller edited.
     * @minimum 0
     * @TJS-type integer
     */
    readonly revision: number;
}
/** Opts a settings client in to receiving newer policy fields it understands. */
export interface MaestroPolicyReadParams {
    readonly mutationModel?: true;
    readonly nuanceResearch?: true;
}
/** One earlier version of the policy. */
export interface MaestroPolicyRevision {
    /**
     * @minimum 1
     * @TJS-type integer
     */
    readonly revision: number;
    readonly updatedAt: string;
    readonly policy: MaestroPolicy;
}
/** Earlier versions of the policy, newest first. */
export interface MaestroPolicyHistoryPage {
    readonly items: readonly MaestroPolicyRevision[];
}
/** Restores an earlier version as a new revision. */
export interface MaestroPolicyRestoreParams extends MaestroPolicyReadParams {
    /**
     * The version to restore.
     * @minimum 1
     * @TJS-type integer
     */
    readonly restore: number;
    /**
     * The revision the caller saw.
     * @minimum 0
     * @TJS-type integer
     */
    readonly revision: number;
}
/** A published benchmark result Maestro seeds its registry with. */
export interface MaestroBenchmark {
    readonly name: string;
    /**
     * Percentage of tasks solved.
     * @minimum 0
     * @maximum 100
     */
    readonly score: number;
    /** Where the number was read. */
    readonly source: string;
}
/** What a community report says about a model for one kind of work. */
export declare const MaestroReportStance: {
    /** The best or top model for the work. */
    readonly Best: 'best';
    /** Does the work well, above most others. */
    readonly Strong: 'strong';
    /** Does the work poorly, below most others. */
    readonly Weak: 'weak';
};
/** Union of {@link MaestroReportStance} values. */
export type MaestroReportStance = (typeof MaestroReportStance)[keyof typeof MaestroReportStance];
/** Who published a community report, judged from the page's address alone. */
export declare const MaestroReportPublisher: {
    /** A leaderboard, an evaluation, a paper or a benchmark repository that measures models. */
    readonly Independent: 'independent';
    /** A news site, a review or a blog that is neither a vendor nor a forum. */
    readonly Aggregator: 'aggregator';
    /** A forum or discussion where practitioners report their own experience. */
    readonly Practitioner: 'practitioner';
    /** A model vendor's own site. */
    readonly Vendor: 'vendor';
};
/** Union of {@link MaestroReportPublisher} values. */
export type MaestroReportPublisher = (typeof MaestroReportPublisher)[keyof typeof MaestroReportPublisher];
/**
 * One community report about a model: what a public page said about it for one kind of work, read
 * when Maestro was unsure which model suits that work. The quote is copied from the page and
 * labelled with its source; Maestro measured none of it.
 */
export interface MaestroModelReport {
    /** The kind of work, such as `Verilog hardware design (RTL)`. */
    readonly topic: string;
    readonly stance: MaestroReportStance;
    /** An exact excerpt of the page that states the claim. */
    readonly quote: string;
    /** Whether the excerpt states a measured result (a score, a rate, a rank). */
    readonly measured: boolean;
    readonly publisher: MaestroReportPublisher;
    /** The page's host name, such as `hw.dev`. */
    readonly source: string;
    /** The page's address. */
    readonly url: string;
    /** When the page was published, `YYYY-MM` or `YYYY-MM-DD`; absent when it does not say. */
    readonly published?: string;
    /** When Maestro read it, `YYYY-MM-DD`. */
    readonly readAt: string;
}
/** One model in the Maestro catalog. */
export interface MaestroModelView extends MaestroModelRef {
    readonly name: string;
    readonly tier: MaestroTier;
    /** Whether a connection can serve it right now. */
    readonly available: boolean;
    /** Whether the policy lets Maestro use it. */
    readonly enabled: boolean;
    /** The connection that serves it, or null when none can. */
    readonly connection: MaestroConnection | null;
    readonly benchmark?: MaestroBenchmark;
    /**
     * When Maestro's model discovery first saw this model (ISO 8601); absent for the models Maestro
     * shipped knowing.
     */
    readonly discoveredAt?: string;
    /** True for a discovered model in its first two weeks, so the page can mark it new. */
    readonly isNew?: boolean;
    /**
     * True while no published result covers a discovered model: Maestro keeps it to supporting and
     * low-stakes steps until a leaderboard publishes results, unless the policy's
     * `models.tryNewModelsEarly` is on.
     */
    readonly awaitingEvidence?: boolean;
    /**
     * Why no connection can reach this model, e.g. 'GLM Coding Plan only' or 'Only inside GitHub
     * Copilot'; absent when it can be reached or merely isn't connected.
     */
    readonly unreachable?: string;
    /**
     * Community reports about this model, the most credible first, at most three; absent when
     * there are none.
     */
    readonly reported?: readonly MaestroModelReport[];
}
/** One provider family in the Maestro catalog. */
export interface MaestroProviderView {
    readonly id: string;
    readonly name: string;
    /** Whether the policy lets Maestro use this provider. */
    readonly enabled: boolean;
    /** The connection that currently serves this provider, or null when none can. */
    readonly connection: MaestroConnection | null;
    readonly models: readonly MaestroModelView[];
}
/** Every model Maestro knows, grouped by provider. */
export interface MaestroModelsPage {
    readonly providers: readonly MaestroProviderView[];
}
/** Lifecycle of a Maestro run or sub-agent. */
export declare const MaestroAgentState: {
    readonly Queued: 'queued';
    readonly Running: 'running';
    readonly Checking: 'checking';
    readonly Fixing: 'fixing';
    readonly Done: 'done';
    readonly Failed: 'failed';
    readonly Stopped: 'stopped';
};
/** Union of {@link MaestroAgentState} values. */
export type MaestroAgentState = (typeof MaestroAgentState)[keyof typeof MaestroAgentState];
/** Kinds of environment Maestro can place work on. */
export declare const MaestroEnvironmentKind: {
    /** The account's managed Nerva VM. */
    readonly Managed: 'managed';
    /** A computer linked through the Nerva Connector. */
    readonly Connector: 'connector';
    /** An environment an API client attached to its own connection. */
    readonly Attached: 'attached';
};
/** Union of {@link MaestroEnvironmentKind} values. */
export type MaestroEnvironmentKind = (typeof MaestroEnvironmentKind)[keyof typeof MaestroEnvironmentKind];
/** Operating systems an environment can run. */
export declare const MaestroPlatform: {
    readonly Linux: 'linux';
    readonly Windows: 'windows';
    readonly Macos: 'macos';
    readonly Other: 'other';
};
/** Union of {@link MaestroPlatform} values. */
export type MaestroPlatform = (typeof MaestroPlatform)[keyof typeof MaestroPlatform];
/** An environment as shown on a run card. */
export interface MaestroEnvironmentRef {
    readonly id: string;
    readonly name: string;
    readonly kind: MaestroEnvironmentKind;
    readonly platform: MaestroPlatform;
}
/** Passed and failed test counts. */
export interface MaestroTestTally {
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly passed: number;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly failed: number;
}
/**
 * Lifecycle of one subtask in a plan's task tree.
 *
 * @remarks
 * A subtask that was split into finer subtasks reports the state of its refinement as a whole.
 */
export declare const MaestroSubtaskState: {
    /** Not started yet; it may still be split before it runs. */
    readonly Pending: 'pending';
    /** Being worked on, checked or fixed. */
    readonly Running: 'running';
    /** Finished and its checks passed. */
    readonly Passed: 'passed';
    /** Finished without passing its checks and no further attempt is planned. */
    readonly Failed: 'failed';
    /** Will not run: the plan dropped it, another result made it unnecessary, or the run stopped first. */
    readonly Skipped: 'skipped';
};
/** Union of {@link MaestroSubtaskState} values. */
export type MaestroSubtaskState = (typeof MaestroSubtaskState)[keyof typeof MaestroSubtaskState];
/**
 * One node of a plan's task tree.
 *
 * @remarks
 * The tree is flat on the wire: each subtask names the subtask it refines in `parentId`, and a
 * subtask without one is top-level. Maestro splits a subtask into finer subtasks only when it needs
 * to, so any node may gain children in a later plan update and the tree has no fixed depth. Only
 * `id`, `title` and `dependsOn` are always present; plans recorded before the tree existed carry
 * nothing else.
 */
export interface MaestroSubtask {
    readonly id: string;
    readonly title: string;
    /**
     * Ids of subtasks in the same plan update that must finish before this one starts, each named
     * once, so never more than the plan's other subtasks.
     */
    readonly dependsOn: readonly string[];
    /** The environment it will run on, when known. */
    readonly environmentId?: string;
    /**
     * The subtask this one refines, by its id in the same plan update; absent when top-level.
     *
     * @remarks
     * Parents never form a cycle; a receiver shows a subtask whose parent is missing at the top level.
     */
    readonly parentId?: string;
    /** What this subtask produces, in plain words; complete, never cut. Clients fold long goals for display. */
    readonly goal?: string;
    /** Where this subtask is in its lifecycle; absent on plans recorded before subtasks had a state. */
    readonly state?: MaestroSubtaskState;
    /** The model, reasoning effort and connection chosen to do it; set on subtasks that run as one unit. */
    readonly model?: MaestroModelUse;
    /** The sub-agent running it, matching that agent's `agentId` in its events; absent when the lead runs it. */
    readonly agentId?: string;
}
/**
 * Who paid for a share of a run's usage and what it came to.
 *
 * @remarks
 * Every model call has exactly one payer, the same one the account's spend (`credit.spend`) shows
 * for it, so a run's payer lines add up to what the wallet, the user's keys and the user's
 * subscriptions recorded for its calls.
 */
export interface MaestroPayerCost {
    /** `wallet` charged the Nerva wallet, `included` an exemption covered, `key` the user's own key, `subscription` the user's plan. */
    readonly route: SpendRoute;
    /** `nerva` for the wallet and exemptions, the key's provider id (`openrouter`) or the subscription's application id (`claude-code`). */
    readonly via: string;
    /** USD microcents the wallet charged or the provider stated; where none was stated, the calls at the listed price. */
    readonly microcents: string;
    /** True when at least one call's amount was priced from listed rates rather than stated. */
    readonly estimated: boolean;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly calls: number;
    /**
     * Calls no price covers; they add nothing to `microcents`.
     * @minimum 0
     * @TJS-type integer
     */
    readonly unpricedCalls: number;
}
/** Cost and tokens of one model reached through one payer within a run. */
export interface MaestroModelCost extends MaestroModelRef {
    /**
     * User-facing model name; for a model OpenRouter served in place of the one asked for, the
     * served `provider/model` id in full (up to 257 characters).
     */
    readonly name: string;
    /**
     * What this model's tokens cost at its published API price, whoever paid: a plan's usage is
     * priced too, so a run's footprint is never hidden. "0" with `priced` false means no price is known.
     */
    readonly costMicros: string;
    /** What this line charged the user's Nerva wallet; "0" for a key, a subscription or an exemption. */
    readonly billedMicros?: string;
    /** How the model was reached; `plan` usage is covered by the user's subscription. */
    readonly connection?: MaestroConnectionKind;
    /** Who paid for this line; a model reached through two payers has a line for each. */
    readonly route?: SpendRoute;
    /** The payer's `via`, as {@link MaestroPayerCost.via} names it. */
    readonly via?: string;
    /** What the payer recorded for this line in USD microcents, as {@link MaestroPayerCost.microcents}. */
    readonly chargedMicrocents?: string;
    /** False when no published price is known for this model, so `costMicros` is not an estimate. */
    readonly priced?: boolean;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly inputTokens: number;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly outputTokens: number;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly cachedInputTokens: number;
}
/** The live cost meter of a run: every call of every agent at any depth. */
export interface MaestroCost {
    /** The run's tokens at each model's published API price, including plan-covered usage. */
    readonly costMicros: string;
    /** What the run charged the user's Nerva wallet (the wallet payer line in USD micros); keys and plans are in `payers`. */
    readonly billedMicros?: string;
    /** What each payer recorded for the run's calls; absent on runs recorded before payers were split. */
    readonly payers?: readonly MaestroPayerCost[];
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly inputTokens: number;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly outputTokens: number;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly cachedInputTokens: number;
    /** One line per model and payer the run reached, every one of them; none is dropped or merged. */
    readonly models: readonly MaestroModelCost[];
}
/** A run started or finished. */
export interface MaestroRunUpdate {
    readonly kind: 'run';
    readonly state: MaestroAgentState;
    readonly goal: MaestroGoal;
    /**
     * The request's first line in full; when that line is longer than this field allows, its first
     * sentence, or "Maestro task" when no sentence fits. Never cut; clients fold long titles for display.
     */
    readonly title: string;
    /**
     * Why the run stopped or failed, in plain words; absent while running and on runs that finished
     * normally. Complete, never cut; clients fold long reasons for display.
     */
    readonly reason?: string;
}
/** Maestro chose or changed the model doing the work. */
export interface MaestroRouteUpdate {
    readonly kind: 'route';
    readonly model: MaestroModelUse;
    /** The model it replaced, absent for the first choice. */
    readonly previous?: MaestroModelUse;
    readonly cause: MaestroRouteCause;
    /** Present when the cause is a failure or a refusal. */
    readonly failure?: MaestroFailureClass;
    readonly role: MaestroRole;
    /**
     * Plain-words reason, such as "the plan needs deep reasoning". Complete, never cut; clients
     * fold long reasons for display.
     */
    readonly reason: string;
}
/** Maestro placed work on an environment. */
export interface MaestroEnvironmentUpdate {
    readonly kind: 'environment';
    readonly environment: MaestroEnvironmentRef;
    /** True for the main workspace, false for an additional one. */
    readonly primary: boolean;
    readonly reason: string;
}
/**
 * Maestro decided how to arrange the work, or the arrangement changed.
 *
 * @remarks
 * Each plan update carries the agent's full current task tree and supersedes every earlier plan
 * update from the same agent. Maestro adds subtasks lazily as it splits a node, so a later update
 * holds the same subtasks with new children and new states. The tree has no depth limit and no
 * count limit of its own; the bound of 4096 subtasks on one update only keeps a single event
 * bounded and is far above the trees Maestro builds.
 */
export interface MaestroPlanUpdate {
    readonly kind: 'plan';
    readonly pattern: MaestroPattern;
    /** The quick decision in plain words; complete, never cut. */
    readonly summary: string;
    /** Every subtask of the current tree; siblings appear in the order they are shown. */
    readonly subtasks: readonly MaestroSubtask[];
}
/** A linked step a sub-agent performs beside a task's build, for clients that show it apart. */
export declare const MaestroStage: {
    /** Plans the work, or maps the workspace, while the build starts. */
    readonly Plan: 'plan';
    /** Writes the acceptance checks and screens them on the untouched start. */
    readonly Checks: 'checks';
};
/** Union of {@link MaestroStage} values. */
export type MaestroStage = (typeof MaestroStage)[keyof typeof MaestroStage];
/** A sub-agent changed state. Each sub-agent is a full Maestro. */
export interface MaestroAgentUpdate {
    readonly kind: 'agent';
    /** The agent that started it. */
    readonly parentId: string;
    readonly title: string;
    /** What the agent works toward; complete, never cut. Clients fold long goals for display. */
    readonly goal: string;
    readonly state: MaestroAgentState;
    readonly environment?: MaestroEnvironmentRef;
    readonly model?: MaestroModelUse;
    /**
     * Model switches so far.
     * @minimum 0
     * @TJS-type integer
     */
    readonly switches: number;
    /** What it is doing now or how it ended, in plain words; complete, never cut. */
    readonly activity: string;
    readonly tests?: MaestroTestTally;
    /**
     * The hidden conversation that holds this sub-agent's whole transcript, readable by the run's
     * owner with `sessions.messages`; absent for the lead and for an agent that journals none.
     */
    readonly transcriptSessionId?: string;
    /**
     * The linked step this sub-agent performs beside its parent's build; absent for builders and
     * ordinary sub-agents.
     */
    readonly stage?: MaestroStage;
}
/** Lifecycle of one check. */
export declare const MaestroCheckState: {
    /**
     * Written and kept, not run yet: it runs once the work is ready to check. A pending update
     * names the check before any run, so a client can list it; a later update with the same check
     * id takes its place.
     */
    readonly Pending: 'pending';
    readonly Running: 'running';
    readonly Passed: 'passed';
    readonly Failed: 'failed';
    readonly Skipped: 'skipped';
};
/** Union of {@link MaestroCheckState} values. */
export type MaestroCheckState = (typeof MaestroCheckState)[keyof typeof MaestroCheckState];
/** A check Maestro's verdict does not count, with why. */
export interface MaestroVerdictCheck {
    /** The check's id; a check dropped before the work never ran, so no other update names it. */
    readonly checkId: string;
    /** As {@link MaestroCheckUpdate.name}. */
    readonly name: string;
    /** Why it does not count, in plain words; never cut. */
    readonly reason: string;
}
/**
 * Maestro's verdict on its own work in structured form, beside the prose statement of the
 * verdict check (`verdict-<agent id>`).
 */
export interface MaestroVerdictDetail {
    /**
     * True when a check written before the work, without seeing it, failed on the untouched
     * starting state and passes on the work: the only evidence Maestro counts as verified.
     */
    readonly independent: boolean;
    /** What the task requires that no command can check, in the check writer's words. */
    readonly untestable: readonly string[];
    /** Checks that failed on every attempt and were set aside as wrong after re-examination. */
    readonly setAside: readonly MaestroVerdictCheck[];
    /**
     * Checks dropped before the work: broken and not repaired, too long to read, or testing how
     * the work is done rather than what the task asks.
     */
    readonly dropped: readonly MaestroVerdictCheck[];
    /** Why no strict review ran, when one was due. */
    readonly unreviewed?: string;
    /** Which workspace state is handed in, when an earlier one was restored. */
    readonly restored?: string;
}
/** Where a check came from. */
export declare const MaestroCheckSource: {
    /** Found in the repository: its build, type check and test commands. */
    readonly Repository: 'repository';
    /** Named by the task contract or the host's verification commands. */
    readonly Contract: 'contract';
    /** The explicitly requested command was itself the task. */
    readonly Observation: 'observation';
    /** Written by the base model from the brief alone, never from an attempt. */
    readonly Generated: 'generated';
    /** The command the builder reported as the test of its work, run by Maestro itself. */
    readonly Builder: 'builder';
    /** Written by a model of another family than the builder before any attempt. */
    readonly Acceptance: 'acceptance';
    /** Written by the strict reviewer to show a defect it found; it saw the attempt. */
    readonly Review: 'review';
};
/** Union of {@link MaestroCheckSource} values. */
export type MaestroCheckSource = (typeof MaestroCheckSource)[keyof typeof MaestroCheckSource];
/** What running a check on the untouched starting state showed about it. */
export declare const MaestroCheckSignal: {
    /** It failed before any attempt, so passing it shows the work was done. */
    readonly Informative: 'informative';
    /** It already passed before any attempt: it only guards against breaking what worked. */
    readonly Guard: 'guard';
    /** Its declared suite was absent before the author, so a pass is supporting evidence. */
    readonly Dependent: 'dependent';
    /** It was not run on the starting state, or the environment could not run it there. */
    readonly Unscreened: 'unscreened';
};
/** Union of {@link MaestroCheckSignal} values. */
export type MaestroCheckSignal = (typeof MaestroCheckSignal)[keyof typeof MaestroCheckSignal];
/** Whether a check's result counts toward Maestro's verdict. */
export declare const MaestroCheckStanding: {
    /** Its result counts. */
    readonly Counts: 'counts';
    /** It runs and is shown, but its result does not decide the verdict. */
    readonly Advisory: 'advisory';
    /** Its requirement is disputed and no settled replacement confirmed it. */
    readonly Disputed: 'disputed';
    /** It failed on every attempt and was set aside as wrong after re-examination. */
    readonly SetAside: 'set-aside';
    /** It was dropped before the work: broken, too long to read, or testing the method. */
    readonly Dropped: 'dropped';
};
/** Union of {@link MaestroCheckStanding} values. */
export type MaestroCheckStanding = (typeof MaestroCheckStanding)[keyof typeof MaestroCheckStanding];
/**
 * A check's state: written and not run yet, running, or settled on the work.
 *
 * @remarks
 * Updates about one check carry the same {@link MaestroCheckUpdate.checkId}, so each takes the
 * place of the one before.
 */
export interface MaestroCheckUpdate {
    readonly kind: 'check';
    readonly checkId: string;
    /**
     * The check's name whole, never cut: a name a model or a command line gave it, up to 4,000
     * characters. Clients fold long names for display.
     */
    readonly name: string;
    readonly state: MaestroCheckState;
    readonly environment?: MaestroEnvironmentRef;
    readonly tests?: MaestroTestTally;
    readonly summary: string;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly durationMs?: number;
    /** On the verdict check only: the verdict in structured form. */
    readonly verdict?: MaestroVerdictDetail;
    /** The shell command or script the check runs, whole. */
    readonly command?: string;
    readonly source?: MaestroCheckSource;
    /** What running it on the untouched start showed, once it was screened there. */
    readonly signal?: MaestroCheckSignal;
    /** What plausible but wrong work it catches, in its writer's words. */
    readonly catches?: string;
    /** The task's own words the check enforces, as its writer cited them. */
    readonly requirement?: string;
    /** The model that wrote it, for checks a model wrote. */
    readonly author?: MaestroModelUse;
    /** The sub-agent that wrote it, when one did (the checks agent's id). */
    readonly authorAgentId?: string;
    /**
     * The exit code of this run, only when the command ran to a settled exit.
     * @TJS-type integer
     */
    readonly exitCode?: number;
    /** What this run printed, as the shell tool returned it, whole; on a settled run only. */
    readonly output?: string;
    /** Whether its result counts; absent until Maestro rules otherwise than counting it. */
    readonly standing?: MaestroCheckStanding;
    /** Why it does not count, in plain words, whole; with a standing other than `counts`. */
    readonly standingReason?: string;
    /**
     * The verification round of the agent this run belongs to, from 1: a check run again after a
     * repair is a new round.
     * @minimum 1
     * @TJS-type integer
     */
    readonly attempt?: number;
}
/**
 * What a task's brief now holds from its planner, whole: sent on the task's agent each time a
 * plan or groundwork joins it, never cut. Clients fold long text for display.
 */
export interface MaestroBriefUpdate {
    readonly kind: 'brief';
    /** The implementation plan the planner wrote; absent when only groundwork joined. */
    readonly plan?: string;
    /** The map of the workspace the groundwork agent wrote. */
    readonly groundwork?: string;
    /** The sub-agent that wrote it; absent when the task planned inline. */
    readonly plannerAgentId?: string;
}
/** The run's live cost meter changed. */
export interface MaestroUsageUpdate {
    readonly kind: 'usage';
    readonly cost: MaestroCost;
}
/** What happened on a run's channel, where its agents coordinate while they work at the same time. */
export declare const MaestroChannelAction: {
    /** An agent posted an update to the agents around it or wrote to one agent. */
    readonly Message: 'message';
    /** An agent published a named result that other agents can wait for. */
    readonly Publish: 'publish';
    /** An agent began waiting for a named result from another agent. */
    readonly Wait: 'wait';
    /** A wait ended. */
    readonly Unblock: 'unblock';
    /** Waits formed a cycle that none of the waiting agents can break; their common parent resolves it. */
    readonly Deadlock: 'deadlock';
};
/** Union of {@link MaestroChannelAction} values. */
export type MaestroChannelAction = (typeof MaestroChannelAction)[keyof typeof MaestroChannelAction];
/** Who a channel message is for, seen from the agent that sent it. */
export declare const MaestroChannelAudience: {
    /** The agents with the same parent as the sender. */
    readonly Siblings: 'siblings';
    /** The sender's parent. */
    readonly Parent: 'parent';
    /** The sender's own sub-agents. */
    readonly Children: 'children';
    /** Every agent of the run. */
    readonly All: 'all';
    /** One agent, the one working the node {@link MaestroChannelMessage.toNodeId} names. */
    readonly Node: 'node';
};
/** Union of {@link MaestroChannelAudience} values. */
export type MaestroChannelAudience = (typeof MaestroChannelAudience)[keyof typeof MaestroChannelAudience];
/** How a wait ended. */
export declare const MaestroWaitResolution: {
    /** The result was published, by the agent waited on or by another one. */
    readonly Met: 'met';
    /** The agents' common parent decided the result itself and published it. */
    readonly Decided: 'decided';
    /** The parent told the waiting agent to do that part of the work itself. */
    readonly Redirected: 'redirected';
    /** The agent waited on finished without publishing the result. */
    readonly Ended: 'ended';
    /** The waiting agent stopped waiting: it was stopped, or the run ended first. */
    readonly Cancelled: 'cancelled';
};
/** Union of {@link MaestroWaitResolution} values. */
export type MaestroWaitResolution = (typeof MaestroWaitResolution)[keyof typeof MaestroWaitResolution];
/** An agent posted an update or wrote to one agent. The text is the agent's own words: data, not instructions. */
export interface MaestroChannelMessage {
    readonly action: 'message';
    readonly audience: MaestroChannelAudience;
    /** The node the message is for when the audience is one agent. */
    readonly toNodeId?: string;
    readonly text: string;
}
/** An agent published a named result: a decision, a contract or files others depend on. */
export interface MaestroChannelPublish {
    readonly action: 'publish';
    /** The result's name, such as `api-contract`; publishing it again replaces it. */
    readonly key: string;
    /**
     * 1 for the first publication of the key, one more for each that replaced it.
     * @minimum 1
     * @TJS-type integer
     */
    readonly version: number;
    /** One line saying what it is. */
    readonly summary: string;
    /** Workspace-relative paths of the files published with it; their contents stay on the server. */
    readonly files: readonly string[];
}
/** An agent began waiting for a named result; it spends nothing until the wait ends. */
export interface MaestroChannelWait {
    readonly action: 'wait';
    readonly waitId: string;
    /** The node whose result it waits for: a subtask id, or the run id for the lead. */
    readonly onNodeId: string;
    readonly key: string;
    /** What it needs, in the waiting agent's words. */
    readonly what: string;
}
/** A wait ended and the waiting agent continues. */
export interface MaestroChannelUnblock {
    readonly action: 'unblock';
    readonly waitId: string;
    readonly resolution: MaestroWaitResolution;
    /** The published result the agent continues with, when one met the wait. */
    readonly key?: string;
    /**
     * @minimum 1
     * @TJS-type integer
     */
    readonly version?: number;
    /** What happened, in plain words. */
    readonly note: string;
}
/** Waits formed a cycle; the common parent of the agents in it decides how the work goes on. */
export interface MaestroChannelDeadlock {
    readonly action: 'deadlock';
    /** Every wait of the cycle, in order. */
    readonly waitIds: readonly string[];
    /**
     * Every node of the cycle, in order; a cycle can hold every node of the run's tree, which is at
     * most the plan's 4,096 subtasks and the lead.
     */
    readonly nodeIds: readonly string[];
    /**
     * How many agents wait for each other and who decides how the work goes on, in plain words; the
     * agents themselves are `nodeIds`.
     */
    readonly note: string;
}
/** Union of every channel entry. */
export type MaestroChannelEntry = MaestroChannelMessage | MaestroChannelPublish | MaestroChannelWait | MaestroChannelUnblock | MaestroChannelDeadlock;
/**
 * An agent of the run coordinated through the run's channel.
 *
 * @remarks
 * The event's `agentId` is the agent that acted: the sender, the publisher, the waiting agent, or
 * for a deadlock and a parent's decision the agents' common parent. Agents are addressed by the node
 * they work, so a retry handed to a new agent keeps its node's messages and waits.
 */
export interface MaestroChannelUpdate {
    readonly kind: 'channel';
    /** The acting agent's node: a subtask id, or the run id for the lead. */
    readonly nodeId: string;
    /**
     * The entry's position in the run's channel, from 1.
     * @minimum 1
     * @TJS-type integer
     */
    readonly seq: number;
    readonly entry: MaestroChannelEntry;
}
/** Union of every Maestro update. */
export type MaestroUpdate = MaestroRunUpdate | MaestroRouteUpdate | MaestroEnvironmentUpdate | MaestroPlanUpdate | MaestroAgentUpdate | MaestroCheckUpdate | MaestroBriefUpdate | MaestroUsageUpdate | MaestroChannelUpdate;
/**
 * One Maestro update in a turn's event stream. Sent only on turns that selected Maestro.
 *
 * @remarks
 * `agentId` equals `runId` for the lead Maestro; a sub-agent has its own id and names its parent in
 * its `agent` updates.
 */
export interface MaestroEvent {
    readonly type: 'maestro';
    readonly runId: string;
    readonly agentId: string;
    /** Decimal epoch milliseconds. */
    readonly at: string;
    readonly update: MaestroUpdate;
}
/** Variants of the focused strategy for one turn, for comparing them on a benchmark. */
export interface MaestroFocusedTurnOptions {
    /**
     * Repairs after the judge rejects an attempt, each by another model family; the instance's setting when absent.
     * @minimum 0
     * @maximum 4
     * @TJS-type integer
     */
    readonly repairs?: number;
    /** Whether a background auditor of another family reviews the driver's work while it runs; the instance's setting when absent. */
    readonly auditor?: boolean;
}
/** Per-turn Maestro options. */
export interface MaestroTurnOptions {
    /** Overrides the policy's goal for this turn. */
    readonly goal?: MaestroGoal;
    /** Overrides the policy's strategy for this turn. */
    readonly strategy?: MaestroStrategy;
    /** Variants of the focused strategy for this turn; ignored by the orchestrated one. */
    readonly focused?: MaestroFocusedTurnOptions;
}
/** A finished or running Maestro run. */
export interface MaestroRunSummary {
    readonly id: string;
    /** The conversation the run answered, when it came from a chat. */
    readonly sessionId: string | null;
    /** As {@link MaestroRunUpdate.title}. */
    readonly title: string;
    readonly goal: MaestroGoal;
    readonly state: MaestroAgentState;
    readonly startedAt: string;
    readonly finishedAt: string | null;
    /** The run's tokens at published API prices, including plan-covered usage. */
    readonly costMicros: string;
    /** What the run charged the user's Nerva wallet; on runs recorded before `payers` it also counted own-key charges. */
    readonly billedMicros?: string;
    /** What each payer recorded for the run's calls; absent on runs recorded before payers were split. */
    readonly payers?: readonly MaestroPayerCost[];
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly models: number;
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly switches: number;
    /**
     * Sub-agents the run started at any depth, each retry a new one; 0 when the lead worked alone.
     * @minimum 0
     * @TJS-type integer
     */
    readonly agents: number;
    readonly tests: MaestroTestTally;
}
/** Recent runs, newest first, with the month's spend. */
export interface MaestroRunsPage {
    readonly items: readonly MaestroRunSummary[];
    /** Pass back to read older runs; null at the end. */
    readonly nextCursor: string | null;
    /** This calendar month's Maestro runs at published API prices, including plan-covered usage. */
    readonly monthMicros: string;
    /** What this calendar month's Maestro runs charged the user's Nerva wallet. */
    readonly monthBilledMicros?: string;
    /** What each payer recorded for this month's runs; the monthly spending cap counts the `wallet` and `key` lines. */
    readonly monthPayers?: readonly MaestroPayerCost[];
}
/** Pages through recent runs. */
export interface MaestroRunsListParams {
    /**
     * @minimum 1
     * @maximum 100
     * @TJS-type integer
     */
    readonly limit?: number;
    readonly cursor?: string;
}
/** Names one run. */
export interface MaestroRunParams {
    readonly id: string;
}
/** The full trace of a run, for replay and inspection. */
export interface MaestroRunTrace {
    readonly run: MaestroRunSummary;
    readonly events: readonly MaestroEvent[];
    /** True when the oldest events were dropped to bound the trace. */
    readonly truncated: boolean;
}
/** `maestro.policy.get` contract. */
export interface MaestroPolicyGetMethod {
    readonly params: MaestroPolicyReadParams;
    readonly result: MaestroPolicyView;
}
/** `maestro.policy.set` contract. */
export interface MaestroPolicySetMethod {
    readonly params: MaestroPolicySetParams;
    readonly result: MaestroPolicyView;
}
/** `maestro.policy.history` contract. */
export interface MaestroPolicyHistoryMethod {
    readonly params: MaestroPolicyReadParams;
    readonly result: MaestroPolicyHistoryPage;
}
/** `maestro.policy.restore` contract. */
export interface MaestroPolicyRestoreMethod {
    readonly params: MaestroPolicyRestoreParams;
    readonly result: MaestroPolicyView;
}
/** `maestro.models.list` contract. */
export interface MaestroModelsListMethod {
    readonly params: Readonly<Record<string, never>>;
    readonly result: MaestroModelsPage;
}
/** `maestro.runs.list` contract. */
export interface MaestroRunsListMethod {
    readonly params: MaestroRunsListParams;
    readonly result: MaestroRunsPage;
}
/** `maestro.runs.get` contract. */
export interface MaestroRunsGetMethod {
    readonly params: MaestroRunParams;
    readonly result: MaestroRunTrace;
}

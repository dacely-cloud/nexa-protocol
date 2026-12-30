// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Host-observed work, including model calls that do not produce answer text. */
export const TurnActivityPhase = {
    Preparing: 'preparing',
    Understanding: 'understanding',
    Planning: 'planning',
    Recalling: 'recalling',
    Thinking: 'thinking',
    Working: 'working',
    Verifying: 'verifying',
    Compacting: 'compacting',
} as const;

/** A stage is chosen by runtime execution, never inferred from generated prose. */
export type TurnActivityPhase = (typeof TurnActivityPhase)[keyof typeof TurnActivityPhase];

/** Bounded live activity and time spent in this stage; it is not a completion estimate. */
export interface TurnActivityEvent {
    readonly type: 'turn-activity';
    readonly phase: TurnActivityPhase;
    /**
     * The complete stage note, never cut to fit: the longest a producer writes is a quick decision's
     * actions plus its 240-character note (under 750 characters). Clients shorten it for display only.
     *
     * @maxLength 1000
     */
    readonly detail: string;
    /** @minimum 0
     * @maximum 2147483647
     */
    readonly elapsedSeconds: number;
    /** Display name of the model that made a reported decision, when known. */
    readonly decisionModel?: string;
}

/** Existing clients can display the status while newer clients read its structured activity. */
export interface TurnActivityStatusEvent {
    readonly type: 'status';
    readonly status: string;
    /**
     * On `steering-consumed`, the UUID of the correction the agent read, as reported by the host.
     * @format uuid
     */
    readonly steeringInputId?: string;
    readonly detail?: string;
    readonly activity?: TurnActivityEvent;
    /** Alternatives for a clarification, in the same language as the question in detail. */
    readonly clarificationOptions?: readonly string[];
    /** A structured live playtest update on status playing. */
    readonly play?: PlayActivity;
}

/** One input receipt. Older sessions may group repeated identical choices. */
export interface PlayDecision {
    /** What the player saw just before deciding. */
    readonly observation: string;
    /** The selected control label supplied by the planner. */
    readonly action: string;
    /** Legal controls at the decision point. */
    readonly options: readonly string[];
    /** Wall clock seconds from opening Play. */
    readonly at: number;
    /** Omitted for Athena decisions. Other inputs do not affect inference statistics. */
    readonly source?: 'direct' | 'prediction' | 'model';
    /** Time waiting for Athena, or dispatch time for other inputs, in milliseconds. */
    readonly latencyMs: number;
    /** Whether the input reached the running game. */
    readonly outcome: 'applied' | 'stale' | 'help' | 'done' | 'invalid';
    /** Consecutive identical outcomes, including this one. */
    readonly count: number;
}

/** A live playtest snapshot. Terminal updates contain the full input history. */
export interface PlayActivity {
    readonly id: string;
    readonly place: string;
    readonly goal?: string;
    readonly mode: 'manual' | 'reflex' | 'replay' | 'stopped';
    readonly elapsedSeconds: number;
    readonly health?: number;
    readonly action?: string;
    readonly threat?: string;
    readonly target?: string;
    /** Base64 PNG or JPEG of a game view when rendering was enabled. */
    readonly thumbnail?: string;
    /** Capture time in seconds from opening Play, carried with a new thumbnail. */
    readonly frameAt?: number;
    /** Observed counters and goal conditions. Never raw state or text inputs. */
    readonly progress?: readonly PlayProgress[];
    /**
     * Zero-based first input index for a live suffix. Omitted for a full timeline.
     * Merge by index, since state-only events can repeat the latest input.
     * @minimum 0
     * @maximum 4294967295
     */
    readonly decisionOffset?: number;
    readonly decisions: readonly PlayDecision[];
    readonly handoffs: readonly string[];
    readonly findings: readonly string[];
    /** Workspace path to the saved sequence. */
    readonly replay?: string;
    /** Recorded input batches for an explicit save. Omitted for typed text. */
    readonly replayInputs?: string;
    /** Session start in Unix milliseconds. */
    readonly startedAt?: number;
    readonly count: number;
    readonly stale: number;
    readonly p50Ms?: number;
    readonly p99Ms?: number;
    /** When measured, the amount spent on quick decisions in USD. */
    readonly costUsd?: number;
}

/** A scalar from the player's state or a selected objective. */
export interface PlayProgress {
    readonly label: string;
    readonly value: number | boolean;
    readonly goal?: number | boolean;
}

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
    readonly detail?: string;
    readonly activity?: TurnActivityEvent;
    /** Alternatives for a clarification, in the same language as the question in detail. */
    readonly clarificationOptions?: readonly string[];
}

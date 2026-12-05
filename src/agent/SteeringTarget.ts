// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** Addresses input within the authenticated run. An omitted agent identifies its lead. An empty target explicitly guides the lead when leadGuidance is supported. */
export interface SteeringTarget {
    /** Public worker roster ID issued by this run. */
    readonly agentId?: string;
    /** Identifies one outstanding question. Replays and expired questions are rejected. */
    readonly questionId?: string;
}

/** A question card can be answered after reconnect using the same active gateway run. */
export interface ActiveQuestionTarget extends SteeringTarget {
    readonly runId: string;
    readonly questionId: string;
}

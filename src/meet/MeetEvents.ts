// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { MeetAdmitted } from './MeetRequests.js';
import type { MeetLine, MeetMessage, MeetSource, MeetView } from './MeetTypes.js';

/** The meeting changed. It replaces the whole view; compare to see what is new. */
export interface MeetChangedEvent {
    readonly kind: 'meeting';
    readonly meeting: MeetView;
}

/** The host let the waiting caller in. */
export interface MeetAdmittedEvent {
    readonly kind: 'admitted';
    readonly place: MeetAdmitted;
}

/** The host did not let the waiting caller in, or the meeting ended meanwhile. */
export interface MeetRefusedEvent {
    readonly kind: 'refused';
    readonly reason: 'refused' | 'ended';
}

/** The caller is no longer in the meeting. */
export interface MeetLeftEvent {
    readonly kind: 'left';
    readonly reason: 'removed' | 'ended' | 'elsewhere';
}

/** The host stopped something the caller was sending. */
export interface MeetSilencedEvent {
    readonly kind: 'silenced';
    readonly source: MeetSource;
    /** As {@link MeetSilence.at}. */
    readonly at: number;
    readonly blocked: boolean;
}

export interface MeetMessageEvent {
    readonly kind: 'message';
    readonly message: MeetMessage;
}

export interface MeetLineEvent {
    readonly kind: 'line';
    readonly line: MeetLine;
}

/** What Nexa does now changed. It comes often, so it carries only that. */
export interface MeetNexaEvent {
    readonly kind: 'nexa';
    readonly activity: 'idle' | 'listening' | 'thinking' | 'speaking';
    /** To whom Nexa speaks, or whose request it works on. */
    readonly participantId?: string;
}

/** The transcript was deleted. Drop the lines. */
export interface MeetTranscriptDeletedEvent {
    readonly kind: 'transcriptDeleted';
}

export type MeetEvent =
    | MeetChangedEvent
    | MeetAdmittedEvent
    | MeetRefusedEvent
    | MeetLeftEvent
    | MeetSilencedEvent
    | MeetMessageEvent
    | MeetLineEvent
    | MeetNexaEvent
    | MeetTranscriptDeletedEvent;

/** The payload of the gateway event `meet.event`. */
export interface MeetEventData {
    readonly meetingId: string;
    /**
     * Rises on one connection. Ignore an event that is not above {@link MeetAdmitted.sequence}. After a
     * gap, call `meet.resume`.
     */
    readonly sequence: number;
    readonly event: MeetEvent;
}

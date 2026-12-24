// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/**
 * The generation of what gateway events may contain.
 *
 * @remarks
 * Installed apps keep the reader they were built with, and a reader refuses an event kind, enum
 * value or closed-shape field it does not know. A client therefore names the newest revision it
 * reads when it connects (`ConnectClientInfo.eventRevision`); one that says nothing reads
 * `First`. Raise `Current` when a change would be refused by a reader of the current revision.
 */
export const EventRevision = { First: 1, Current: 2 };
/** What the gateway does with an event kind for a client that reads only older revisions. */
export const OlderReader = {
    /** The event only adds to the view; it is not sent, and the saved history keeps it. */
    LeaveOut: 'leave-out',
    /** The event waits for the user; an event the older client can show is sent instead. */
    Replace: 'replace',
    /** The gateway waits for the client's answer; the operation fails instead of being sent. */
    Refuse: 'refuse',
};
const first = { since: EventRevision.First };
/**
 * The rule of every event kind. A kind added to the protocol does not compile until it has one.
 */
export const eventKinds = {
    'turn.event': {
        'agents-status': first,
        'approval-required': first,
        attachment: first,
        compacted: first,
        error: first,
        graphic: first,
        'iteration-start': first,
        maestro: first,
        native: first,
        reasoning: first,
        'safeguard-fallback': first,
        status: first,
        text: first,
        'tool-finish': first,
        'tool-progress': first,
        'tool-start': first,
        'turn-finish': first,
        'turn-start': first,
        usage: first,
    },
    'voice.event': {
        action: first,
        confirm: first,
        confirmed: first,
        error: first,
        heard: first,
        interim: first,
        interrupted: first,
        prompted: first,
        said: first,
        state: first,
        status: first,
        unspoken: first,
        waiting: first,
    },
    'meet.event': {
        admitted: first,
        left: first,
        line: first,
        meeting: first,
        message: first,
        nexa: first,
        refused: first,
        silenced: first,
        transcriptDeleted: first,
    },
    'environment.request': {
        discard: first,
        'excel-text': first,
        exec: first,
        list: first,
        materialize: first,
        'mcp-call': first,
        'mcp-list': first,
        'pdf-page': first,
        'pdf-text': first,
        promote: first,
        read: first,
        releaseReservation: first,
        remove: first,
        replicate: first,
        stat: first,
        write: first,
    },
};

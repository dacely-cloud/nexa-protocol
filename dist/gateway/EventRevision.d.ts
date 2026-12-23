import type { AttachedEnvironmentOperation } from '../environments/AttachedEnvironmentTypes.js';
import type { MeetEvent } from '../meet/MeetEvents.js';
import type { VoiceCallEvent } from '../voice/VoiceCallTypes.js';
import type { WireTurnEvent } from './ProtocolEventTypes.js';
/**
 * The generation of what gateway events may contain.
 *
 * @remarks
 * Installed apps keep the reader they were built with, and a reader refuses an event kind, enum
 * value or closed-shape field it does not know. A client therefore names the newest revision it
 * reads when it connects (`ConnectClientInfo.eventRevision`); one that says nothing reads
 * `First`. Raise `Current` when a change would be refused by a reader of the current revision.
 */
export declare const EventRevision: {
    readonly First: 1;
    readonly Current: 1;
};
/** What the gateway does with an event kind for a client that reads only older revisions. */
export declare const OlderReader: {
    /** The event only adds to the view; it is not sent, and the saved history keeps it. */
    readonly LeaveOut: 'leave-out';
    /** The event waits for the user; an event the older client can show is sent instead. */
    readonly Replace: 'replace';
    /** The gateway waits for the client's answer; the operation fails instead of being sent. */
    readonly Refuse: 'refuse';
};
/** Union of {@link OlderReader} values. */
export type OlderReader = (typeof OlderReader)[keyof typeof OlderReader];
/** An event kind every client reads. */
export interface FirstEventKind {
    readonly since: typeof EventRevision.First;
}
/** An event kind added after the first revision, with its treatment for older clients. */
export interface LaterEventKind {
    /** The first revision whose clients read this kind. */
    readonly since: number;
    readonly older: OlderReader;
}
/** Since when a kind can be read, and what an older client gets when that is not the first revision. */
export type EventKindRule = FirstEventKind | LaterEventKind;
/** One rule for every kind of every gateway event that carries kinds. */
export interface EventKindRules {
    /** By `event.type`. */
    readonly 'turn.event': Readonly<Record<WireTurnEvent['type'], EventKindRule>>;
    /** By `kind`. */
    readonly 'voice.event': Readonly<Record<VoiceCallEvent['kind'], EventKindRule>>;
    /** By `event.kind`. */
    readonly 'meet.event': Readonly<Record<MeetEvent['kind'], EventKindRule>>;
    /** By `operation.kind`. */
    readonly 'environment.request': Readonly<Record<AttachedEnvironmentOperation['kind'], EventKindRule>>;
}
/**
 * The rule of every event kind. A kind added to the protocol does not compile until it has one.
 */
export declare const eventKinds: EventKindRules;

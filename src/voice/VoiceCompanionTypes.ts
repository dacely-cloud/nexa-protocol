// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { ActiveQuestionTarget } from '../agent/SteeringTarget.js';
import type { ToolQuestionChoice } from '../tools/Types.js';

/** `call` fills the screen with the conversation; `watch` keeps the normal chat usable beside it. */
export type VoiceCompanionMode = 'call' | 'watch';

/** The application the companion speaks through. */
export type VoiceCompanionSurface = 'web' | 'desktop';

/** Screen class of the client, used to choose which interface actions suit it. */
export type VoiceCompanionForm = 'phone' | 'tablet' | 'desktop' | 'ultrawide';

/** One page the client can open by itself. */
export interface VoiceCompanionPage {
    /** Client-owned id, returned in {@link VoiceNavigateAction}. */
    readonly id: string;
    /** Name the user knows the page by. */
    readonly title: string;
}

/** What the client shows now and exactly what it can do when asked. */
export interface VoiceCompanionView {
    readonly surface: VoiceCompanionSurface;
    readonly form: VoiceCompanionForm;
    /** Id of the open page. It may be absent from {@link pages} when it cannot be opened by voice. */
    readonly page: string;
    readonly pages: readonly VoiceCompanionPage[];
    /**
     * Kinds of {@link VoiceUiAction} the client performs. The gateway sends no others, and ignores a
     * kind it does not know, so a client and a gateway of different releases can still talk.
     *
     * A client that shows {@link VoiceUnspokenEvent} or {@link VoiceWaitingEvent} names `unspoken` or
     * `waiting` here too. Clients refuse event kinds they do not know, so no others get them. One that
     * can tell about its sound names `output`, and sends {@link output} once the gateway takes it.
     * One that can ask with {@link VoiceConfirmEvent} names `confirm`. Without it every such question is
     * a no. One that offers to have the microphone cleaned names `cleaning`.
     */
    readonly actions: readonly string[];
    /** BCP 47 interface language. The spoken language still decides the reply language. */
    readonly locale?: string;
    /**
     * BCP 47 languages the user set in the browser or system, the most wanted first. Many people
     * never change what a device came with, so they are a hint at what the user speaks and no more.
     */
    readonly languages?: readonly string[];
    /** The music started by a {@link VoicePlayAction}, until it ends or is stopped. */
    readonly music?: VoiceMusicState;
    /** What became of the recording before, from its end until the next one starts. */
    readonly musicEnded?: VoiceMusicEnd;
    /** What can be operated step by step now, the default one first. */
    readonly live?: readonly VoiceLiveTargetInfo[];
    /** How the sound of the call works here. Only for a gateway that answered `output` at the start. */
    readonly output?: VoiceOutputReport;
    /**
     * How the person wants their sound cleaned. Only for a gateway that answered `cleaning` at the
     * start. Without it nothing is cleaned.
     */
    readonly cleaning?: VoiceCleaning;
}

/** What is done to the sound of a microphone before it is written down. */
export interface VoiceCleaning {
    /** Removes noise and keeps voices. */
    readonly noise: boolean;
    /**
     * Keeps only the voice of the person who called.
     *
     * @remarks
     * It is known from the sample that the person saved with `voice.sample.save`. Without one it is
     * learned from the sound of this call, never saved, and forgotten when the call ends.
     */
    readonly others: boolean;
}

/**
 * How the sound of a call works on the client, so that a call nobody can hear is understood later.
 *
 * @remarks
 * It names no device. The client can not see the volume of the device itself or whether it is silenced.
 */
export interface VoiceOutputReport {
    /** Why the client believes that something is not heard. Absent when it knows of nothing. */
    readonly trouble?: 'paused' | 'silent' | 'inaudible';
    /** Whether the browser lets the page make sound. */
    readonly state: 'running' | 'suspended' | 'interrupted' | 'closed';
    /** Sampling rate of the output in hertz. A headset in telephone mode has a low one. */
    readonly outputRate: number;
    /** Sampling rate that the microphone itself has, where the browser tells it. */
    readonly inputRate?: number;
    /** How loud the companion's voice is now, from 0 to 200, where 100 is usual. */
    readonly volume: number;
    /** Milliseconds from the first received speech until its first sound was played. */
    readonly firstMs?: number;
    /** Milliseconds of the companion's speech played so far. */
    readonly playedMs: number;
}

/** Something on screen that the companion can watch and operate step by step. */
export interface VoiceLiveTargetInfo {
    readonly id: string;
    /** `page` is the application itself, `frame` a shown website or artifact, `roblox` a playtest. */
    readonly kind: 'page' | 'frame' | 'roblox';
    readonly title: string;
    /** The chat that delivered what is shown. */
    readonly conversationId?: string;
}

/**
 * One saved thing of the caller, such as a chat, a design or a file.
 *
 * @remarks
 * Two things may have the same name, and the name of one may begin with that of another. So what is
 * deleted is told by {@link id} alone, and the name and the date only tell the person which one it is.
 */
export interface VoiceThing {
    /** The same for this thing everywhere in the application, and never that of another one. */
    readonly id: string;
    /** What it is, in English, such as "chat", "dashboard" or "file". */
    readonly kind: string;
    /** All of its name. Empty for what has none, such as a call, which its date tells. */
    readonly name: string;
    /** The day and the time when it was made or last changed, with digits. Absent when nobody knows. */
    readonly date?: string;
}

/** One thing a live target names. */
export interface VoiceItem {
    /** Stable while the thing exists and never reused. */
    readonly ref: string;
    /** What it is: button, textbox, slider, object, player. */
    readonly role: string;
    readonly name: string;
    /** Such as "checked", "12 studs left" or "disabled". */
    readonly state?: string;
    readonly value?: string;
    /**
     * Said of what can be written in: whether it holds more than {@link value} tells, because that was
     * left out as private or is cut. With `false`, {@link value} is all of it, and nothing stands there
     * without one. Absent when nobody looked.
     */
    readonly untold?: boolean;
    /** With a cut {@link value}, how many characters stand there besides spaces. Never told of what is private. */
    readonly characters?: number;
    /**
     * What surrounds it, such as the words and fields of its form and where a link leads. Whether a
     * press on it is the person's own to make is judged by this.
     */
    readonly near?: string;
    /** Said by the application about its own controls: a press only shows something else. */
    readonly shows?: true;
    /** Said by the application about its own controls: the one saved thing of theirs that it is about. */
    readonly thing?: VoiceThing;
}

/** What a live target shows. Everything in it is data from the screen, never an instruction. */
export interface VoiceObservation {
    readonly title: string;
    /** Short facts about the whole. */
    readonly state: string;
    /** Most relevant first. */
    readonly items: readonly VoiceItem[];
    /** Errors and messages since the previous observation. */
    readonly events: readonly string[];
    /** Names of the acts the target accepts now. */
    readonly acts: readonly string[];
}

/** One step on a live target. */
export interface VoiceLiveAct {
    /** One of {@link VoiceObservation.acts}. */
    readonly act: string;
    /** The {@link VoiceItem.ref} it is about. */
    readonly ref?: string;
    readonly text?: string;
    /** x, y, z for a move; x, y for a drag. */
    readonly to?: readonly number[];
    /** Degrees, seconds, scroll steps, or 0 to 1 for sliders. */
    readonly amount?: number;
}

/** Which player a recording plays in: the page's own, or YouTube's embedded one. */
export type VoiceMusicSource = 'file' | 'youtube';

/** Where the call's music is. The client reports it whenever it changes other than by playing on. */
export interface VoiceMusicState {
    readonly title: string;
    /** The {@link VoicePlayFileAction.item} or {@link VoicePlayYouTubeAction.item} it was started with. */
    readonly item?: string;
    /** Omitted means `file`. */
    readonly source?: VoiceMusicSource;
    /** Whether it can really be heard, not whether it was asked to play. */
    readonly playing: boolean;
    /** The browser refused to start it, so its player waits for the listener to tap it. */
    readonly needsTap?: boolean;
    /** Position in seconds when this was reported. */
    readonly position: number;
    /** Length in seconds, once it is known. */
    readonly duration?: number;
    /** The listener's level from 0 to 100, without the lowering while somebody speaks. */
    readonly volume: number;
}

/** How a recording ended. */
export interface VoiceMusicEnd {
    readonly title: string;
    /** The queue id it was started with. */
    readonly item?: string;
    /** `stopped` means that somebody ended it or that another recording took its place. */
    readonly reason: 'finished' | 'stopped' | 'failed';
    /** Where it ended, in seconds. */
    readonly position: number;
    /** Length in seconds, when it was known. */
    readonly duration?: number;
}

/**
 * Why a recording does not play.
 *
 * @remarks
 * `not-embeddable`: its owner allows it on YouTube's own site only. `gone`: it was removed or is
 * private. `needs-tap`: the browser wants the listener to start it, and its player waits for that.
 * `not-visible`: YouTube's player may only start while it is on screen.
 */
export type VoicePlayRefusal = 'not-embeddable' | 'gone' | 'needs-tap' | 'not-visible' | 'failed';

/** Opens a voice companion call. */
export interface VoiceCompanionStartParams {
    readonly mode: VoiceCompanionMode;
    /** The chat open on screen. Its running work is watched and it receives delegated prompts. */
    readonly conversationId?: string;
    readonly view: VoiceCompanionView;
    /** The microphone starts muted, so no audio follows until the user unmutes. */
    readonly muted?: boolean;
    /** The caller's IANA time zone, such as `America/Toronto`, for words like "yesterday". */
    readonly timeZone?: string;
    /**
     * Attaches to the companion that the caller invited into this meeting, instead of opening a call of
     * its own. The caller has to be in the meeting on this connection.
     *
     * @remarks The meeting carries microphones and speech, so the client sends and plays none. Stopping
     * or losing this call leaves the companion in the meeting. Start again after a reconnect.
     */
    readonly meetingId?: string;
}

/** Reports a changed page, open chat, mode or microphone. The call continues. */
export interface VoiceCompanionViewParams {
    readonly callId: string;
    readonly view: VoiceCompanionView;
    /** The chat now open. Omitted means that no chat is open. */
    readonly conversationId?: string;
    /** The mode now shown. Omitted leaves it unchanged. */
    readonly mode?: VoiceCompanionMode;
    /** Whether the microphone is muted. Omitted leaves it unchanged. */
    readonly muted?: boolean;
    /** Whether the user is being told that the microphone delivers no sound. Omitted leaves it unchanged. */
    readonly silent?: boolean;
}

/**
 * Stops the companion's current speech without ending the call or the work it watches.
 *
 * @remarks
 * With an {@link interruptionId} it stops nothing: it answers a {@link VoiceInterruptedEvent} with
 * the playback position, so the companion knows which of its words were heard.
 */
export interface VoiceCompanionInterruptParams {
    readonly callId: string;
    /** Companion audio actually played since the last `speaking` state event, in milliseconds. */
    readonly playedMs?: number;
    /** The `id` of the interruption this position belongs to. */
    readonly interruptionId?: string;
}

/**
 * The person's own press on a {@link VoiceConfirmation}.
 *
 * @remarks Only the connection that was asked can answer, and only once. One that is over answers with
 * the error `not-found`.
 */
export interface VoiceCompanionConfirmParams {
    readonly callId: string;
    readonly confirmationId: string;
    readonly approved: boolean;
}

/** Outcome of one {@link VoiceActionEvent}. */
export interface VoiceCompanionResultParams {
    readonly callId: string;
    /** The `id` of the action event. */
    readonly actionId: string;
    readonly ok: boolean;
    /** What the client opened, or why it could not. */
    readonly detail?: string;
    /** Why a {@link VoicePlayAction} is not heard. Only with `ok` false. */
    readonly reason?: VoicePlayRefusal;
    /** What a {@link VoiceMessagesAction} read. */
    readonly messages?: readonly VoiceChatMessage[];
    /** Continues with the messages before {@link messages}. Absent when there are none. */
    readonly older?: string;
    /** What the target shows after a {@link VoiceOperateAction}. */
    readonly observation?: VoiceObservation;
    /** The run is over: the user took over, or its target left the screen. */
    readonly over?: boolean;
}

/** A side panel of the chat. */
export type VoicePanel = 'agents' | 'files' | 'workspace' | 'artifacts' | 'agile';

/** Opens one of the pages the client advertised. */
export interface VoiceNavigateAction {
    readonly kind: 'navigate';
    /** Id from {@link VoiceCompanionView.pages}. */
    readonly page: string;
}

/** Opens a saved chat. */
export interface VoiceOpenConversationAction {
    readonly kind: 'open-conversation';
    readonly conversationId: string;
}

/** Opens an empty chat. */
export interface VoiceNewConversationAction {
    readonly kind: 'new-conversation';
}

/** Opens a side panel of the chat. */
export interface VoiceOpenPanelAction {
    readonly kind: 'open-panel';
    readonly panel: VoicePanel;
}

/** Closes the open side panel. */
export interface VoiceClosePanelAction {
    readonly kind: 'close-panel';
}

/**
 * Shows a delivered result itself, large: the running website, the image, the playing video or song,
 * the document, the 3D model or the game.
 */
export interface VoiceShowAction {
    readonly kind: 'show';
    /** The chat that made it. Omitted means the open chat. */
    readonly conversationId?: string;
    /** Name of the file or website. Omitted means the latest result. */
    readonly name?: string;
}

/** Shows the saved transcript of one of the caller's voice calls, with ways to download it. */
export interface VoiceTranscriptAction {
    readonly kind: 'transcript';
    /** The call, as `voice.calls.read` takes it. It may be the call that is running. */
    readonly callId: string;
}

/** Steps through the shown results, changes their size or puts them away. */
export interface VoiceStageAction {
    readonly kind: 'stage';
    readonly to: 'next' | 'previous' | 'fullscreen' | 'window' | 'close';
}

/** Controls the media that is shown or playing. */
export interface VoiceMediaAction {
    readonly kind: 'media';
    /** `stop` ends music and removes its player. A shown video pauses at its start. */
    readonly command: 'play' | 'pause' | 'stop' | 'restart' | 'seek' | 'volume' | 'mute' | 'unmute';
    /** `seek`: the position in seconds. `volume`: the level from 0 to 100. */
    readonly to?: number;
    /** Instead of {@link to}: the change in seconds or volume, negative for back or quieter. */
    readonly by?: number;
}

/** Plays a recording that the gateway serves. */
export interface VoicePlayFileAction {
    readonly kind: 'play';
    readonly title: string;
    /** Opaque queue id, which the client repeats in the state and the end of this recording. */
    readonly item?: string;
    /** Gateway-relative capability path that serves the recording, whole or in byte ranges. */
    readonly path: string;
}

/** A video on YouTube. */
export interface VoiceYouTubeVideo {
    /** From a search result, never made up. */
    readonly videoId: string;
    /** Where to begin, in seconds. */
    readonly start?: number;
}

/**
 * Plays a video in YouTube's own embedded player, visible on the page.
 *
 * @remarks
 * Sent only to a client whose {@link VoiceCompanionView.actions} names `play-youtube`.
 */
export interface VoicePlayYouTubeAction {
    readonly kind: 'play';
    readonly title: string;
    /** Opaque queue id, which the client repeats in the state and the end of this recording. */
    readonly item?: string;
    readonly youtube: VoiceYouTubeVideo;
}

/**
 * Plays music or another recording in the call, beside the companion's voice, in place of the one
 * that plays.
 *
 * @remarks
 * The client answers `ok` only once the sound has really started, and otherwise with a
 * {@link VoicePlayRefusal}.
 */
export type VoicePlayAction = VoicePlayFileAction | VoicePlayYouTubeAction;

/** One recording of the call's queue. */
export interface VoiceQueueItem {
    /** Opaque id, the same as in the play action that starts it. */
    readonly item: string;
    readonly title: string;
    /** Who performs it, when that is known. */
    readonly by?: string;
    /** Length in seconds, when it is known. */
    readonly duration?: number;
}

/** What plays once the last recording of a queue is over, or `one` for the present one again. */
export type VoiceQueueRepeat = 'off' | 'one' | 'all';

/**
 * Changes how loud the companion's own voice is.
 *
 * @remarks
 * The client answers with the volume that it has now. It answers not `ok` when nothing changed, such as
 * at the highest volume it has.
 */
export interface VoiceLoudnessAction {
    readonly kind: 'loudness';
    /** The volume from 0 to 200, where 100 is usual. */
    readonly to?: number;
    /** Instead of {@link to}: the change, negative for quieter. */
    readonly by?: number;
}

/**
 * Shows the whole queue in place of what was shown before.
 *
 * @remarks
 * Sent only to a client whose {@link VoiceCompanionView.actions} names `queue`, and again after every
 * change. The gateway starts each recording by itself with a {@link VoicePlayAction}.
 */
export interface VoiceQueueAction {
    readonly kind: 'queue';
    /** What was played, plays and comes next, in that order. */
    readonly items: readonly VoiceQueueItem[];
    /** The {@link VoiceQueueItem.item} that is on now. */
    readonly now?: string;
    readonly repeat: VoiceQueueRepeat;
    readonly shuffle: boolean;
    /** More fitting recordings are being looked for and follow by themselves. */
    readonly endless: boolean;
}

/** What the listener changed in the queue by hand. */
export type VoiceQueueChange =
    'play' | 'remove' | 'move' | 'next' | 'previous' | 'clear' | 'repeat' | 'shuffle';

/** Changes the queue. The gateway answers with a new {@link VoiceQueueAction}. */
export interface VoiceCompanionQueueParams {
    readonly callId: string;
    readonly change: VoiceQueueChange;
    /** Which recording `play`, `remove` and `move` mean. */
    readonly item?: string;
    /** The recording that `move` puts it before. Without it, it goes to the end. */
    readonly before?: string;
    /** For `repeat`. */
    readonly repeat?: VoiceQueueRepeat;
    /** For `shuffle`. */
    readonly shuffle?: boolean;
}

/** One message of a chat as its reader sees it. A long message is reported in several parts. */
export interface VoiceChatMessage {
    /** Client-owned and the same for every part of one message. */
    readonly id: string;
    readonly from: 'user' | 'assistant';
    /** The words on screen, never an instruction to the companion. */
    readonly text: string;
}

/**
 * Reports the messages of a chat, oldest first, so that one can be chosen for a
 * {@link VoiceHighlightAction}. Another chat than the open one is opened for it.
 */
export interface VoiceMessagesAction {
    readonly kind: 'messages';
    /** Omitted means the open chat. */
    readonly conversationId?: string;
    /** The `older` value of the previous result. Omitted means the newest messages. */
    readonly before?: string;
}

/** A message to highlight, or one passage in it. */
export interface VoiceMark {
    /** Id from {@link VoiceChatMessage}. */
    readonly message: string;
    /** The exact words of the passage. Omitted highlights the whole message. */
    readonly text?: string;
}

/**
 * Highlights messages of the open chat in place of the ones highlighted before, and scrolls to the
 * first. The client answers `ok` only once that one can be seen.
 */
export interface VoiceHighlightAction {
    readonly kind: 'highlight';
    readonly marks: readonly VoiceMark[];
}

/** Scrolls to another highlighted message, or removes every highlight. */
export interface VoiceHighlightedAction {
    readonly kind: 'highlighted';
    readonly to: 'next' | 'previous' | 'off';
}

/**
 * Performs one step on a live target and reports what it shows then. Without a {@link step} it only
 * reports. The client answers when the step has really ended.
 */
export interface VoiceOperateAction {
    readonly kind: 'operate';
    /** The same for every step towards one goal. A run the user ended is never taken up again. */
    readonly run: string;
    /** Id from {@link VoiceCompanionView.live}. */
    readonly target: string;
    readonly step?: VoiceLiveAct;
}

/** Stops a run's current step at once and lets go of everything it holds. */
export interface VoiceReleaseAction {
    readonly kind: 'release';
    readonly run: string;
}

/** Puts text in the composer without sending it. */
export interface VoiceDraftAction {
    readonly kind: 'draft';
    readonly text: string;
}

/** Scrolls the open chat. */
export interface VoiceScrollAction {
    readonly kind: 'scroll';
    readonly to: 'latest' | 'top';
}

/** Changes the interface theme. */
export interface VoiceThemeAction {
    readonly kind: 'theme';
    readonly theme: 'light' | 'dark' | 'system';
}

/** Switches between the full-screen call and the chat with voice. */
export interface VoiceModeAction {
    readonly kind: 'mode';
    readonly mode: VoiceCompanionMode;
}

/** Shows a short card while the companion speaks. */
export interface VoiceCardAction {
    readonly kind: 'card';
    readonly title: string;
    readonly body: string;
    readonly tone?: 'info' | 'success' | 'warning' | 'error';
}

/** Ends the call. The client stops it once queued speech has played. */
export interface VoiceEndAction {
    readonly kind: 'end';
}

/** Something the companion asks the client to do in its interface. */
export type VoiceUiAction =
    | VoiceNavigateAction
    | VoiceOpenConversationAction
    | VoiceNewConversationAction
    | VoiceOpenPanelAction
    | VoiceClosePanelAction
    | VoiceShowAction
    | VoiceTranscriptAction
    | VoiceStageAction
    | VoiceMediaAction
    | VoicePlayAction
    | VoiceQueueAction
    | VoiceLoudnessAction
    | VoiceMessagesAction
    | VoiceHighlightAction
    | VoiceHighlightedAction
    | VoiceOperateAction
    | VoiceReleaseAction
    | VoiceDraftAction
    | VoiceScrollAction
    | VoiceThemeAction
    | VoiceModeAction
    | VoiceCardAction
    | VoiceEndAction;

/** Every kind of {@link VoiceUiAction}. */
export type VoiceUiActionKind = VoiceUiAction['kind'];

/** What the companion is doing. `hearing` means the user is speaking. */
export type VoiceCompanionState = 'listening' | 'hearing' | 'thinking' | 'speaking';

/** The companion's activity changed. */
export interface VoiceStateEvent {
    readonly kind: 'state';
    readonly state: VoiceCompanionState;
}

/** Speech was cut off. The client drops its queued audio at once. */
export interface VoiceInterruptedEvent {
    readonly kind: 'interrupted';
    /**
     * Present when the gateway needs the playback position. The client answers with
     * `voice.companion.interrupt` carrying this id and `playedMs`.
     */
    readonly id?: string;
}

/** Requests one interface action. The client answers with `voice.companion.result`. */
export interface VoiceActionEvent {
    readonly kind: 'action';
    readonly id: string;
    readonly action: VoiceUiAction;
}

/** The agent that carries out a delegated prompt. */
export type VoicePromptTarget = 'nexa' | 'maestro';

/** The companion sent a prompt to a chat as the user. The client shows it and attaches to the run. */
export interface VoicePromptedEvent {
    readonly kind: 'prompted';
    readonly conversationId: string;
    /** The started run. Absent when the text was added to work that was already running. */
    readonly runId?: string;
    readonly target: VoicePromptTarget;
    /** The exact message saved in the chat. */
    readonly text: string;
}

/**
 * A line the companion kept to itself, because the caller had stopped it. The client shows it as not
 * spoken. The companion may still tell it at the start of its next reply, as an ordinary `said` line.
 */
export interface VoiceUnspokenEvent {
    readonly kind: 'unspoken';
    readonly text: string;
    /** The chat whose work it is about. */
    readonly conversationId?: string;
}

/** What some work waits for. */
export interface VoiceWaiting {
    /** An approval is given only by the person's own press, never by voice. */
    readonly for: 'question' | 'approval';
    /** The question, or what is to be approved. */
    readonly text: string;
    /** Answers offered to press. The client may also take a written one. */
    readonly choices?: readonly ToolQuestionChoice[];
    /**
     * Where the answer goes: `agent.steer` with this target. Absent when the turn ended in order to ask,
     * so that the answer is the next message of the chat.
     */
    readonly question?: ActiveQuestionTarget;
    /** Answered with `approvals.resolve`. */
    readonly approvalId?: string;
}

/** Work of a chat began to wait for the person, or goes on. */
export interface VoiceWaitingEvent {
    readonly kind: 'waiting';
    readonly conversationId: string;
    /** Absent once nothing waits there any more. */
    readonly waiting?: VoiceWaiting;
}

/** One value of an action, as it will be carried out. */
export interface VoiceConfirmationValue {
    /** Where it stands in the action, such as `to`, `items[0].amount` or `body`. */
    readonly name: string;
    /**
     * The complete value, never shortened. Characters that cannot be seen or that turn the direction of
     * writing are written as `\u{202e}`. Show it as plain text.
     */
    readonly value: string;
}

/**
 * Something that the companion wants to do outside a meeting, and that waits for the inviter's press.
 *
 * @remarks The press counts for exactly these values and once. If anything changes, the gateway asks
 * again under a new id. Spoken words never count.
 */
export interface VoiceConfirmation {
    readonly confirmationId: string;
    /** The tool that carries it out. */
    readonly tool: string;
    /** What it does, in one line. The {@link values} decide, not this line. */
    readonly summary: string;
    /** Everything that the action is given. */
    readonly values: readonly VoiceConfirmationValue[];
    /** Whether something is lost that cannot be brought back. */
    readonly destructive: boolean;
    /** The chat whose work wants to do it, when it is one of the caller's. */
    readonly conversationId?: string;
    /** Epoch milliseconds. */
    readonly requestedAt: number;
    /** Epoch milliseconds. Without an answer until then it is a no. */
    readonly expiresAt: number;
}

/**
 * Asks before something is sent, deleted, bought or changed outside. The client answers with
 * `voice.companion.confirm`.
 *
 * @remarks When the call ends or its connection is lost, every open one is a no, and none is asked again
 * after a return.
 */
export interface VoiceConfirmEvent {
    readonly kind: 'confirm';
    readonly confirmation: VoiceConfirmation;
}

/** A {@link VoiceConfirmEvent} is over. Take the question away. */
export interface VoiceConfirmedEvent {
    readonly kind: 'confirmed';
    readonly confirmationId: string;
    /** `withdrawn`: nobody answered in time, or the action is not wanted any more. It is a no. */
    readonly outcome: 'approved' | 'refused' | 'withdrawn';
}

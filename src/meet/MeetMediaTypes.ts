// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { MeetSource, MeetVideoCodec } from './MeetTypes.js';

/**
 * What a socket carries. Each has a connection of its own, so that a big picture never holds up speech.
 */
export type MeetMediaLane = 'sound' | 'picture';

/** What a track is. `screenSound` is the sound of a shared screen. */
export type MeetTrackSource = 'microphone' | 'screenSound' | 'camera' | 'screen';

/**
 * How one layer is encoded. A layer is one size of the same picture. Sound has only layer 0, with
 * nothing but `codec`, `bitrate` and `channels`.
 */
export interface MeetMediaFormat {
    /** `opus`, or the codec string of WebCodecs. H.264 and H.265 come as Annex B. */
    readonly codec: string;
    /** The decoder description in base64, for codecs that need one. At most 512 characters. */
    readonly description?: string;
    /** Bits per second that the sender aims at. */
    readonly bitrate: number;
    readonly width?: number;
    readonly height?: number;
    readonly frameRate?: number;
    /** Sound only. Two for shared sound. */
    readonly channels?: 1 | 2;
}

/** One layer that somebody sends. Layer 0 is the smallest. */
export interface MeetMediaLayer extends MeetMediaFormat {
    readonly layer: number;
}

/** One track of somebody, as the others see it. */
export interface MeetMediaTrack extends MeetMediaLayer {
    /** Unique in the meeting. It names the track in the header of each frame. */
    readonly track: number;
    readonly participantId: string;
    readonly source: MeetTrackSource;
    readonly muted: boolean;
}

/** The first message of a socket. Nothing else is accepted before it. */
export interface MeetMediaHello {
    readonly kind: 'hello';
    /** The key for this lane from {@link MeetMedia.keys}. */
    readonly key: string;
    readonly lane: MeetMediaLane;
    /** Codecs that this client can decode at all. For the picture lane. */
    readonly receives?: readonly MeetVideoCodec[];
}

/** Begins to send a source. All its layers come at once. */
export interface MeetMediaPublish {
    readonly kind: 'publish';
    /** Chosen by the sender, 0 to 255. The same one within {@link MEET_MEDIA.keptMs} gets the same tracks. */
    readonly ref: number;
    readonly source: MeetTrackSource;
    readonly layers: readonly MeetMediaLayer[];
}

/** Changes how a track is encoded. It comes before the key frame that uses it. */
export interface MeetMediaConfigure extends MeetMediaFormat {
    readonly kind: 'configure';
    readonly track: number;
}

export interface MeetMediaUnpublish {
    readonly kind: 'unpublish';
    readonly ref: number;
}

/** The sender turns its own source off or on. */
export interface MeetMediaMute {
    readonly kind: 'mute';
    readonly source: MeetTrackSource;
    readonly muted: boolean;
}

/** All pictures that the receiver wants. It replaces the list before. */
export interface MeetMediaWatch {
    readonly kind: 'watch';
    readonly tracks: readonly number[];
}

/** A receiver cannot go on without a key frame. The gateway tells a sender to make one. */
export interface MeetMediaKeyFrame {
    readonly kind: 'keyframe';
    readonly track: number;
}

/** How many bytes of media messages, with their headers, arrived on this socket altogether. */
export interface MeetMediaGot {
    readonly kind: 'got';
    readonly bytes: number;
}

export interface MeetMediaPing {
    readonly kind: 'ping';
    /** Comes back unchanged. */
    readonly at: number;
}

/** What a client says on a media socket. */
export type MeetMediaRequest =
    | MeetMediaHello
    | MeetMediaPublish
    | MeetMediaConfigure
    | MeetMediaUnpublish
    | MeetMediaMute
    | MeetMediaWatch
    | MeetMediaKeyFrame
    | MeetMediaGot
    | MeetMediaPing;

/** The socket is open for its lane. */
export interface MeetMediaReady {
    readonly kind: 'ready';
    readonly participantId: string;
}

export interface MeetMediaPublished {
    readonly kind: 'published';
    readonly ref: number;
    readonly tracks: readonly MeetMediaPlaced[];
}

/** The track that a layer got. */
export interface MeetMediaPlaced {
    readonly layer: number;
    readonly track: number;
}

/**
 * Why a source is not sent. `blocked`: the host does not let this person use it. `full`: enough
 * others share already. `repeated`: this person sends that source already, or the ref is in use.
 */
export type MeetMediaRefusal = 'blocked' | 'full' | 'repeated';

export interface MeetMediaRefused {
    readonly kind: 'refused';
    readonly ref: number;
    readonly reason: MeetMediaRefusal;
}

/** All tracks of the lane now, without the receiver's own. It replaces the list before. */
export interface MeetMediaTracks {
    readonly kind: 'tracks';
    readonly tracks: readonly MeetMediaTrack[];
}

/** Nobody watches a track, so its sender need not encode it. Or somebody does again. */
export interface MeetMediaIdle {
    readonly kind: 'idle';
    readonly track: number;
    readonly idle: boolean;
}

/** Codecs that everybody in the meeting can decode. */
export interface MeetMediaCodecs {
    readonly kind: 'codecs';
    readonly usable: readonly MeetVideoCodec[];
}

/** The host muted a source. Nothing of it is passed on until its sender turns it on again. */
export interface MeetMediaSilenced {
    readonly kind: 'silenced';
    readonly source: MeetSource;
    /** The host does not allow it any more. */
    readonly blocked: boolean;
}

/** What arrived from the sender in the last `ms` milliseconds. */
export interface MeetMediaReceived {
    readonly kind: 'received';
    readonly bytes: number;
    readonly ms: number;
}

/** The line of the receiver was too slow in the last second. Smaller layers help. */
export interface MeetMediaBehind {
    readonly kind: 'behind';
    /** Frames that were left out. */
    readonly dropped: number;
    /** How long the oldest unconfirmed bytes are on their way. */
    readonly queuedMs: number;
}

export interface MeetMediaPong {
    readonly kind: 'pong';
    readonly at: number;
}

/** What the gateway says on a media socket. */
export type MeetMediaNews =
    | MeetMediaReady
    | MeetMediaPublished
    | MeetMediaRefused
    | MeetMediaTracks
    | MeetMediaIdle
    | MeetMediaKeyFrame
    | MeetMediaCodecs
    | MeetMediaSilenced
    | MeetMediaReceived
    | MeetMediaBehind
    | MeetMediaPong;

// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/**
 * Who has a say over what plays for everybody.
 *
 * `everyone` lets every participant control everything, `own` lets each control what they added
 * themselves, and `host` leaves adding and controlling to the host. The host always may.
 */
export type MeetPlayControl = 'everyone' | 'own' | 'host';

/** What every track has. */
export interface MeetTrackBase {
    readonly trackId: string;
    /** Text from outside. Show it, and never read it as anything else. */
    readonly title: string;
    /** The participant who added it, which can be Nexa. */
    readonly addedBy: string;
    /** Their name, also after they left. */
    readonly addedByName: string;
}

/** A video or song that each client plays in YouTube's own player, visible and with nothing over it. */
export interface MeetYouTubeTrack extends MeetTrackBase {
    readonly kind: 'youtube';
    readonly videoId: string;
}

/**
 * A file on the device of whoever added it.
 *
 * @remarks Its owner's client sends it over the media sockets while it plays. The server never has it, so
 * it leaves the queue together with its owner.
 */
export interface MeetFileTrack extends MeetTrackBase {
    readonly kind: 'file';
    readonly media: 'audio' | 'video';
    /** Seconds. */
    readonly duration: number;
}

/** Something that plays for everybody, or will. */
export type MeetTrack = MeetYouTubeTrack | MeetFileTrack;

/** The one player of a meeting, the same for everybody, also for who joins later. */
export interface MeetPlayer {
    /** What played, what plays and what comes, in this order. */
    readonly tracks: readonly MeetTrack[];
    /** The `trackId` of what plays now. */
    readonly current: string;
    readonly playing: boolean;
    /** Seconds into the track at {@link at}. */
    readonly position: number;
    /**
     * Epoch milliseconds of the server, another value after every order. While {@link playing}, the place now
     * is `position + (now - at) / 1000`. A new track begins a moment ahead, so that everybody can load it.
     */
    readonly at: number;
    /**
     * How loud it is for everybody, from {@link MEET_LIMITS.lowestLevel} to 100. At
     * {@link MEET_LIMITS.usualLevel} each device plays it at the volume that its person chose, at twice that
     * twice as loud, as far as the device can.
     */
    readonly level: number;
}

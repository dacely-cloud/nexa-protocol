// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** A video on YouTube, by its id alone. */
export interface MeetYouTubeSource {
    readonly kind: 'youtube';
    readonly videoId: string;
    /** Seconds into it where it begins. */
    readonly start?: number;
}

/** A file that the caller's client plays and sends itself. */
export interface MeetFileSource {
    readonly kind: 'file';
    readonly media: 'audio' | 'video';
    readonly title: string;
    /** Seconds. */
    readonly duration: number;
}

/** What somebody adds to the queue. */
export type MeetPlaySource = MeetYouTubeSource | MeetFileSource;

/** Adds a track to the end of the queue. It plays at once when nothing else does. */
export interface MeetPlayerAddParams {
    readonly meetingId: string;
    readonly source: MeetPlaySource;
}

/** The new track. The `meeting` event with it can come first. */
export interface MeetPlayerAdded {
    readonly trackId: string;
}

/** Pauses, goes on or jumps, for everybody. Nothing happens when another track plays by now. */
export interface MeetPlayerSetParams {
    readonly meetingId: string;
    /** The track that the caller sees playing. */
    readonly trackId: string;
    readonly playing?: boolean;
    /** Seconds into the track. Without it, the place stays as it is. */
    readonly position?: number;
}

/** Goes to another track, for everybody. Nothing happens when another track plays by now. */
export interface MeetPlayerGoParams {
    readonly meetingId: string;
    /** The track that the caller sees playing, so that two people do not skip two. */
    readonly from: string;
    /** Where to go. The next track when absent, and the end when there is none. */
    readonly to?: string;
}

/** One track of the queue. */
export interface MeetPlayerTrackParams {
    readonly meetingId: string;
    readonly trackId: string;
}

/** Puts a track before another one, or at the end. */
export interface MeetPlayerMoveParams extends MeetPlayerTrackParams {
    readonly before?: string;
}

/**
 * Says how the track ended on the caller's device.
 *
 * @remarks When it finished, who may control the track moves everybody on at once. When it failed, only who
 * added it does, because a video can be barred in one country alone. Of the others, more than half of the
 * people have to say so. A report about anything else than what plays now is ignored.
 */
export interface MeetPlayerReportParams extends MeetPlayerTrackParams {
    /** The `at` of the player that the report is about. */
    readonly at: number;
    readonly outcome: 'finished' | 'failed';
}

/** The clock of the server, to play at the same place as the others. */
export interface MeetClockResult {
    /** Epoch milliseconds. */
    readonly now: number;
}

/** Bounds that both sides of a meeting keep to. */
export declare const MEET_LIMITS: {
    /** People in one meeting, without Nexa. A deployment may allow fewer. */
    readonly participants: 50;
    readonly waiting: 100;
    /** People who are out again that the host sees. */
    readonly former: 20;
    /** Shares at the same time in one meeting. */
    readonly shares: 4;
    /** How long the place of a lost connection is kept. */
    readonly seatMs: 120000;
    /** How long a meeting without people stays open. */
    readonly emptyMs: 300000;
    readonly nameCharacters: 60;
    readonly meetingNameCharacters: 120;
    readonly messageCharacters: 4000;
    readonly lineCharacters: 4000;
    readonly pageSize: 200;
    /** Tracks in the queue of a meeting, with those that played. */
    readonly tracks: 100;
    /** Tracks of one person that are still to come. */
    readonly ownTracks: 25;
    readonly trackTitleCharacters: 200;
    /** The longest track, in seconds. */
    readonly trackSeconds: 86400;
    /** The level of a player that nobody changed. */
    readonly usualLevel: 50;
    /** A player for everybody is never silent, because nobody would see why. It is paused instead. */
    readonly lowestLevel: 5;
    /** Messages and lines that come with a place in the meeting. */
    readonly joinedItems: 100;
};
/** What is shown, which decides what gives way on a bad line. */
export type MeetShareContent = 'text' | 'motion';
/** Height of a shared picture. */
export type MeetShareHeight = 720 | 1080 | 1440 | 2160;
/** Frames per second of a shared picture. */
export type MeetShareRate = 5 | 15 | 30 | 60;
/** What somebody chose for a share. */
export interface MeetShareChoice {
    readonly height: MeetShareHeight;
    readonly rate: MeetShareRate;
    readonly content: MeetShareContent;
}

/** Bounds of the media sockets of a meeting, which both sides keep to. */
export declare const MEET_MEDIA: {
    /** The path on the host of the gateway socket. */
    readonly path: '/meet/media';
    /** Characters of one control message. */
    readonly controlCharacters: 65536;
    /** Bytes of one encoded sound packet. */
    readonly soundBytes: 4096;
    /** Bytes of one encoded picture, all parts together. */
    readonly pictureBytes: 4194304;
    /** Bytes of one part of a picture, without its header. */
    readonly partBytes: 65536;
    readonly layers: 3;
    /** How long a new socket has to say hello. */
    readonly helloMs: 5000;
    readonly pingMs: 2000;
    /** A socket that is silent for so long is closed. */
    readonly silentMs: 15000;
    /** A receiver confirms what arrived after so many bytes, and at least so often while it arrives. */
    readonly confirmBytes: 65536;
    readonly confirmMs: 100;
    /** How long the tracks of a lost socket keep their ids. */
    readonly keptMs: 20000;
    /** The least time between two requests for a key frame of one track. */
    readonly keyFrameMs: 500;
};
/** Why the gateway closed a media socket, as its close code. */
export declare const MeetMediaClose: {
    /** It broke the contract. Do not come back in the same way. */
    readonly Violation: 4400;
    /** The key is unknown, used or too old. `meet.resume` gives new ones. */
    readonly Key: 4401;
    /** The person is not in the meeting any more. */
    readonly Out: 4403;
    /** It was silent for too long. */
    readonly Silent: 4408;
    /** Another socket of the same person took its lane. */
    readonly Moved: 4409;
    /** There is no room for it now. Try again later. */
    readonly Busy: 4429;
};
export type MeetMediaClose = (typeof MeetMediaClose)[keyof typeof MeetMediaClose];

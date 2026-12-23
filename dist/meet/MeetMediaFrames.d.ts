/** One encoded frame, or one packet of sound. */
export interface MeetMediaFrame {
    readonly track: number;
    /** Rises by one with each frame of a track, and wraps after 32 bits. */
    readonly sequence: number;
    /** When it was captured, in microseconds of the sender's clock. */
    readonly time: number;
    readonly key: boolean;
    /** No other frame refers to it, so it can be left out alone. */
    readonly droppable: boolean;
    readonly data: Uint8Array;
}
/** One part of a frame, as one binary message carries it. */
export interface MeetMediaPart extends MeetMediaFrame {
    readonly part: number;
    readonly last: boolean;
}
/**
 * The binary messages of a media socket.
 *
 * @remarks
 * Big endian, 20 bytes and then the data: version (u8, 1), flags (u8: 1 key, 2 droppable, 4 last part),
 * track (u16), sequence (u32), time (u64), part (u16, from 0), reserved (u16, 0). Pictures are split, so
 * that the gateway passes on the beginning of a big one before its end has arrived.
 */
export declare class MeetMediaFrames {
    #private;
    static readonly headerBytes: number;
    /** The messages for one frame, in the order in which they have to be sent. */
    static split(frame: MeetMediaFrame): readonly Uint8Array<ArrayBuffer>[];
    /** One message. */
    static write(part: MeetMediaPart): Uint8Array<ArrayBuffer>;
    /** Reads one message without copying its data. Undefined when it is not one. */
    static read(message: Uint8Array): MeetMediaPart | undefined;
}
/** Puts the parts of one track together again. */
export declare class MeetMediaJoiner {
    #private;
    /**
     * Takes the next part. Gives the frame when it is complete. A frame whose rest did not come, or that
     * is too big, is thrown away.
     */
    take(part: MeetMediaPart): MeetMediaFrame | undefined;
}

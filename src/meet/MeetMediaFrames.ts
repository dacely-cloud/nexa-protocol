// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { MEET_MEDIA } from './MeetMediaLimits.js';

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
export class MeetMediaFrames {
    public static readonly headerBytes: number = 20;
    static readonly #version: number = 1;
    static readonly #key: number = 1;
    static readonly #droppable: number = 2;
    static readonly #last: number = 4;

    /** The messages for one frame, in the order in which they have to be sent. */
    public static split(frame: MeetMediaFrame): readonly Uint8Array<ArrayBuffer>[] {
        const { data }: MeetMediaFrame = frame;
        const parts: number = Math.max(1, Math.ceil(data.byteLength / MEET_MEDIA.partBytes));
        return Array.from({ length: parts }, (_none: unknown, part: number) =>
            MeetMediaFrames.write({
                ...frame,
                data: data.subarray(part * MEET_MEDIA.partBytes, (part + 1) * MEET_MEDIA.partBytes),
                part,
                last: part === parts - 1,
            }),
        );
    }

    /** One message. */
    public static write(part: MeetMediaPart): Uint8Array<ArrayBuffer> {
        const { headerBytes }: typeof MeetMediaFrames = MeetMediaFrames;
        const message: Uint8Array<ArrayBuffer> = new Uint8Array(headerBytes + part.data.byteLength);
        const view: DataView = new DataView(message.buffer);
        view.setUint8(0, MeetMediaFrames.#version);
        view.setUint8(
            1,
            (part.key ? MeetMediaFrames.#key : 0) |
                (part.droppable ? MeetMediaFrames.#droppable : 0) |
                (part.last ? MeetMediaFrames.#last : 0),
        );
        view.setUint16(2, part.track);
        view.setUint32(4, part.sequence);
        view.setUint32(8, Math.floor(part.time / 0x1_0000_0000));
        view.setUint32(12, part.time % 0x1_0000_0000);
        view.setUint16(16, part.part);
        message.set(part.data, headerBytes);
        return message;
    }

    /** Reads one message without copying its data. Undefined when it is not one. */
    public static read(message: Uint8Array): MeetMediaPart | undefined {
        const { headerBytes }: typeof MeetMediaFrames = MeetMediaFrames;
        if (
            message.byteLength <= headerBytes ||
            message.byteLength > headerBytes + MEET_MEDIA.partBytes
        ) {
            return undefined;
        }
        const view: DataView = new DataView(message.buffer, message.byteOffset, headerBytes);
        const flags: number = view.getUint8(1);
        const time: number = view.getUint32(8) * 0x1_0000_0000 + view.getUint32(12);
        if (
            view.getUint8(0) !== MeetMediaFrames.#version ||
            flags > 7 ||
            view.getUint16(18) !== 0 ||
            !Number.isSafeInteger(time)
        ) {
            return undefined;
        }
        return {
            track: view.getUint16(2),
            sequence: view.getUint32(4),
            time,
            key: (flags & MeetMediaFrames.#key) !== 0,
            droppable: (flags & MeetMediaFrames.#droppable) !== 0,
            last: (flags & MeetMediaFrames.#last) !== 0,
            part: view.getUint16(16),
            data: message.subarray(headerBytes),
        };
    }
}

/** Puts the parts of one track together again. */
export class MeetMediaJoiner {
    #parts: MeetMediaPart[] = [];
    #bytes: number = 0;

    /**
     * Takes the next part. Gives the frame when it is complete. A frame whose rest did not come, or that
     * is too big, is thrown away.
     */
    public take(part: MeetMediaPart): MeetMediaFrame | undefined {
        const first: MeetMediaPart | undefined = this.#parts[0];
        if (
            part.part !== this.#parts.length ||
            (first?.sequence ?? part.sequence) !== part.sequence
        ) {
            this.#clear();
            if (part.part !== 0) {
                return undefined;
            }
        }
        this.#bytes += part.data.byteLength;
        if (this.#bytes > MEET_MEDIA.pictureBytes) {
            this.#clear();
            return undefined;
        }
        this.#parts.push(part);
        if (!part.last) {
            return undefined;
        }
        const data: Uint8Array = this.#parts.length === 1 ? part.data : this.#join();
        const { track, sequence, time, key, droppable }: MeetMediaPart = part;
        this.#clear();
        return { track, sequence, time, key, droppable, data };
    }

    #join(): Uint8Array {
        const data: Uint8Array = new Uint8Array(this.#bytes);
        let at: number = 0;
        for (const { data: piece } of this.#parts) {
            data.set(piece, at);
            at += piece.byteLength;
        }
        return data;
    }

    #clear(): void {
        this.#parts = [];
        this.#bytes = 0;
    }
}

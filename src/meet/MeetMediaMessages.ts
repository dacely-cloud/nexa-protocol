// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { MEET_MEDIA } from './MeetMediaLimits.js';
import type { MeetMediaLane, MeetMediaRequest, MeetTrackSource } from './MeetMediaTypes.js';
import type { MeetVideoCodec } from './MeetTypes.js';

type Fields = Readonly<Record<string, unknown>>;
type Check = (value: unknown) => boolean;
/** The fields of an object, and whether they have to be there. */
type Shape = Readonly<Record<string, readonly [Check, boolean]>>;
type Kinds = Readonly<Record<MeetMediaRequest['kind'], Shape>>;

/** Reads what a client says on a media socket. It is hostile until it is read. */
export class MeetMediaMessages {
    static readonly #lanes: readonly MeetMediaLane[] = ['sound', 'picture'];
    static readonly #sources: readonly MeetTrackSource[] = [
        'microphone',
        'screenSound',
        'camera',
        'screen',
    ];
    static readonly #codecs: readonly MeetVideoCodec[] = ['h264', 'h265', 'vp8', 'vp9', 'av1'];

    /** The fields of a format of sound, and whether they have to be there. */
    static readonly #sound: Shape = {
        codec: [MeetMediaMessages.#text(/^opus$/u), true],
        bitrate: [MeetMediaMessages.#whole(1, 200_000_000), true],
        channels: [MeetMediaMessages.#whole(1, 2), false],
    };
    static readonly #picture: Shape = {
        codec: [MeetMediaMessages.#text(/^[\w.-]{1,64}$/u), true],
        description: [MeetMediaMessages.#text(/^[A-Za-z0-9+/]{1,512}={0,2}$/u), false],
        bitrate: [MeetMediaMessages.#whole(1, 200_000_000), true],
        width: [MeetMediaMessages.#whole(1, 8_192), false],
        height: [MeetMediaMessages.#whole(1, 8_192), false],
        frameRate: [MeetMediaMessages.#whole(1, 240), false],
    };

    static readonly #kinds: Kinds = {
        hello: {
            key: [MeetMediaMessages.#text(/^[\w-]{20,200}$/u), true],
            lane: [MeetMediaMessages.#one(MeetMediaMessages.#lanes), true],
            receives: [
                MeetMediaMessages.#list(MeetMediaMessages.#one(MeetMediaMessages.#codecs), 0, 5),
                false,
            ],
        },
        publish: {
            ref: [MeetMediaMessages.#whole(0, 255), true],
            source: [MeetMediaMessages.#one(MeetMediaMessages.#sources), true],
            layers: [
                MeetMediaMessages.#layers(MeetMediaMessages.#picture, MEET_MEDIA.layers),
                true,
            ],
        },
        configure: {
            track: [MeetMediaMessages.#whole(0, 65_535), true],
            ...MeetMediaMessages.#picture,
        },
        unpublish: { ref: [MeetMediaMessages.#whole(0, 255), true] },
        mute: {
            source: [MeetMediaMessages.#one(MeetMediaMessages.#sources), true],
            muted: [(value: unknown): boolean => typeof value === 'boolean', true],
        },
        watch: {
            tracks: [MeetMediaMessages.#list(MeetMediaMessages.#whole(0, 65_535), 0, 1_000), true],
        },
        keyframe: { track: [MeetMediaMessages.#whole(0, 65_535), true] },
        got: { bytes: [MeetMediaMessages.#whole(0, Number.MAX_SAFE_INTEGER), true] },
        ping: { at: [(value: unknown): boolean => Number.isFinite(value), true] },
    };

    /** What is different on a sound socket: one layer, and nothing that only pictures have. */
    static readonly #soundKinds: Kinds = {
        ...MeetMediaMessages.#kinds,
        publish: {
            ...MeetMediaMessages.#kinds.publish,
            layers: [MeetMediaMessages.#layers(MeetMediaMessages.#sound, 1), true],
        },
        configure: {
            track: [MeetMediaMessages.#whole(0, 65_535), true],
            ...MeetMediaMessages.#sound,
        },
    };

    /**
     * The message in `text`, or undefined when it is none.
     *
     * @param lane - Of the socket it came on. Undefined before the hello.
     */
    public static request(
        text: string,
        lane: MeetMediaLane | undefined,
    ): MeetMediaRequest | undefined {
        if (text.length > MEET_MEDIA.controlCharacters) {
            return undefined;
        }
        try {
            const value: unknown = JSON.parse(text);
            const kinds: Kinds =
                lane === 'sound' ? MeetMediaMessages.#soundKinds : MeetMediaMessages.#kinds;
            return MeetMediaMessages.#request(value, kinds) ? value : undefined;
        } catch {
            /** Not JSON is no message either. */
            return undefined;
        }
    }

    static #request(value: unknown, kinds: Kinds): value is MeetMediaRequest {
        if (!MeetMediaMessages.#fields(value)) {
            return false;
        }
        const { kind, ...fields }: Fields = value;
        return (
            typeof kind === 'string' &&
            Object.hasOwn(kinds, kind) &&
            MeetMediaMessages.#fits(fields, kinds[kind as MeetMediaRequest['kind']])
        );
    }

    static #layers(format: Shape, most: number): Check {
        const layer: Shape = { layer: [MeetMediaMessages.#whole(0, most - 1), true], ...format };
        return (value: unknown): boolean =>
            Array.isArray(value) &&
            value.length > 0 &&
            value.length <= most &&
            new Set(
                value.map((one: unknown): unknown =>
                    MeetMediaMessages.#fields(one) ? one['layer'] : undefined,
                ),
            ).size === value.length &&
            value.every(
                (one: unknown): boolean =>
                    MeetMediaMessages.#fields(one) && MeetMediaMessages.#fits(one, layer),
            );
    }

    /** Whether exactly the known fields are there and right. */
    static #fits(fields: Fields, known: Shape): boolean {
        return (
            Object.keys(fields).every((name: string): boolean => Object.hasOwn(known, name)) &&
            Object.entries(known).every(([name, [check, needed]]): boolean =>
                Object.hasOwn(fields, name) ? check(fields[name]) : !needed,
            )
        );
    }

    static #fields(value: unknown): value is Fields {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    }

    static #whole(least: number, most: number): Check {
        return (value: unknown): boolean =>
            typeof value === 'number' &&
            Number.isSafeInteger(value) &&
            value >= least &&
            value <= most;
    }

    static #text(shape: RegExp): Check {
        return (value: unknown): boolean => typeof value === 'string' && shape.test(value);
    }

    static #one(values: readonly string[]): Check {
        return (value: unknown): boolean => typeof value === 'string' && values.includes(value);
    }

    static #list(each: Check, least: number, most: number): Check {
        return (value: unknown): boolean =>
            Array.isArray(value) &&
            value.length >= least &&
            value.length <= most &&
            value.every(each);
    }
}

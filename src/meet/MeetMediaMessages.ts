// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { MEET_MEDIA } from './MeetMediaLimits.js';
import type {
    MeetMediaFormat,
    MeetMediaLane,
    MeetMediaLayer,
    MeetMediaRequest,
    MeetTrackSource,
} from './MeetMediaTypes.js';
import type { MeetVideoCodec } from './MeetTypes.js';

type Fields = Readonly<Record<string, unknown>>;
type Check = (value: unknown) => boolean;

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

    /** The fields of a format, and whether they have to be there. */
    static readonly #format: Readonly<Record<keyof MeetMediaFormat, readonly [Check, boolean]>> = {
        codec: [MeetMediaMessages.#text(/^[\w.-]{1,64}$/u), true],
        description: [MeetMediaMessages.#text(/^[A-Za-z0-9+/]{1,5464}={0,2}$/u), false],
        bitrate: [MeetMediaMessages.#whole(1, 200_000_000), true],
        width: [MeetMediaMessages.#whole(1, 8_192), false],
        height: [MeetMediaMessages.#whole(1, 8_192), false],
        frameRate: [MeetMediaMessages.#whole(1, 240), false],
        channels: [MeetMediaMessages.#whole(1, 2), false],
    };

    static readonly #known: Readonly<
        Record<MeetMediaRequest['kind'], Readonly<Record<string, readonly [Check, boolean]>>>
    > = {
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
            layers: [MeetMediaMessages.#layers, true],
        },
        configure: {
            track: [MeetMediaMessages.#whole(0, 65_535), true],
            ...MeetMediaMessages.#format,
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

    /** The message in `text`, or undefined when it is none. */
    public static request(text: string): MeetMediaRequest | undefined {
        if (text.length > MEET_MEDIA.controlCharacters) {
            return undefined;
        }
        try {
            const value: unknown = JSON.parse(text);
            return MeetMediaMessages.#request(value) ? value : undefined;
        } catch {
            /** Not JSON is no message either. */
            return undefined;
        }
    }

    static #request(value: unknown): value is MeetMediaRequest {
        if (!MeetMediaMessages.#fields(value)) {
            return false;
        }
        const { kind, ...fields }: Fields = value;
        return (
            typeof kind === 'string' &&
            Object.hasOwn(MeetMediaMessages.#known, kind) &&
            MeetMediaMessages.#fits(
                fields,
                MeetMediaMessages.#known[kind as MeetMediaRequest['kind']],
            )
        );
    }

    static #layers(value: unknown): value is readonly MeetMediaLayer[] {
        return (
            Array.isArray(value) &&
            value.length > 0 &&
            value.length <= MEET_MEDIA.layers &&
            new Set(
                value.map((one: unknown): unknown =>
                    MeetMediaMessages.#fields(one) ? one['layer'] : undefined,
                ),
            ).size === value.length &&
            value.every(
                (one: unknown): boolean =>
                    MeetMediaMessages.#fields(one) &&
                    MeetMediaMessages.#fits(one, {
                        layer: [MeetMediaMessages.#whole(0, MEET_MEDIA.layers - 1), true],
                        ...MeetMediaMessages.#format,
                    }),
            )
        );
    }

    /** Whether exactly the known fields are there and right. */
    static #fits(
        fields: Fields,
        known: Readonly<Record<string, readonly [Check, boolean]>>,
    ): boolean {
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

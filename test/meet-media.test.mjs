// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MeetMediaFrames, MeetMediaJoiner } from '../dist/meet/MeetMediaFrames.js';
import { MEET_MEDIA } from '../dist/meet/MeetMediaLimits.js';
import { MeetMediaMessages } from '../dist/meet/MeetMediaMessages.js';

const frame = (bytes, sequence = 7) => ({
    track: 65_535,
    sequence,
    time: 1_766_500_000_000_123,
    key: true,
    droppable: false,
    data: Uint8Array.from({ length: bytes }, (_none, index) => index % 251),
});
const says = (value, lane) => MeetMediaMessages.request(JSON.stringify(value), lane);

test('a frame comes back whole after its parts', () => {
    for (const bytes of [1, MEET_MEDIA.partBytes, MEET_MEDIA.partBytes + 1, 1_000_000]) {
        const joiner = new MeetMediaJoiner();
        const whole = MeetMediaFrames.split(frame(bytes))
            .map((message) => joiner.take(MeetMediaFrames.read(message)))
            .filter((one) => one !== undefined);
        assert.deepEqual(whole, [frame(bytes)]);
    }
});

test('an unfinished frame gives way to a newer one', () => {
    const joiner = new MeetMediaJoiner();
    const parts = MeetMediaFrames.split(frame(200_000)).map(MeetMediaFrames.read);
    assert.equal(joiner.take(parts[0]), undefined);
    assert.deepEqual(
        joiner.take(MeetMediaFrames.read(MeetMediaFrames.split(frame(5, 8))[0])),
        frame(5, 8),
    );
    assert.equal(joiner.take(parts[1]), undefined);
    assert.equal(joiner.take(parts.at(-1)), undefined);
});

test('a joined frame is bounded', () => {
    const joiner = new MeetMediaJoiner();
    const parts = MeetMediaFrames.split(frame(MEET_MEDIA.pictureBytes + 1));
    assert.ok(parts.every((part) => joiner.take(MeetMediaFrames.read(part)) === undefined));
});

test('a wrong binary message is none', () => {
    const [good] = MeetMediaFrames.split(frame(10));
    for (const [at, value] of [
        [0, 2],
        [1, 8],
        [19, 1],
        [8, 255],
    ]) {
        const bad = good.slice();
        bad[at] = value;
        assert.equal(MeetMediaFrames.read(bad), undefined);
    }
    assert.equal(MeetMediaFrames.read(good.subarray(0, 20)), undefined);
    assert.equal(MeetMediaFrames.read(new Uint8Array(20 + MEET_MEDIA.partBytes + 1)), undefined);
});

test('control messages have known fields only', () => {
    const layer = { layer: 0, codec: 'avc1.42E01F', bitrate: 200_000, width: 320, height: 180 };
    const publish = { kind: 'publish', ref: 1, source: 'camera', layers: [layer] };
    assert.deepEqual(says(publish), publish);
    assert.equal(says({ ...publish, layers: [layer, layer] }), undefined);
    assert.equal(says({ ...publish, layers: [] }), undefined);
    assert.equal(says({ ...publish, layers: [{ ...layer, track: 4 }] }), undefined);
    assert.equal(says({ ...publish, participantId: 'other' }), undefined);
    assert.ok(says({ kind: 'hello', key: 'k'.repeat(43), lane: 'picture', receives: ['av1'] }));
    assert.equal(says({ kind: 'hello', key: 'k'.repeat(43), lane: 'chat' }), undefined);
    assert.ok(says({ kind: 'watch', tracks: [] }));
    assert.equal(says({ kind: 'watch', tracks: [70_000] }), undefined);
    assert.equal(says({ kind: 'got', bytes: -1 }), undefined);
    assert.equal(says({ kind: 'constructor' }), undefined);
    assert.equal(says({ kind: '__proto__' }), undefined);
    assert.equal(says([]), undefined);
    assert.equal(MeetMediaMessages.request('{', undefined), undefined);
    assert.equal(MeetMediaMessages.request(' '.repeat(65_537)), undefined);
});

test('sound has one plain layer', () => {
    const opus = { codec: 'opus', bitrate: 32_000, channels: 2 };
    const layer = { layer: 0, ...opus };
    const publish = { kind: 'publish', ref: 1, source: 'microphone', layers: [layer] };
    const configure = { kind: 'configure', track: 3, ...opus };
    assert.deepEqual(says(publish, 'sound'), publish);
    assert.deepEqual(says(configure, 'sound'), configure);
    for (const more of [{ description: 'AAAA' }, { width: 320 }, { codec: 'x'.repeat(64) }]) {
        assert.equal(says({ ...publish, layers: [{ ...layer, ...more }] }, 'sound'), undefined);
        assert.equal(says({ ...configure, ...more }, 'sound'), undefined);
    }
    const second = { ...layer, layer: 1 };
    assert.equal(says({ ...publish, layers: [layer, second] }, 'sound'), undefined);
    assert.equal(says({ ...publish, layers: [second] }, 'sound'), undefined);
});

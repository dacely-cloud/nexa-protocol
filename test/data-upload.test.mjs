// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DataUploadFrame } from '../dist/analytics/DataUploadFrame.js';
import { DATA_UPLOAD } from '../dist/analytics/DataUploadLimits.js';
import { dataUploadAnswer, dataUploadHead } from '../dist/schema/Validators.js';

const context = {
    sessionId: 'chat',
    selectionRevision: 'a'.repeat(64),
    ownerSha256: 'b'.repeat(64),
};
const head = (change = {}) => ({
    pass: 'p'.repeat(64),
    requestId: 'file-1',
    target: { create: 'chat-1' },
    filename: 'Grüße.txt',
    byteLength: '3',
    offset: '0',
    ...change,
});
const prefix = (length) => {
    const bytes = new Uint8Array(4);
    new DataView(bytes.buffer).setUint32(0, length);
    return bytes;
};

test('a head comes back as it was sent, also from the middle of a larger buffer', () => {
    for (const target of [{ create: 'chat-1' }, { context }]) {
        const frame = DataUploadFrame.begin(head({ target }));
        const received = new Uint8Array(frame.byteLength + 9);
        received.set(frame, 5);
        const body = received.subarray(5);
        const length = DataUploadFrame.headLength(body);
        assert.equal(length, frame.byteLength - DataUploadFrame.prefixBytes);
        assert.deepEqual(DataUploadFrame.head(body.subarray(4, 4 + length)), head({ target }));
    }
});

test('a length no head may have is refused before anything is read', () => {
    assert.equal(DataUploadFrame.headLength(new Uint8Array(3)), undefined);
    assert.equal(DataUploadFrame.headLength(prefix(0)), undefined);
    assert.equal(DataUploadFrame.headLength(prefix(DATA_UPLOAD.headBytes)), DATA_UPLOAD.headBytes);
    assert.equal(DataUploadFrame.headLength(prefix(DATA_UPLOAD.headBytes + 1)), undefined);
    assert.equal(DataUploadFrame.headLength(prefix(0xff_ff_ff_ff)), undefined);
});

test('bytes that are not a head are refused', () => {
    const text = (value) => new TextEncoder().encode(value);
    for (const bytes of [
        new Uint8Array([0xff, 0xfe]),
        text('{'),
        text('null'),
        text(JSON.stringify(head({ more: true }))),
        text(JSON.stringify(head({ pass: 'short' }))),
        text(JSON.stringify(head({ requestId: '../x' }))),
        text(JSON.stringify(head({ target: {} }))),
        text(JSON.stringify(head({ target: { create: 'chat-1', context } }))),
        text(JSON.stringify(head({ filename: '' }))),
        text(JSON.stringify(head({ filename: 'x'.repeat(121) }))),
        text(JSON.stringify(head({ byteLength: '-1' }))),
        text(JSON.stringify(head({ offset: 0 }))),
    ]) {
        assert.equal(DataUploadFrame.head(bytes), undefined);
    }
});

test('a head larger than a request may have is not sent', () => {
    const sessionId = '\u0001'.repeat(1024);
    const large = head({ target: { context: { ...context, sessionId: sessionId + sessionId } } });
    assert.equal(dataUploadHead(large), false);
    assert.throws(() => DataUploadFrame.begin(large), RangeError);
});

test('an answer says that bytes are missing, that the file is there, or that a choice is needed', () => {
    const file = {
        id: '01234567-89ab-4cde-8f01-23456789abcd',
        filename: 'a.txt',
        byteLength: '3',
        context,
        offset: '3',
        state: 'complete',
        path: '/workspace/a.txt',
        sha256: 'c'.repeat(64),
    };
    assert.ok(dataUploadAnswer({ state: 'receiving', offset: '0' }));
    assert.ok(dataUploadAnswer({ state: 'ready', file }));
    assert.ok(
        dataUploadAnswer({ state: 'choose-target', target: { kind: 'unselected', context } }),
    );
    assert.equal(dataUploadAnswer({ state: 'ready' }), false);
    assert.equal(
        dataUploadAnswer({ state: 'ready', file: { ...file, state: 'receiving' } }),
        false,
    );
    assert.equal(dataUploadAnswer({ state: 'receiving', offset: '0', file }), false);
});

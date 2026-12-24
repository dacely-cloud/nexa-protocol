// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    meetChatSendParams,
    meetCreateParams,
    meetJoinParams,
    meetNexaSetParams,
    meetPlayerAddParams,
    meetPlayerGoParams,
    meetPlayerMoveParams,
    meetPlayerReportParams,
    meetPlayerSetParams,
    meetPreviewParams,
    meetSilenceParams,
} from '../dist/schema/Validators.js';

const invite = 'A'.repeat(22);

test('a meeting is created with known settings only', () => {
    assert.equal(meetCreateParams({ name: 'Weekly' }), true);
    assert.equal(meetCreateParams({ name: 'Weekly', settings: { waitingRoom: true } }), true);
    assert.equal(meetCreateParams({ name: '' }), false);
    assert.equal(meetCreateParams({ name: 'x', settings: { host: 'me' } }), false);
    assert.equal(meetCreateParams({ name: 'x', settings: { retention: 'century' } }), false);
    assert.equal(meetCreateParams({ name: 'x', settings: { play: 'host' } }), true);
    assert.equal(meetCreateParams({ name: 'x', settings: { play: 'nobody' } }), false);
});

test('an invite has one exact form', () => {
    assert.equal(meetPreviewParams({ invite }), true);
    assert.equal(meetPreviewParams({ invite: 'short' }), false);
    assert.equal(meetPreviewParams({ meetingId: 'm' }), true);
    assert.equal(meetPreviewParams({ meetingId: '' }), false);
    assert.equal(meetJoinParams({ invite, name: 'Ana' }), true);
    assert.equal(meetJoinParams({ invite, role: 'host' }), false);
    assert.equal(meetJoinParams({ invite, decodes: ['h264', 'av1'] }), true);
    assert.equal(meetJoinParams({ invite, decodes: ['mpeg2'] }), false);
    assert.equal(meetJoinParams({ invite, decodes: Array(6).fill('vp9') }), false);
});

test('messages, silencing and Nexa are bounded', () => {
    const meetingId = 'm';
    assert.equal(meetChatSendParams({ meetingId, text: 'Hi', clientId: 'a' }), true);
    assert.equal(meetChatSendParams({ meetingId, text: 'x'.repeat(4001), clientId: 'a' }), false);
    assert.equal(meetSilenceParams({ meetingId, participantId: 'p', source: 'screen' }), true);
    assert.equal(meetSilenceParams({ meetingId, participantId: 'p', source: 'files' }), false);
    assert.equal(meetNexaSetParams({ meetingId, mode: 'called' }), true);
    assert.equal(meetNexaSetParams({ meetingId, mode: 'shout' }), false);
});

test('only a video id, or a file by its name, goes into the queue', () => {
    const add = (source) => meetPlayerAddParams({ meetingId: 'm', source });
    assert.equal(add({ kind: 'youtube', videoId: 'dQw4w9WgXcQ' }), true);
    assert.equal(add({ kind: 'youtube', videoId: 'dQw4w9WgXcQ', start: 42.5 }), true);
    assert.equal(add({ kind: 'youtube', videoId: 'dQw4w9WgXc' }), false);
    assert.equal(add({ kind: 'youtube', videoId: 'dQw4w9WgX"Q' }), false);
    assert.equal(add({ kind: 'youtube', videoId: 'dQw4w9WgXcQ', start: -1 }), false);
    assert.equal(add({ kind: 'youtube', videoId: 'dQw4w9WgXcQ', title: 'Mine' }), false);
    assert.equal(add({ kind: 'link', address: 'https://example.com/a.mp3' }), false);
    assert.equal(add({ kind: 'file', media: 'audio', title: 'Song', duration: 180 }), true);
    assert.equal(add({ kind: 'file', media: 'audio', title: '', duration: 180 }), false);
    assert.equal(add({ kind: 'file', media: 'picture', title: 'x', duration: 1 }), false);
    assert.equal(add({ kind: 'file', media: 'video', title: 'x', duration: 86_401 }), false);
});

test('orders to the player are bounded', () => {
    const track = { meetingId: 'm', trackId: 't' };
    assert.equal(meetPlayerSetParams({ ...track, playing: false }), true);
    assert.equal(meetPlayerSetParams({ ...track, position: 12.25 }), true);
    assert.equal(meetPlayerSetParams({ ...track, position: -1 }), false);
    assert.equal(meetPlayerSetParams({ ...track, position: 1e9 }), false);
    assert.equal(meetPlayerSetParams({ meetingId: 'm', playing: true }), false);
    assert.equal(meetPlayerGoParams({ meetingId: 'm', from: 't' }), true);
    assert.equal(meetPlayerGoParams({ meetingId: 'm', to: 't' }), false);
    assert.equal(meetPlayerMoveParams({ ...track, before: 'u' }), true);
    assert.equal(meetPlayerMoveParams({ ...track, before: '' }), false);
    assert.equal(meetPlayerReportParams({ ...track, at: 5, outcome: 'finished' }), true);
    assert.equal(meetPlayerReportParams({ ...track, at: 5, outcome: 'skipped' }), false);
});

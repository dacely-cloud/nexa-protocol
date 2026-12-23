// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    meetChatSendParams,
    meetCreateParams,
    meetJoinParams,
    meetNexaSetParams,
    meetNexaTrustParams,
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
    assert.equal(meetNexaTrustParams({ meetingId, participantIds: [''] }), false);
});

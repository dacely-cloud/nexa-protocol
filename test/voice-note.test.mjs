// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VoiceNoteLimits } from '../dist/gateway/VoiceNoteLimits.js';
import { Base64 } from '../dist/media/Base64.js';
import { agentStreamResult, sessionMessage, historyRecord } from '../dist/schema/Validators.js';

test('voice receipts use the same bounds on acceptance, broadcast and replay', () => {
    const note = {
        attachmentId: 'db842b3a-172c-4b35-8f8a-53a5f24b46fa',
        durationMs: 20,
        byteLength: 1324,
        waveform: Array(64).fill(0.25),
        transcript: 'Eh, umm, hi.',
    };
    function check(fields, valid) {
        const data = {
            at: 1,
            role: 'user',
            principalId: 'user',
            text: note.transcript,
            sessionId: 'session',
            ...fields,
        };
        assert.equal(agentStreamResult({ runId: 'run', streamId: 'stream', ...fields }), valid);
        assert.equal(sessionMessage(data), valid);
        assert.equal(historyRecord({ id: 'id', at: 1, kind: 'input', data }), valid);
    }
    check({}, true);
    check({ voiceNote: note }, true);
    check({ voiceNote: { ...note, durationMs: 30_000, byteLength: 1_920_044 } }, true);
    const maximum = { ...note, durationMs: 600_000, byteLength: 38_400_044 };
    assert.equal(VoiceNoteLimits.maxSeconds * 1000, maximum.durationMs);
    assert.equal(VoiceNoteLimits.maxBytes, maximum.byteLength);
    check({ voiceNote: maximum }, true);
    for (const invalid of [
        { transcript: '' },
        { transcript: 'x'.repeat(65_537) },
        { attachmentId: '../file' },
        { waveform: Array(65).fill(0.1) },
        { waveform: Array(64).fill(1.1) },
        { durationMs: maximum.durationMs + 1 },
        { byteLength: 1323 },
        { byteLength: maximum.byteLength + 1 },
    ]) {
        check({ voiceNote: { ...note, ...invalid } }, false);
    }
});

test('binary carrier validation allows only base64 characters with terminal padding', () => {
    for (const value of ['', 'AAAA', 'YQ==', 'QUI=', 'A+/0', 'A'.repeat(2_560_060)]) {
        assert.equal(Base64.valid(value), true);
    }
    for (const value of [
        'A',
        'AB',
        'AAA',
        '===A',
        'A===',
        '=AAA',
        'AA=A',
        'A'.repeat(8192) + ' A==',
    ]) {
        assert.equal(Base64.valid(value), false);
    }
    for (let code = 0; code <= 0xffff; code++) {
        const char = String.fromCharCode(code);
        assert.equal(Base64.valid('A' + char + 'AA'), /^[a-zA-Z0-9+/]$/u.test(char));
    }
});

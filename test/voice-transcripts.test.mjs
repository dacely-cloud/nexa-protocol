// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    voiceCallsDeleteParams,
    voiceCallsExportParams,
    voiceCallsListParams,
    voiceCallsReadParams,
    voiceCallsReadResult,
} from '../dist/schema/Validators.js';

test('requests for past voice calls are bounded', () => {
    assert.equal(voiceCallsListParams({}), true);
    assert.equal(voiceCallsListParams({ query: 'hôtel', before: 1, limit: 100 }), true);
    assert.equal(voiceCallsListParams({ limit: 101 }), false);
    assert.equal(voiceCallsListParams({ query: '' }), false);
    assert.equal(voiceCallsListParams({ owner: 'someone' }), false);
    assert.equal(voiceCallsReadParams({ callId: 'call', after: 4 }), true);
    assert.equal(voiceCallsReadParams({ callId: 'call', after: 0.5 }), false);
    assert.equal(voiceCallsReadParams({}), false);
    assert.equal(voiceCallsExportParams({ callId: 'call', format: 'text' }), true);
    assert.equal(voiceCallsExportParams({ callId: 'call', format: 'pdf' }), false);
    assert.equal(voiceCallsDeleteParams({ callId: 'call' }), true);
    assert.equal(voiceCallsDeleteParams({ callId: '' }), false);
});

test('a read call carries words and steps', () => {
    const call = {
        callId: 'c',
        surface: 'web',
        form: 'phone',
        mode: 'call',
        startedAt: 1,
        updatedAt: 2,
        opening: 'Hi',
    };
    const lines = [
        { seq: 0, at: 1, speaker: 'caller', words: 'Hi' },
        {
            seq: 1,
            at: 2,
            speaker: 'step',
            words: '',
            step: { step: 'send', ok: true, target: 'nexa' },
        },
    ];
    assert.equal(voiceCallsReadResult({ call, lines, more: false }), true);
    assert.equal(
        voiceCallsReadResult({ call, lines: [{ ...lines[0], speaker: 'other' }], more: false }),
        false,
    );
});

// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { methodValidators } from '../dist/schema/MethodValidators.js';
import { historyRecord, sessionMessage, turnEvent } from '../dist/schema/Validators.js';

test('the same steering receipt is valid on acceptance, live input, consumption and replay', () => {
    function check(input, consumed, expected) {
        const message = {
            sessionId: 'session',
            streamId: 'stream',
            role: 'user',
            text: 'Use the new attachment',
            principalId: 'user',
            at: 1,
            ...input,
        };
        const event = {
            sessionId: 'session',
            streamId: 'stream',
            event: { type: 'status', status: 'steering-consumed', ...consumed },
        };
        assert.equal(
            methodValidators['agent.steer'].result({ accepted: true, ...input }),
            expected,
        );
        assert.equal(sessionMessage(message), expected);
        assert.equal(historyRecord({ kind: 'input', id: 'input', at: 1, data: message }), expected);
        assert.equal(turnEvent(event), expected);
        assert.equal(historyRecord({ kind: 'event', id: 'event', at: 2, data: event }), expected);
    }
    const id = 'c0418996-2691-4e7e-9818-58a902d56b1b';
    check({}, {}, true);
    check({ inputId: id }, { steeringInputId: id }, true);
    check({ inputId: id.toUpperCase() }, { steeringInputId: id.toUpperCase() }, true);
    for (const invalid of [
        null,
        false,
        1,
        {},
        [],
        '',
        id.slice(1),
        id + 'a',
        id.replace('-', 'a'),
        id.replace('c', 'g'),
        id.replace('c', 'ƈ'),
    ]) {
        check({ inputId: invalid }, { steeringInputId: invalid }, false);
    }
    assert.equal(methodValidators['agent.steer'].result({ accepted: false }), true);
    assert.equal(methodValidators['agent.steer'].result({ inputId: id }), false);
    assert.equal(
        turnEvent({ streamId: 'stream', event: { type: 'status', status: 'working' } }),
        true,
    );
});

// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { historyRecord, turnEvent } from '../dist/schema/Validators.js';

test('live tool completions and replay accept absent or complete timing breakdowns', () => {
    const measured = { preparationMs: 7, queueMs: 71979, executionMs: 1463 };
    function check(timing, expected) {
        const outcome = {
            call: { id: 'call', name: 'read_file', input: {} },
            result: { status: 'ok', content: 'done' },
            durationMs: 73450,
            ...(timing === undefined ? {} : { timing }),
        };
        const data = { streamId: 'stream', event: { type: 'tool-finish', outcome } };
        assert.equal(turnEvent(data), expected);
        assert.equal(historyRecord({ kind: 'event', id: 'event', at: 2, data }), expected);
    }
    check(undefined, true);
    check(measured, true);
    check({ preparationMs: 0, queueMs: 0 }, false);
    check({ ...measured, queueMs: -1 }, false);
    check({ ...measured, executionMs: 2.5 }, false);
    check({ ...measured, preparationMs: '7' }, false);
    check({ ...measured, queueMs: Number.MAX_SAFE_INTEGER + 1 }, false);
});

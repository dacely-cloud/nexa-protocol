// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SchemaValidator } from '../dist/schema/Schema.js';
import { schema } from '../dist/schema/SchemaData.js';
import { historyRecord, turnEvent } from '../dist/schema/Validators.js';

const nodes = new SchemaValidator(schema);

/** The three places that say how a finished subtask stands: `unchecked` is `true` or absent. */
const places = {
    'a plan': (mark) => ({
        kind: 'plan',
        pattern: 'fan-out',
        summary: 'Two parts beside each other.',
        subtasks: [{ id: 'report', title: 'Report', dependsOn: [], state: 'passed', ...mark }],
    }),
    'an agent': (mark) => ({
        kind: 'agent',
        parentId: 'lead',
        title: 'Report',
        goal: 'Write the quarterly report.',
        state: 'done',
        switches: 0,
        activity: 'Reported, not checked.',
        ...mark,
    }),
};

for (const [place, update] of Object.entries(places)) {
    test(`${place} may say that nothing checked a finished part, live and in the history`, () => {
        const check = (mark, expected) => {
            const data = {
                streamId: 'stream',
                event: {
                    type: 'maestro',
                    runId: 'run',
                    agentId: 'lead',
                    at: '1767096000000',
                    update: update(mark),
                },
            };
            assert.equal(turnEvent(data), expected);
            assert.equal(historyRecord({ kind: 'event', id: 'event', at: 2, data }), expected);
        };
        check({}, true);
        check({ unchecked: true }, true);
        check({ unchecked: false }, false);
        check({ unchecked: 'yes' }, false);
    });
}

test('a card of the board may say it as well', () => {
    const card = {
        id: 'report',
        level: 'story',
        parentId: 'run',
        title: 'Report',
        goal: 'Write the quarterly report.',
        dependsOn: [],
        state: 'passed',
        status: 'done',
        agentIds: [],
        checks: [],
        checkCount: 0,
        routes: [],
        routeCount: 0,
        actions: [],
        channelCount: 0,
    };
    const accepts = (mark) =>
        nodes.validate('#/definitions/AgileMaestroNode', { ...card, ...mark });
    assert.equal(accepts({}), true);
    assert.equal(accepts({ unchecked: true }), true);
    assert.equal(accepts({ unchecked: false }), false);
});

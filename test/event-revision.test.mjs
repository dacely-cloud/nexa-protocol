// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { eventKinds, EventRevision } from '../dist/gateway/EventRevision.js';
import * as current from '../dist/schema/Validators.js';
import { schema } from '../dist/schema/SchemaData.js';
import { checkEventDecisions, eventFingerprints } from '../script/EventFingerprints.mjs';
import { EventSamples } from '../script/EventSamples.mjs';

/** The commit whose reader every client has that names no revision. */
const FIRST_READER = '8655b242fffe00441657d873c794f5a581d52837';

const EVENTS = [
    'challenge',
    'turnEvent',
    'toolSites',
    'turnEnd',
    'sessionMessage',
    'sessionHistory',
    'sessionPlanning',
    'approvalRequested',
    'approvalResolved',
    'changed',
    'voice',
    'meet',
    'environmentRequest',
];

const root = resolve(import.meta.dirname, '..');
/** Inside the package, so that the old build finds its installed dependencies. */
const directory = mkdtempSync(join(root, '.first-reader-'));
after(() => rmSync(directory, { recursive: true, force: true }));

const archive = execFileSync('git', ['archive', FIRST_READER, 'package.json', 'dist'], {
    cwd: root,
    maxBuffer: 256 * 1024 * 1024,
});
mkdirSync(directory, { recursive: true });
execFileSync('tar', ['-x', '-C', directory], { input: archive });
const first = await import(join(directory, 'dist/schema/Validators.js'));

/** Samples an older client is sent: kinds of later revisions never reach it. */
function reaches(root, sample) {
    const [event, kind] = {
        turnEvent: ['turn.event', sample.event?.type],
        voice: ['voice.event', sample.kind],
        meet: ['meet.event', sample.event?.kind],
        environmentRequest: ['environment.request', sample.operation?.kind],
    }[root] ?? [undefined, undefined];
    return event === undefined || eventKinds[event][kind].since === EventRevision.First;
}

for (const event of EVENTS) {
    test(`the first reader accepts everything ${event} may contain`, () => {
        let count = 0;
        for (const sample of new EventSamples(schema).of(event)) {
            const text = JSON.stringify(sample).slice(0, 400);
            assert.equal(current[event](sample), true, 'Not a valid sample: ' + text);
            if (!reaches(event, sample)) continue;
            count += 1;
            assert.equal(first[event](sample), true, 'The first reader refuses: ' + text);
        }
        assert.ok(count > 0);
    });
}

/** The schema with one definition changed. */
function changed(name, change) {
    const copy = structuredClone(schema);
    change(copy.definitions[name]);
    return copy;
}

const decisions = [{ revision: 1, reason: 'first', events: eventFingerprints(schema) }];

test('samples of a new kind, enum value, closed field and wider bound are refused by the first reader', () => {
    const changes = {
        kind: changed('WireTurnEvent', (union) =>
            union.anyOf.push({
                type: 'object',
                properties: { type: { type: 'string', const: 'invented' } },
                required: ['type'],
            }),
        ),
        value: changed('FinishReason', (choice) => choice.enum.push('invented')),
        field: changed('SafeguardFallbackEvent', (shape) => {
            shape.properties.invented = { type: 'string' };
        }),
        bound: changed('SafeguardFallbackEvent', (shape) => {
            shape.properties.remainingMessages.maximum += 1;
        }),
    };
    for (const [name, wider] of Object.entries(changes)) {
        const refused = ['turnEvent', 'turnEnd'].some((event) =>
            [...new EventSamples(wider).of(event)].some((sample) => !first[event](sample)),
        );
        assert.equal(refused, true, name);
        assert.throws(() => checkEventDecisions(wider, decisions, 1), /has changed/u, name);
    }
});

test('a changed event needs a decision, prose does not', () => {
    checkEventDecisions(schema, decisions, 1);
    checkEventDecisions(
        changed('SafeguardFallbackEvent', (shape) => {
            shape.description = 'Said differently';
        }),
        decisions,
        1,
    );
    assert.throws(() => checkEventDecisions(schema, decisions, 2), /ends at 1/u);
    assert.throws(() => checkEventDecisions(schema, [{ ...decisions[0], reason: ' ' }], 1));
});

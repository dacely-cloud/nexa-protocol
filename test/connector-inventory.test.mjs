// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ConnectorHostCapability } from 'nerva-connector-protocol/system/ConnectorHostCapability.js';
import { methodValidators } from '../dist/schema/MethodValidators.js';

/** One account page with a computer that reports the given capabilities. */
function page(hostCapabilities) {
    return {
        items: [
            {
                enrollment: {
                    id: 'conn_' + 'a'.repeat(64),
                    environmentId: 'env_connector_' + 'a'.repeat(64),
                    name: 'Workstation',
                    phase: 'enrolled-offline',
                    revision: '1',
                    issuedAtMs: '1',
                    expiresAtMs: '600001',
                    enrolledAtMs: '2',
                    revokedAtMs: null,
                },
                presence: 'online',
                trust: 'customer-reported',
                instructions: '',
                instructionsRevision: '0',
                host: null,
                receivedAtMs: '1780000000000',
                specification: {
                    observedAtMs: '1780000000000',
                    platform: 'linux',
                    architecture: 'x64',
                    osRelease: '6.17',
                    cpuModel: 'Test processor',
                    logicalCpuCount: 32,
                    totalMemoryBytes: '68719476736',
                    availableMemoryBytes: '34359738368',
                    gpuState: 'unavailable',
                    gpus: [],
                    hostCapabilities,
                },
            },
        ],
        next: null,
    };
}

const { result } = methodValidators['connectors.inventory'];

test('a linked computer may report every known connector capability', () => {
    assert.equal(result(page(Object.values(ConnectorHostCapability))), true);
    assert.equal(result(page(['file-download'])), true);
});

test('a capability of a newer connector never hides the linked computers', () => {
    assert.equal(result(page(['connector-0-1-99', 'something-new'])), true);
    assert.equal(result(page([1])), false);
});

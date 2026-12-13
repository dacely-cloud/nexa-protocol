// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { JsonStringBytes } from '../media/JsonStringBytes.js';
import { AttachedEnvironmentMcpLimit as Limit } from './AttachedEnvironmentTypes.js';

/** Accept an owner-defined server or tool name without control characters or normalization. */
export function attachedEnvironmentMcpName(value: unknown, maxChars: number): value is string {
    if (typeof value !== 'string' || value.length === 0 || value.length > maxChars) {
        return false;
    }
    for (let index: number = 0; index < value.length; index++) {
        const code: number = value.charCodeAt(index);
        if (code < 32 || code === 127) {
            return false;
        }
    }
    return true;
}

/** Remaining traversal budget for a single untrusted arguments or result object. */
class McpJsonMeasure {
    #nodes: number = 0;
    #bytes: number = 0;

    /** Rejects invalid, cyclic, deeply nested or oversize values before serializing them. */
    public measure(value: unknown): number | null {
        return typeof value === 'object' &&
            value !== null &&
            !Array.isArray(value) &&
            this.#visit(value, 0) &&
            this.#bytes <= Limit.JsonBytes
            ? this.#bytes
            : null;
    }

    #visit(value: unknown, depth: number): boolean {
        if (
            depth > Limit.JsonDepth ||
            ++this.#nodes > Limit.JsonNodes ||
            this.#bytes > Limit.JsonBytes
        ) {
            return false;
        }
        if (typeof value === 'string') {
            this.#bytes += JsonStringBytes.measure(value, Limit.JsonBytes - this.#bytes);
        } else if (typeof value === 'number') {
            if (
                !Number.isFinite(value) ||
                (Number.isInteger(value) && !Number.isSafeInteger(value))
            ) {
                return false;
            }
            this.#bytes += String(value).length;
        } else if (typeof value === 'boolean' || value === null) {
            this.#bytes += value === false ? 5 : 4;
        } else if (typeof value === 'object') {
            this.#bytes += 2;
            if (Array.isArray(value)) {
                if (value.length > Limit.JsonNodes - this.#nodes || 'toJSON' in value) {
                    return false;
                }
                this.#bytes += Math.max(0, value.length - 1);
                for (let index: number = 0; index < value.length; index++) {
                    const item: PropertyDescriptor | undefined = Object.getOwnPropertyDescriptor(
                        value,
                        index,
                    );
                    if (!this.#visit(item?.value, depth + 1)) {
                        return false;
                    }
                }
            } else {
                const prototype: unknown = Object.getPrototypeOf(value);
                if (prototype !== null && prototype !== Object.prototype) {
                    return false;
                }
                const hook: PropertyDescriptor | undefined = Object.getOwnPropertyDescriptor(
                    value,
                    'toJSON',
                );
                if (
                    hook !== undefined &&
                    (hook.get !== undefined || typeof hook.value === 'function')
                ) {
                    return false;
                }
                let separator: number = 0;
                let key: string;
                for (key in value) {
                    if (!Object.hasOwn(value, key)) {
                        continue;
                    }
                    if (this.#bytes > Limit.JsonBytes) {
                        return false;
                    }
                    this.#bytes +=
                        separator + JsonStringBytes.measure(key, Limit.JsonBytes - this.#bytes) + 1;
                    separator = 1;
                    const field: PropertyDescriptor | undefined = Object.getOwnPropertyDescriptor(
                        value,
                        key,
                    );
                    if (!this.#visit(field?.value, depth + 1)) {
                        return false;
                    }
                }
            }
        } else {
            return false;
        }
        return this.#bytes <= Limit.JsonBytes;
    }
}

/** UTF-8 size of a complete MCP JSON object on the wire, or null when inadmissible. */
export function attachedEnvironmentMcpSize(value: unknown): number | null {
    try {
        return new McpJsonMeasure().measure(value);
    } catch {
        return null;
    }
}

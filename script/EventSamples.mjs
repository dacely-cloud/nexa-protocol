/** Builds examples of everything a schema allows, to replay through the reader of an earlier commit. */
import { isDeepStrictEqual } from 'node:util';
import { definitionName } from './SchemaBuild.mjs';

const secret = 'A'.repeat(43);

/**
 * A string for each constrained format. A new or widened pattern needs its example here, using what it
 * allows that the earlier one did not.
 */
const PATTERNS = new Map([
    ['^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,127}$', 'a_.:/-' + 'Z'.repeat(122)],
    ['^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$', 'a_.:-' + 'Z'.repeat(123)],
    ['^(0|[1-9][0-9]{0,18})$', '9'.repeat(19)],
    ['^[a-z0-9][a-z0-9._-]{0,63}$', 'a._-' + 'z'.repeat(60)],
    ['^/v1/files/[A-Za-z0-9_-]{43}$', '/v1/files/' + secret],
    ['^/v1/audio/[A-Za-z0-9_-]{43}$', '/v1/audio/' + secret],
    [
        '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        '01234567-89ab-4cde-8f01-23456789abcd',
    ],
    ['^[A-Za-z0-9_-]{11}$', 'a_-45678901'],
    ['^[^\\u0000-\\u001f\\u007f]+$', 'x'],
    ['^[^\\u0000-\\u001f\\u007f]*$', 'x'],
    ['^reservation-[0-9a-f]{32}$', 'reservation-' + 'a'.repeat(32)],
]);

const point = (label) => ({ label, value: 1, x: 1 });
const element = (id, x) => ({
    ...{ id, x, y: 8, width: 200, height: 120, kind: 'card', title: 'x', detail: '' },
    ...{ eyebrow: '', value: '', icon: 'none', tone: 'neutral' },
});

/** Shapes with a validator of their own, whose fields depend on each other, vary from a whole example. */
const EXAMPLES = {
    Graphic: {
        ...{ version: 1, id: 'g', title: 'x', description: '', kind: 'line', style: 'studio' },
        ...{ xLabel: '', yLabel: '', unit: '', source: '' },
        series: [{ name: 'x', points: [point('a'), point('b'), point('c')] }],
    },
    VisualResponse: {
        ...{ version: 1, id: 'v', title: 'x', description: '', width: 800, height: 200 },
        elements: [element('a', 8), element('b', 260), element('c', 520)],
        connections: [
            {
                ...{ id: 'l', from: 'b', to: 'c', label: '', fromSide: 'auto', toSide: 'auto' },
                ...{ line: 'solid', arrow: 'forward', animated: false, via: [{ x: 8, y: 8 }] },
            },
        ],
        steps: [{ title: 'x', detail: '', elements: ['a'], connections: ['l'] }],
    },
};

/** Generates one minimal example and one per optional field, enum value, union branch and bound. */
export class EventSamples {
    #schema;
    #expanded = new Set();

    constructor(schema) {
        this.#schema = schema;
    }

    /** All examples of a contract root; each definition is varied where it is met first. */
    *of(root) {
        yield* this.#variants(this.#schema.properties[root]);
    }

    /** The smallest value the node allows. */
    #minimal(node, open = []) {
        if (node.$ref !== undefined) {
            const name = definitionName(node.$ref);
            if (name in EXAMPLES) return EXAMPLES[name];
            if (open.includes(name)) return undefined;
            return this.#minimal(this.#schema.definitions[name], [...open, name]);
        }
        if ('const' in node) return node.const;
        if (node.enum !== undefined) return node.enum[0];
        if (node.anyOf !== undefined) {
            for (const branch of node.anyOf) {
                const value = this.#minimal(branch, open);
                if (value !== undefined) return value;
            }
            return undefined;
        }
        if (node.allOf !== undefined) {
            const parts = node.allOf.map((part) => this.#minimal(part, open));
            return parts.includes(undefined) ? undefined : Object.assign({}, ...parts);
        }
        const type = Array.isArray(node.type) ? node.type[0] : node.type;
        if (type === 'string') return this.#text(node, node.minLength ?? 0);
        if (type === 'number' || type === 'integer') return node.minimum ?? 0;
        if (type === 'boolean') return false;
        if (type === 'null') return null;
        if (type === 'array') {
            if (!node.minItems) return [];
            const item = this.#minimal(node.items, open);
            return item === undefined ? undefined : Array(node.minItems).fill(item);
        }
        const value = {};
        for (const key of node.required ?? []) {
            const field = this.#minimal(node.properties[key], open);
            if (field === undefined) return undefined;
            value[key] = field;
        }
        return value;
    }

    #text(node, length) {
        if (node.pattern === undefined) return 'x'.repeat(length);
        const example = PATTERNS.get(node.pattern);
        if (example === undefined) throw new Error('No example for the pattern ' + node.pattern);
        return example;
    }

    *#variants(node) {
        if (node.$ref !== undefined) {
            const name = definitionName(node.$ref);
            if (this.#expanded.has(name)) {
                yield this.#minimal(node);
                return;
            }
            this.#expanded.add(name);
            if (name in EXAMPLES) {
                yield EXAMPLES[name];
                yield* this.#around(this.#schema.definitions[name], EXAMPLES[name]);
                return;
            }
            yield* this.#variants(this.#schema.definitions[name]);
            return;
        }
        if (node.enum !== undefined) {
            yield* node.enum;
            return;
        }
        if (node.anyOf !== undefined) {
            for (const branch of node.anyOf) yield* this.#variants(branch);
            return;
        }
        const smallest = this.#minimal(node);
        if (smallest === undefined) return;
        yield smallest;
        if ('const' in node) return;
        if (node.allOf !== undefined) {
            for (const part of node.allOf)
                for (const value of this.#variants(part)) yield { ...smallest, ...value };
            return;
        }
        for (const type of [node.type].flat()) {
            if (type === 'boolean') yield true;
            if (type === 'null') yield null;
            if (type === 'string' && node.maxLength !== undefined && node.pattern === undefined)
                yield this.#text(node, node.maxLength);
            if ((type === 'number' || type === 'integer') && node.maximum !== undefined)
                yield node.maximum;
            if (type === 'array' && node.items !== undefined) {
                const item = this.#minimal(node.items);
                if (item !== undefined && node.maxItems !== undefined)
                    yield Array(node.maxItems).fill(item);
                for (const value of this.#variants(node.items))
                    if (value !== undefined)
                        yield Array(Math.max(1, node.minItems ?? 0)).fill(value);
            }
        }
        for (const [key, field] of Object.entries(node.properties ?? {})) {
            for (const value of this.#variants(field)) {
                if (value !== undefined && !isDeepStrictEqual(value, smallest[key]))
                    yield { ...smallest, [key]: value };
            }
        }
        if (typeof node.additionalProperties === 'object')
            for (const value of this.#variants(node.additionalProperties))
                if (value !== undefined) yield { ...smallest, x: value };
    }
    /** The whole example with one enum value, flag or added field changed at a time. */
    *#around(node, example) {
        if (node.$ref !== undefined) {
            yield* this.#around(this.#schema.definitions[definitionName(node.$ref)], example);
        } else if (node.enum !== undefined) {
            yield* node.enum;
        } else if (node.type === 'boolean') {
            yield !example;
        } else if (node.type === 'array') {
            for (const value of this.#around(node.items, example[0]))
                yield [value, ...example.slice(1)];
        } else {
            for (const [key, field] of Object.entries(node.properties ?? {})) {
                const values =
                    key in example ? this.#around(field, example[key]) : this.#variants(field);
                for (const value of values) yield { ...example, [key]: value };
            }
        }
    }
}

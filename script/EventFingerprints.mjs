/** Notices every change to what a gateway event may contain, so that it is released with a decision. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { definitionName } from './SchemaBuild.mjs';

/** The contract roots of `script/Contract.ts` that travel as events, by event name. */
const EVENTS = {
    'connect.challenge': 'challenge',
    'turn.event': 'turnEvent',
    'tool.sites': 'toolSites',
    'turn.end': 'turnEnd',
    'session.message': 'sessionMessage',
    'session.history': 'sessionHistory',
    'session.planning': 'sessionPlanning',
    'approval.requested': 'approvalRequested',
    'approval.resolved': 'approvalResolved',
    'jobs.changed, agents.changed': 'changed',
    'voice.event': 'voice',
    'meet.event': 'meet',
    'environment.request': 'environmentRequest',
};

/** Shapes checked by code instead of the schema, with that code. */
const CHECKED_BY_CODE = {
    Graphic: ['graphics/Graphic.ts'],
    VisualResponse: [
        'visuals/VisualResponses.ts',
        'visuals/VisualResponse.ts',
        'visuals/VisualValue.ts',
    ],
};

/** The checking code of a shape without its comments. */
function code(name) {
    return (CHECKED_BY_CODE[name] ?? []).map((path) =>
        readFileSync(new URL('../src/' + path, import.meta.url), 'utf8').replace(
            /\/\*[\s\S]*?\*\/|\s+/gu,
            ' ',
        ),
    );
}

/** A schema node without prose, in one order, so that only what a reader checks counts. */
function canonical(node) {
    if (Array.isArray(node)) {
        return node.map(canonical).sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
    }
    if (!node || typeof node !== 'object') return node;
    return Object.fromEntries(
        Object.keys(node)
            .filter((key) => key !== 'description')
            .sort()
            .map((key) => [key, canonical(node[key])]),
    );
}

/** Every definition an event payload reaches. */
function reachable(schema, node, found = new Map()) {
    if (!node || typeof node !== 'object') return found;
    if (typeof node.$ref === 'string') {
        const name = definitionName(node.$ref);
        if (!found.has(name)) {
            found.set(name, schema.definitions[name]);
            reachable(schema, schema.definitions[name], found);
        }
    }
    for (const value of Object.values(node)) reachable(schema, value, found);
    return found;
}

/** One short hash per event of everything its reader checks. */
export function eventFingerprints(schema) {
    return Object.fromEntries(
        Object.entries(EVENTS).map(([event, root]) => {
            const shape = schema.properties[root];
            if (shape === undefined) throw new Error('Event missing from Contract.ts: ' + root);
            const parts = [...reachable(schema, shape)].sort(([a], [b]) => (a < b ? -1 : 1));
            const text = JSON.stringify([
                canonical(shape),
                parts.map(([name, definition]) => [name, canonical(definition), ...code(name)]),
            ]);
            return [event, createHash('sha256').update(text).digest('hex').slice(0, 16)];
        }),
    );
}

/**
 * Fails unless the last recorded decision about each event matches its present shape.
 *
 * `decisions` is `script/event-revisions.json`: in order, the revision, the reason and the events decided.
 */
export function checkEventDecisions(schema, decisions, current) {
    const decided = {};
    let revision = 1;
    for (const entry of decisions) {
        if (entry.revision !== revision && entry.revision !== revision + 1)
            throw new Error('Event revisions must rise by one: ' + entry.revision);
        if (typeof entry.reason !== 'string' || entry.reason.trim() === '')
            throw new Error('An event decision needs its reason');
        revision = entry.revision;
        Object.assign(decided, entry.events);
    }
    if (revision !== current)
        throw new Error(
            `EventRevision.Current is ${current}, but script/event-revisions.json ends at ${revision}`,
        );
    const present = eventFingerprints(schema);
    const changed = Object.fromEntries(
        Object.entries(present).filter(([event, hash]) => decided[event] !== hash),
    );
    if (Object.keys(changed).length === 0) return;
    throw new Error(
        `What these gateway events may contain has changed: ${JSON.stringify(changed)}\n` +
            'Installed apps keep their old reader. Add an entry with these events to script/event-revisions.json:\n' +
            `with revision ${current} when a reader of revision ${current} accepts everything the change allows, ` +
            `otherwise with revision ${current + 1}, and raise EventRevision.Current with it.`,
    );
}

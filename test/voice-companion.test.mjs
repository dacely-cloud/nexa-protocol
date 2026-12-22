// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    voice,
    voiceCompanionInterruptParams,
    voiceCompanionQueueParams,
    voiceCompanionResultParams,
    voiceCompanionStartParams,
    voiceCompanionViewParams,
} from '../dist/schema/Validators.js';

const view = {
    surface: 'web',
    form: 'phone',
    page: 'chat',
    pages: [{ id: 'chat', title: 'Chat' }],
    actions: ['navigate', 'card', 'end'],
};

test('a companion call accepts one bounded client view', () => {
    assert.equal(voiceCompanionStartParams({ mode: 'call', view }), true);
    assert.equal(voiceCompanionViewParams({ callId: 'call', view, muted: true }), true);
    assert.equal(voiceCompanionViewParams({ callId: 'call', view, silent: true }), true);
    const speaks = (languages) =>
        voiceCompanionStartParams({ mode: 'call', view: { ...view, languages } });
    assert.equal(speaks(['fr-CA', 'en']), true);
    assert.equal(speaks(Array(17).fill('fr')), false);
    assert.equal(speaks(['x'.repeat(36)]), false);
    const newer = { ...view, actions: [...view.actions, 'from-a-later-release'] };
    assert.equal(voiceCompanionStartParams({ mode: 'call', view: newer }), true);
    for (const invalid of [
        { mode: 'other', view },
        { mode: 'call' },
        { mode: 'call', view: { ...view, actions: ['x'.repeat(65)] } },
        { mode: 'call', view: { ...view, form: 'watch' } },
        { mode: 'call', view: { ...view, extra: true } },
        { mode: 'call', view: { ...view, pages: Array(101).fill(view.pages[0]) } },
    ]) {
        assert.equal(voiceCompanionStartParams(invalid), false);
    }
    const result = { callId: 'call', actionId: 'one', ok: true };
    assert.equal(voiceCompanionResultParams(result), true);
    assert.equal(voiceCompanionResultParams({ ...result, detail: 'x'.repeat(2001) }), false);
});

test('a view may tell how the sound of the call works', () => {
    const output = { state: 'running', outputRate: 48000, volume: 100, playedMs: 0 };
    const seen = (more) =>
        voiceCompanionViewParams({
            callId: 'call',
            view: { ...view, output: { ...output, ...more } },
        });
    assert.equal(seen({}), true);
    assert.equal(seen({ trouble: 'inaudible', inputRate: 16000, firstMs: 812.5 }), true);
    assert.equal(seen({ trouble: 'other' }), false);
    assert.equal(seen({ volume: 201 }), false);
    assert.equal(seen({ device: 'Headset' }), false);
});

test('an interruption may report the playback position', () => {
    assert.equal(voiceCompanionInterruptParams({ callId: 'call' }), true);
    assert.equal(
        voiceCompanionInterruptParams({ callId: 'call', playedMs: 812.5, interruptionId: 'cut' }),
        true,
    );
    assert.equal(voiceCompanionInterruptParams({ callId: 'call', playedMs: -1 }), false);
});

test('companion events carry a state, an action or a delegated prompt', () => {
    for (const event of [
        { kind: 'state', state: 'hearing' },
        { kind: 'interrupted' },
        { kind: 'interrupted', id: 'cut' },
        { kind: 'action', id: 'one', action: { kind: 'navigate', page: 'chat' } },
        { kind: 'action', id: 'two', action: { kind: 'end' } },
        { kind: 'action', id: 'three', action: { kind: 'show' } },
        { kind: 'action', id: 'four', action: { kind: 'show', conversationId: 'c', name: 'x' } },
        { kind: 'action', id: 'five', action: { kind: 'stage', to: 'next' } },
        { kind: 'action', id: 'six', action: { kind: 'media', command: 'seek', by: -10 } },
        { kind: 'action', id: 'seven', action: { kind: 'media', command: 'stop' } },
        {
            kind: 'action',
            id: 'eight',
            action: { kind: 'play', title: 'Song', path: `/v1/audio/${'a'.repeat(43)}` },
        },
        { kind: 'action', id: 'nine', action: { kind: 'loudness', by: 25 } },
        { kind: 'action', id: 'ten', action: { kind: 'loudness', to: 200 } },
        { kind: 'prompted', conversationId: 'chat', target: 'maestro', text: 'Build it.' },
        { kind: 'unspoken', text: 'The site is ready.', conversationId: 'chat' },
        {
            kind: 'waiting',
            conversationId: 'chat',
            waiting: {
                for: 'question',
                text: 'Which colour?',
                choices: [{ label: 'Blue' }],
                question: { runId: 'run', questionId: 'question' },
            },
        },
        {
            kind: 'waiting',
            conversationId: 'chat',
            waiting: { for: 'approval', text: 'Run a command', approvalId: 'approval' },
        },
        { kind: 'waiting', conversationId: 'chat' },
    ]) {
        assert.equal(voice(event), true, JSON.stringify(event));
    }
    assert.equal(voice({ kind: 'state', state: 'sleeping' }), false);
    assert.equal(
        voice({ kind: 'waiting', conversationId: 'chat', waiting: { for: 'tea' } }),
        false,
    );
    assert.equal(voice({ kind: 'action', id: 'one', action: { kind: 'buy' } }), false);
    assert.equal(
        voice({ kind: 'action', id: 'one', action: { kind: 'loudness', to: 201 } }),
        false,
    );
    assert.equal(
        voice({ kind: 'action', id: 'one', action: { kind: 'media', command: 'seek', to: -1 } }),
        false,
    );
    assert.equal(
        voice({
            kind: 'action',
            id: 'one',
            action: { kind: 'play', title: 'Song', path: 'https://example.com/song.mp3' },
        }),
        false,
    );
});

test('a chat reports its messages, and one or a passage of it is highlighted', () => {
    const result = { callId: 'call', actionId: 'one', ok: true };
    const message = { id: 'response:s1', from: 'assistant', text: 'It costs 12 dollars.' };
    assert.equal(
        voiceCompanionResultParams({ ...result, messages: [message], older: 'input:1' }),
        true,
    );
    assert.equal(
        voiceCompanionResultParams({ ...result, messages: Array(501).fill(message) }),
        false,
    );
    assert.equal(
        voiceCompanionResultParams({ ...result, messages: [{ ...message, html: '<b>' }] }),
        false,
    );
    const act = (action) => voice({ kind: 'action', id: 'one', action });
    assert.equal(act({ kind: 'messages', conversationId: 'chat', before: 'input:1' }), true);
    assert.equal(act({ kind: 'highlight', marks: [{ message: 'response:s1', text: '12' }] }), true);
    assert.equal(act({ kind: 'highlight', marks: [] }), false);
    assert.equal(act({ kind: 'highlighted', to: 'next' }), true);
    assert.equal(act({ kind: 'highlighted', to: 'all' }), false);
});

test('a live target reports a bounded observation after each step', () => {
    const live = [{ id: 'page', kind: 'page', title: 'Settings' }];
    assert.equal(voiceCompanionStartParams({ mode: 'watch', view: { ...view, live } }), true);
    const observation = {
        title: 'Settings',
        state: 'open',
        items: [{ ref: 'b1', role: 'button', name: 'Save', state: 'disabled' }],
        events: [],
        acts: ['press', 'type'],
    };
    const result = { callId: 'call', actionId: 'one', ok: true, observation };
    assert.equal(voiceCompanionResultParams(result), true);
    assert.equal(voiceCompanionResultParams({ ...result, ok: false, over: true }), true);
    for (const wrong of [
        { ...observation, items: Array(81).fill(observation.items[0]) },
        { ...observation, events: ['x'.repeat(201)] },
        { ...observation, secret: 'x' },
    ]) {
        assert.equal(voiceCompanionResultParams({ ...result, observation: wrong }), false);
    }
    const step = { act: 'press', ref: 'b1' };
    for (const action of [
        { kind: 'operate', run: 'r', target: 'page' },
        { kind: 'operate', run: 'r', target: 'page', step },
        { kind: 'release', run: 'r' },
    ]) {
        assert.equal(voice({ kind: 'action', id: 'one', action }), true);
    }
    assert.equal(voice({ kind: 'action', id: 'one', action: { kind: 'operate', step } }), false);
});

test('the queue is shown whole and changed one thing at a time', () => {
    const queue = {
        kind: 'queue',
        items: [{ item: 'q1', title: 'Song', by: 'Somebody', duration: 214 }],
        now: 'q1',
        repeat: 'off',
        shuffle: false,
        endless: true,
    };
    const shown = (more) => voice({ kind: 'action', id: 'one', action: { ...queue, ...more } });
    assert.equal(shown({}), true);
    assert.equal(shown({ repeat: 'twice' }), false);
    assert.equal(shown({ items: [{ item: 'q1' }] }), false);
    const change = { callId: 'call', change: 'move', item: 'q1', before: 'q3' };
    assert.equal(voiceCompanionQueueParams(change), true);
    assert.equal(voiceCompanionQueueParams({ callId: 'call', change: 'next' }), true);
    assert.equal(voiceCompanionQueueParams({ ...change, change: 'burn' }), false);
    assert.equal(voiceCompanionQueueParams({ ...change, path: '/x' }), false);
});

test('a YouTube video is named by its id alone, and its player tells what became of it', () => {
    const play = (action) =>
        voice({ kind: 'action', id: 'one', action: { kind: 'play', title: 'Song', ...action } });
    const youtube = { videoId: 'aB3_-678901', start: 12 };
    assert.equal(play({ youtube }), true);
    assert.equal(play({ item: 'q1', youtube }), true);
    assert.equal(play({ youtube: { videoId: 'https://x.y' } }), false);
    assert.equal(play({ youtube: { videoId: 'aB3_-6789012' } }), false);
    assert.equal(play({ youtube, path: `/v1/audio/${'a'.repeat(43)}` }), false);
    assert.equal(play({}), false);
    const refused = { callId: 'call', actionId: 'one', ok: false };
    assert.equal(voiceCompanionResultParams({ ...refused, reason: 'needs-tap' }), true);
    assert.equal(voiceCompanionResultParams({ ...refused, reason: 'tired' }), false);
    const seen = (more) => voiceCompanionStartParams({ mode: 'watch', view: { ...view, ...more } });
    const music = { title: 'Song', playing: false, position: 0, volume: 80 };
    assert.equal(seen({ music }), true);
    assert.equal(
        seen({ music: { ...music, item: 'q1', source: 'youtube', needsTap: true } }),
        true,
    );
    assert.equal(seen({ music: { ...music, source: 'radio' } }), false);
    const musicEnded = { title: 'Song', item: 'q1', reason: 'finished', position: 200 };
    assert.equal(seen({ musicEnded }), true);
    assert.equal(seen({ musicEnded: { ...musicEnded, reason: 'bored' } }), false);
});

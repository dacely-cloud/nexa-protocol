// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RobloxPreviewFaultText } from '../dist/gateway/RobloxPreviewFaultText.js';

const cases = [
    ['at f (https://nervalabs.com/js/player.js:12:345)', 'at f (https:player.js:12:345)'],
    ['at f (https://u:w@cdn.test/x/player.js?key=s#p:1:2)', 'at f (https:player.js:1:2)'],
    ['f@https://nervalabs.com/js/player.js:12:345', 'f@https:player.js:12:345'],
    [
        'at a (chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn/scripts/inpage.js:9:5362118)',
        'at a (chrome-extension:inpage.js:9:5362118)',
    ],
    [
        'at gpu::draw (https://a.test/p/player_bg.wasm:wasm-function[48213]:0x1a2b3c4)',
        'at gpu::draw (https:player_bg.wasm:wasm-function[48213]:0x1a2b3c4)',
    ],
    [
        'at wasm://wasm/0012abcd:wasm-function[48213]:0x1a2b3c4',
        'at wasm:wasm-function[48213]:0x1a2b3c4',
    ],
    ['inpage.js:9:5362118', 'inpage.js:9:5362118'],
    ['at a (extension/inpage.js:9:5362118)', 'at a (extension/inpage.js:9:5362118)'],
    ['at https://nervalabs.com/chat/my-game:3:4', 'at https:'],
    ['open /chat?session=abc and C:\\Users\\Mia\\game.rbxl.', 'open /… and /….'],
    [
        'panicked at crates/render/src/lib.rs:120:5: index out of bounds',
        'panicked at lib.rs:120:5: index out of bounds',
    ],
    ['a.js?chat=mia:1:2 b.js#mia:3:4 c.js?chat=mia', 'a.js:1:2 b.js:3:4 c.js'],
    ['site.test?session=abcd site.test#mia ?session=abcd', 'site.test site.test ?…'],
    ['Cannot read private member #x after 12345ms', 'Cannot read private member #x after #ms'],
    ['/home/mia/x.rbxl, /home/mia/tool.js:4:5', '/…, tool.js:4:5'],
    ['data:image/png;base64,iVBORw0KGgo= blob:https://a.test/3fa85f64:1:2', 'data: blob:'],
    ["TypeError: Cannot read properties of undefined (reading 'x')", undefined],
    ["Can't read 'Mia's den', it doesn't open", 'Can\'t read "…", it doesn\'t open'],
    [
        'no "Mia \\"Mimi\\" Town" `Mia` “Mia” „Mia“ ‘Mia’s’ «Mia» here',
        'no "…" "…" "…" "…" "…" "…" here',
    ],
    ['kept "Mia and the rest', 'kept "…"'],
    ['by mia@site.test, 1234567890, status 404', 'by #, #, status 404'],
    ['id 3fa85f64-5717-4562-b3fc-2c963f66afa6 of AbCdEf0123456789xyz=', 'id # of #'],
    ['InvalidStateError: in transferControlToOffscreen', undefined],
    ['The player stopped: RuntimeError: unreachable. Retry to start it again.', undefined],
    ['a\u001b[31m\nb\u2028c \u202ed', 'a [31m b c d'],
];

test('an error keeps its kind and its place, and nothing that names somebody by its form', () => {
    for (const [told, clean = told] of cases) {
        assert.equal(RobloxPreviewFaultText.clean(told, 1_500), clean);
        assert.equal(RobloxPreviewFaultText.clean(clean, 1_500), clean, 'A second time changes it');
    }
});

test('it is left out before the text is cut, and a long text takes no long time', () => {
    assert.equal(
        RobloxPreviewFaultText.clean(`${'x '.repeat(5)}"Mia is here" 1234567`, 13),
        'x x x x x "…"',
    );
    const started = performance.now();
    for (const piece of [
        'x',
        'x://',
        '/',
        "'a",
        '"',
        '\\',
        ':1',
        '1,',
        '@.',
        '.js:1',
        '(reading ',
        '’a',
    ])
        RobloxPreviewFaultText.clean(piece.repeat(9_000), 1_500);
    assert.ok(performance.now() - started < 1_000);
});

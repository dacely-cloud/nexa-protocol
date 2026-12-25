// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SecretFileNames } from '../dist/workspace/SecretFileNames.js';

test('files that hold keys and passwords are recognized by their names', () => {
    for (const path of ['.env', 'app/.env.local', 'id_rsa', 'a/server.pem', 'credentials.json', '.aws/credentials', 'api-token.txt', '.npmrc'])
        assert.equal(SecretFileNames.isSecret(path), true, path);
    for (const path of ['environment.ts', 'keyboard.js', 'src/tokenizer.ts', 'secretary.md', '.gitignore', 'a.env/readme.md'])
        assert.equal(SecretFileNames.isSecret(path), false, path);
});

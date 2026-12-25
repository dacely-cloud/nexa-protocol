// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/** Recognizes, by the names they are kept under, files that hold keys, passwords or tokens. */
export class SecretFileNames {
    static #KEY = /(?:\.(?:env|pem|key|p12|pfx|jks|keystore|kdbx|asc|gpg)|(?:^|\/)(?:id_rsa|id_ed25519|credentials|secrets?)(?:\.[^/]*)?)$/iu;
    static #TOKEN = /(?:(?:^|[-_./])(?:id_(?:dsa|ecdsa)|credentials?|secrets?|tokens?)(?:\.[^/]*)?|(?:^|\/)\.(?:env\.[^/]*|netrc|npmrc|pypirc|pgpass|htpasswd))$/iu;
    /** Names that nearly always stand for a key or a store of credentials. */
    static isKey(path) {
        return this.#KEY.test(path);
    }
    /** Wider than {@link isKey}: also names such as `tokens.json`, which a site may use for its design. */
    static isSecret(path) {
        return this.isKey(path) || this.#TOKEN.test(path);
    }
}

// SPDX-License-Identifier: LicenseRef-Proprietary
/** Validates inline binary carriers in place, including large voice recordings. */
export class Base64 {
    static #allowed = new Uint8Array(128);
    static {
        for (const char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/') {
            Base64.#allowed[char.charCodeAt(0)] = 1;
        }
    }
    static valid(value) {
        if (value.length % 4 !== 0) {
            return false;
        }
        const padding = value.endsWith('==') ? 2 : value.endsWith('=') ? 1 : 0;
        const end = value.length - padding;
        const allowed = Base64.#allowed;
        for (let index = 0; index < end; index++) {
            // Non-ASCII code units index outside the table and fail this check too.
            if (allowed[value.charCodeAt(index)] !== 1) {
                return false;
            }
        }
        return true;
    }
}

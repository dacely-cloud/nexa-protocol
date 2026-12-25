// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/**
 * The form in which words of an error in the website's player travel and are written down.
 *
 * @remarks
 * The page and the gateway both apply it, and applying it again changes nothing. It leaves out what stands in
 * quotes, e-mail addresses, UUIDs, long numbers and long runs of characters that look like a key, and shortens
 * every address and path to the name of a program's file. A name that stands in the words without any of
 * these marks stays.
 */
export class RobloxPreviewFaultText {
    /** The most that is searched. What lies behind it is never told. */
    static readonly #searched: number = 8_000;
    /** The browser's own words for a missing property, a quote of any kind, or a word. */
    static readonly #parts: RegExp =
        /\((?<doing>reading|setting) '(?<property>[\p{L}_$][\p{L}\p{N}_$]*)'\)|(?<quoted>(?<mark>["`])(?:\\.|(?!\k<mark>)[^\\])*(?:\k<mark>|\\?$)|(?<![\p{L}\p{N}])'(?:\\.|'(?=[\p{L}\p{N}])|[^'\\])*(?:'|\\?$)|(?<![\p{L}\p{N}])[‘‚](?:[^’‘]|’(?=[\p{L}\p{N}]))*(?:[’‘]|$)|[“„][^”“]*(?:[”“]|$)|«[^»]*(?:»|$))|[^\s"'`“”„«»‘‚()<>]+/gsu;
    /** Line and column behind a file, or a function of a WebAssembly module with its offset. */
    static readonly #place: RegExp =
        /(?<file>\.(?:[cm]?js|rs|wasm|html)(?:[?#][^\s]*?)?)?(?<at>(?::\d+){1,2}|(?<![a-z\d])wasm-function\[\d+\](?::0x[\da-f]+)?)$/iu;

    /** One line of plain text without control characters, cut to `most` characters at last. */
    public static clean(value: string, most: number): string {
        return RobloxPreviewFaultText.line(value, RobloxPreviewFaultText.#searched)
            .replace(RobloxPreviewFaultText.#parts, (...found: readonly unknown[]): string =>
                RobloxPreviewFaultText.#part(String(found[0]), found.at(-1)),
            )
            .slice(0, most)
            .trim();
    }

    /** Only the first step of {@link clean}: one line without control and invisible characters. */
    public static line(value: string, most: number): string {
        return value
            .slice(0, most)
            .toWellFormed()
            .replace(/[\p{C}\p{Z}\s]+/gu, ' ')
            .trim();
    }

    static #part(part: string, groups: unknown): string {
        if (typeof groups === 'object' && groups !== null) {
            if ('quoted' in groups && groups.quoted !== undefined) return '"…"';
            if ('property' in groups && typeof groups.property === 'string') {
                const property: string = RobloxPreviewFaultText.#ids(groups.property);
                return part.replace(groups.property, (): string => property);
            }
        }
        return RobloxPreviewFaultText.#word(part);
    }

    static #word(word: string): string {
        const end: string = /[.,;:!?}]*$/u.exec(word)?.[0] ?? '';
        const body: string = end === '' ? word : word.slice(0, -end.length);
        const inline: RegExpExecArray | null = /(?<![a-z\d])(data|blob):/iu.exec(body);
        if (inline !== null) {
            return `${RobloxPreviewFaultText.#word(body.slice(0, inline.index))}${inline[0]}${end === ':' ? '' : end}`;
        }
        const found: RegExpExecArray | null = RobloxPreviewFaultText.#place.exec(body);
        const at: string = found?.groups?.['at'] ?? '';
        const name: string = at === '' ? body : body.slice(0, -at.length);
        if (!/[\\/]/u.test(name)) {
            const told: boolean = found?.groups?.['file'] !== undefined || at.includes('[');
            return `${told ? RobloxPreviewFaultText.#bare(name) + at : RobloxPreviewFaultText.#bare(body)}${end}`;
        }
        return `${RobloxPreviewFaultText.#path(name, at)}${end}`;
    }

    /**
     * An address keeps its kind and what stands before it, such as the function in `f@https://…`. The player
     * writes `extension/` before a script of an extension, and that stays too.
     */
    static #path(path: string, at: string): string {
        const address: RegExpExecArray | null = /^([^\\/]*?)([a-z][a-z\d+.-]*):\/\/(.*)$/iu.exec(
            path,
        );
        const [plain = '']: readonly string[] = (address?.[3] ?? path).split(/[?#]/u, 1);
        const colon: string = /:$/u.exec(plain)?.[0] ?? '';
        const file: string | undefined = /[\\/]([^\\/]+\.(?:[cm]?js|rs|wasm|html))$/iu.exec(
            plain.slice(0, plain.length - colon.length),
        )?.[1];
        const told: string =
            file === undefined
                ? at.includes('[')
                    ? at
                    : ''
                : RobloxPreviewFaultText.#ids(file) + colon + at;
        if (address !== null) {
            return `${RobloxPreviewFaultText.#bare(address[1] ?? '')}${address[2] ?? ''}:${told}`;
        }
        if (told === '') return '/…';
        return /^extension\/[^\\/]+$/u.test(path) ? `extension/${told}` : told;
    }

    /** Without ids, and without a query or an address's fragment. A private field such as `#x` stays. */
    static #bare(word: string): string {
        return RobloxPreviewFaultText.#ids(word)
            .replace(/^\?.+/su, '?…')
            .replace(/(?<=.)\?(?!…$).*/su, '')
            .replace(/(\.[a-z]\w*)#.*/isu, '$1');
    }

    static #ids(word: string): string {
        return word
            .replace(/[^\s@:]+@[^\s@:]+\.[^\s@:]{2,}/gu, '#')
            .replace(/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}/giu, '#')
            .replace(/(?=[a-z_-]*[\d+=])[\w+=-]{16,}/giu, '#')
            .replace(/\p{Nd}(?:[,_]?\p{Nd}){4,}/gu, '#');
    }
}

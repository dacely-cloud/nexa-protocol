/** Recognizes, by the names they are kept under, files that hold keys, passwords or tokens. */
export declare class SecretFileNames {
    #private;
    /** Names that nearly always stand for a key or a store of credentials. */
    static isKey(path: string): boolean;
    /** Wider than {@link isKey}: also names such as `tokens.json`, which a site may use for its design. */
    static isSecret(path: string): boolean;
}

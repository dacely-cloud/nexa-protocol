/**
 * The form in which words of an error in the website's player travel and are written down.
 *
 * @remarks
 * The page and the gateway both apply it, and applying it again changes nothing. It leaves out what stands in
 * quotes, e-mail addresses, UUIDs, long numbers and long runs of characters that look like a key, and shortens
 * every address and path to the name of a program's file. A name that stands in the words without any of
 * these marks stays.
 */
export declare class RobloxPreviewFaultText {
    #private;
    /** One line of plain text without control characters, cut to `most` characters at last. */
    static clean(value: string, most: number): string;
    /** Only the first step of {@link clean}: one line without control and invisible characters. */
    static line(value: string, most: number): string;
}

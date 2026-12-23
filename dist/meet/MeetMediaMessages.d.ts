import type { MeetMediaRequest } from './MeetMediaTypes.js';
/** Reads what a client says on a media socket. It is hostile until it is read. */
export declare class MeetMediaMessages {
    #private;
    /** The message in `text`, or undefined when it is none. */
    static request(text: string): MeetMediaRequest | undefined;
}

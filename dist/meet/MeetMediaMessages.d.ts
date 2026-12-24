import type { MeetMediaLane, MeetMediaRequest } from './MeetMediaTypes.js';
/** Reads what a client says on a media socket. It is hostile until it is read. */
export declare class MeetMediaMessages {
    #private;
    /**
     * The message in `text`, or undefined when it is none.
     *
     * @param lane - Of the socket it came on. Undefined before the hello.
     */
    static request(text: string, lane: MeetMediaLane | undefined): MeetMediaRequest | undefined;
}

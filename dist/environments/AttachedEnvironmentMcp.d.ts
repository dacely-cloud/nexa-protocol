/** Accept an owner-defined server or tool name without control characters or normalization. */
export declare function attachedEnvironmentMcpName(value: unknown, maxChars: number): value is string;
/** UTF-8 size of a complete MCP JSON object on the wire, or null when inadmissible. */
export declare function attachedEnvironmentMcpSize(value: unknown): number | null;

// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type { JsonObject } from '../json/JsonValue.js';

/**
 * Environments an API client attaches to its own gateway connection.
 *
 * @remarks
 * A client that owns a sandbox, a container or a build machine can lend it to its turns: it
 * attaches the environment, names it in a turn's `attachedEnvironments`, and answers each
 * `environment.request` event with `environments.respond`. The environment lives as long as the
 * connection that attached it, and only that connection's turns can use it. Nexa never widens
 * what the client chooses to execute: every operation is the client's to run or refuse.
 *
 * Replicas: when the gateway advertises `features.attachedReplicas`, a client whose host can copy
 * an environment declares {@link AttachEnvironmentParams.replication}. Nexa may then ask that
 * environment for a replica (an independent copy in the same state, which the client attaches on
 * the same connection with {@link AttachEnvironmentParams.replicaOf} before answering), let work
 * run in each replica, promote one replica's resulting files into the source and discard the
 * rest. Nexa sends `replicate`, `promote` and `discard` only to an environment that declared
 * replication, and always to the source environment, never to the replica. A replica is an
 * ordinary environment of the connection, so a turn that names its source may use it without
 * naming it. The client discards every replica when its source is detached or the connection
 * closes.
 *
 * Keys: when the gateway advertises `features.attachedEnvironmentKeys`, a client may attach an
 * environment with {@link AttachEnvironmentParams.key}. Such an environment outlives the connection
 * that attached it: its turns keep running while the client reconnects, and the client attaches it
 * again with the same key, gets the same id back, and receives again each replayable request still waiting. MCP requests are bound
 * to one connection and fail on disconnect, even when the environment has a key.
 */

/** Operating systems an attached environment can report. */
export const AttachedEnvironmentPlatform = {
    Linux: 'linux',
    Windows: 'windows',
    Macos: 'macos',
} as const;

/** Union of {@link AttachedEnvironmentPlatform} values. */
export type AttachedEnvironmentPlatform =
    (typeof AttachedEnvironmentPlatform)[keyof typeof AttachedEnvironmentPlatform];

/** Supported command ownership contracts an attaching responder can implement. */
export const AttachedEnvironmentVerification = {
    ProcessTreeV1: 'process-tree-v1',
} as const;

/** Union of {@link AttachedEnvironmentVerification} values. */
export type AttachedEnvironmentVerification =
    (typeof AttachedEnvironmentVerification)[keyof typeof AttachedEnvironmentVerification];

/** The responder's cleanup evidence for a scoped command. */
export const AttachedEnvironmentCleanup = {
    Confirmed: 'confirmed',
    Unconfirmed: 'unconfirmed',
} as const;

/** Union of {@link AttachedEnvironmentCleanup} values. */
export type AttachedEnvironmentCleanup =
    (typeof AttachedEnvironmentCleanup)[keyof typeof AttachedEnvironmentCleanup];

/**
 * Replication contracts an attaching host can implement.
 *
 * @remarks
 * `filesystem-v1`: a replica starts with the source's whole filesystem as it was when `replicate`
 * was answered (every file, directory and link with its mode and owner; installed packages
 * included), and `promote` carries back every file, directory and link the replica created,
 * changed or removed since it was created. Which filesystems count is the host's to define and
 * document (a container host covers the root filesystem and leaves separate mounts such as
 * `/proc`, `/sys`, `/dev`, `/run`, bind-mounted files and volumes alone). Running processes are
 * reported separately with {@link AttachedEnvironmentProcesses}.
 */
export const AttachedEnvironmentReplication = {
    FilesystemV1: 'filesystem-v1',
} as const;

/** Union of {@link AttachedEnvironmentReplication} values. */
export type AttachedEnvironmentReplication =
    (typeof AttachedEnvironmentReplication)[keyof typeof AttachedEnvironmentReplication];

/** Whether running processes were carried by a replicate or a promote. */
export const AttachedEnvironmentProcesses = {
    /** The processes running in the source run in the result too. */
    Carried: 'carried',
    /**
     * Only files were carried. A new replica runs only what its environment starts by itself; after
     * a promote the target keeps running its own processes, which may still use the old files.
     */
    NotCarried: 'not-carried',
} as const;

/** Union of {@link AttachedEnvironmentProcesses} values. */
export type AttachedEnvironmentProcesses =
    (typeof AttachedEnvironmentProcesses)[keyof typeof AttachedEnvironmentProcesses];

/** What a declared root lets the agent's file tools do. */
export const AttachedEnvironmentRootAccess = {
    ReadWrite: 'read-write',
    ReadOnly: 'read-only',
} as const;

/** Union of {@link AttachedEnvironmentRootAccess} values. */
export type AttachedEnvironmentRootAccess =
    (typeof AttachedEnvironmentRootAccess)[keyof typeof AttachedEnvironmentRootAccess];

/** A directory the attaching client lets the agent's file tools use. */
export interface AttachedEnvironmentRoot {
    /**
     * Absolute, normalized path on the environment's platform.
     * @minLength 1
     * @maxLength 4096
     */
    readonly path: string;
    readonly access: AttachedEnvironmentRootAccess;
}

/** Describes an environment to attach. */
export interface AttachEnvironmentParams {
    /** User-facing name, such as "CI container". */
    readonly name: string;
    readonly platform: AttachedEnvironmentPlatform;
    /** Absolute path of the working directory tools start in. */
    readonly root: string;
    /**
     * Every directory the agent's file tools may use, when it is more than `root` alone. `root`
     * must lie inside a read-write entry. Without it the file tools use `root`, read-write. A host
     * whose environment is a disposable sandbox, such as a task container, declares `/` read-write
     * so the file tools reach what its shell already reaches; a host lending part of a machine
     * declares only the directories it lends. Send only when the gateway advertises
     * `attachedRoots`.
     * @minItems 1
     * @maxItems 32
     */
    readonly roots?: readonly AttachedEnvironmentRoot[];
    /**
     * Absolute, normalized paths inside the roots that the file tools must never use, such as a
     * grader's files or logs. Send only with `roots`.
     * @maxItems 64
     */
    readonly excluded?: readonly string[];
    /** What the environment is for and what it has installed, shown to the model. */
    readonly description?: string;
    /** Private responder capability. Send only when the gateway advertises scoped execution. */
    readonly verification?: AttachedEnvironmentVerification;
    /** Owner can extract bounded PDF text from an authorized workspace file in isolation. */
    readonly pdfText?: true;
    /** Owner can render a bounded physical PDF page from its authorized workspace. */
    readonly pdfPage?: true;
    /** Scoped owner can extract bounded text from an authorized legacy Excel workbook. */
    readonly excelText?: true;
    /**
     * Linux owner offers Nexa's preinstalled Roblox editor at
     * /usr/local/bin/nexa-roblox-editor with /usr/bin/python3 and ordinary workspace file
     * and command operations. Send only with `attachedRobloxStudio`. Each replica requires its own opt-in and its source's.
     * Account access and publication are separate permissions.
     */
    readonly robloxStudio?: true;
    /**
     * Private, distinct MCP server names available through this owner. Send only with
     * `attachedMcp`. Connection details stay with the host. Replicas may only offer servers
     * their source also offered. The host authorizes each operation on its own connection.
     */
    readonly mcpServers?: readonly string[];
    /**
     * The host can answer `replicate`, `promote` and `discard` for this environment under this
     * contract. Send only when the gateway advertises `attachedReplicas`.
     */
    readonly replication?: AttachedEnvironmentReplication;
    /** May retain a single-use sibling snapshot. Requires replication and attachedReplicaReservations. */
    readonly replicaReservations?: true;
    /**
     * Set when attaching a replica: the id of the environment it was replicated from, attached on
     * this same connection with `replication`. Send only when the gateway advertises
     * `attachedReplicas`.
     */
    readonly replicaOf?: string;
    /**
     * A stable key the client chooses for this environment. Attaching again with the same key by
     * the same principal (after a reconnect, a gateway restart or through another replica) returns
     * the same id, so the turns that named it continue; replayable operations waiting for the
     * environment are sent again under their original request ids, so a client that already ran
     * one answers it again without running it twice. A keyed environment outlives its connection
     * and is detached only by `environments.detach`. Never set on a replica. Send only when the
     * gateway advertises `attachedEnvironmentKeys`.
     *
     * @minLength 1
     * @maxLength 256
     */
    readonly key?: string;
}

/** An attached environment. */
export interface AttachedEnvironment {
    readonly id: string;
    readonly name: string;
    readonly platform: AttachedEnvironmentPlatform;
    readonly root: string;
    /** The directories its file tools may use, as declared; absent when they are `root` alone. */
    readonly roots?: readonly AttachedEnvironmentRoot[];
    /** Paths inside the roots its file tools never use, as declared. */
    readonly excluded?: readonly string[];
    readonly description?: string;
    /** The replication contract its host answers; absent when it cannot be replicated. */
    readonly replication?: AttachedEnvironmentReplication;
    /** May retain a single-use sibling snapshot. Requires replication and attachedReplicaReservations. */
    readonly replicaReservations?: true;
    /** For a replica, the id of the environment it was replicated from. */
    readonly replicaOf?: string;
}

/** Names one attached environment. */
export interface AttachedEnvironmentParams {
    readonly id: string;
}

/** Environments attached on this connection. */
export interface AttachedEnvironmentsPage {
    readonly items: readonly AttachedEnvironment[];
}

/** Runs a command. Without `argv` the command goes to the platform shell. */
export interface AttachedEnvironmentExec {
    readonly kind: 'exec';
    readonly command: string;
    readonly argv?: readonly string[];
    readonly cwd: string;
    readonly env?: Readonly<Record<string, string>>;
    readonly stdin?: string;
    /**
     * @minimum 1
     * @maximum 86400000
     * @TJS-type integer
     */
    readonly timeoutMs?: number;
    /** Requires the admitted responder to bound this exact command and join its owned process tree. */
    readonly verification?: AttachedEnvironmentVerification;
}

/** Reads a whole file. */
export interface AttachedEnvironmentRead {
    readonly kind: 'read';
    readonly path: string;
}

/** Extracts the text layer of a single authorized PDF. No file bytes leave the owner. */
export interface AttachedEnvironmentPdfText {
    readonly kind: 'pdf-text';
    /** Absolute path inside the attachment's readable workspace. */
    readonly path: string;
    /**
     * @minimum 1
     * @maximum 64
     * @TJS-type integer
     */
    readonly maxPages: number;
}

/**
 * Renders one physical page of an authorized PDF. The source file stays with the owner.
 */
export interface AttachedEnvironmentPdfPage {
    readonly kind: 'pdf-page';
    /**
     * Absolute path inside the attachment's readable workspace.
     * @minLength 1
     * @maxLength 4096
     */
    readonly path: string;
    /**
     * @minimum 1
     * @maximum 100000
     * @TJS-type integer
     */
    readonly page: number;
}

/** The maximum dimensions and bytes of a page image on the owner channel. */
export const AttachedEnvironmentPdfPageLimit = {
    Edge: 1600,
    ImageBytes: 393216,
    Base64Chars: 524288,
} as const;

/** Extracts text from an authorized legacy Excel workbook. The workbook stays with its owner. */
export interface AttachedEnvironmentExcelText {
    readonly kind: 'excel-text';
    /**
     * Absolute path inside the attachment's readable workspace.
     * @minLength 1
     * @maxLength 4096
     */
    readonly path: string;
    /**
     * @minimum 1
     * @maximum 2000
     * @TJS-type integer
     */
    readonly maxSheets: number;
}

/** Workbook bounds for attached owner responses. */
export const AttachedEnvironmentExcelTextLimit = {
    Sheets: 2000,
    TextChars: 10_000,
    PathChars: 4096,
} as const;

/**
 * Bounds on owner-hosted MCP operations. JsonBytes limits the UTF-8 encoding of each
 * arguments or result object. Oversize payloads fail as a whole, without truncation.
 */
export const AttachedEnvironmentMcpLimit = {
    Servers: 64,
    ServerChars: 256,
    ToolChars: 256,
    CursorChars: 4096,
    JsonBytes: 4_194_304,
    JsonDepth: 48,
    JsonNodes: 131_072,
} as const;

/** Fetch a page of tools from one server declared by the attachment owner. */
export interface AttachedEnvironmentMcpList {
    readonly kind: 'mcp-list';
    readonly server: string;
    /** Opaque nextCursor from the preceding tools/list result. */
    readonly cursor?: string;
}

/** Call one tool in the owner's MCP session. */
export interface AttachedEnvironmentMcpCall {
    readonly kind: 'mcp-call';
    readonly server: string;
    readonly name: string;
    readonly arguments: JsonObject;
}

/**
 * Complete tools/list or tools/call result, including metadata, structured output and
 * tool-level errors. Transport and JSON-RPC failures use an ordinary operation error.
 */
export interface AttachedEnvironmentMcpResult {
    readonly kind: 'mcp-result';
    readonly result: JsonObject;
}

/** Writes a whole file. */
export interface AttachedEnvironmentWrite {
    readonly kind: 'write';
    readonly path: string;
    /** File bytes, base64. */
    readonly data: string;
    /**
     * @minimum 0
     * @maximum 4095
     * @TJS-type integer
     */
    readonly mode?: number;
    /** Creates missing parent directories. */
    readonly parents?: boolean;
}

/** Lists a directory. */
export interface AttachedEnvironmentList {
    readonly kind: 'list';
    readonly path: string;
}

/** Describes one path. */
export interface AttachedEnvironmentStat {
    readonly kind: 'stat';
    readonly path: string;
}

/** Removes a path. */
export interface AttachedEnvironmentRemove {
    readonly kind: 'remove';
    readonly path: string;
    readonly recursive: boolean;
}

/**
 * Asks for an independent copy of this environment in its current state.
 *
 * @remarks
 * The client creates the copy, attaches it on the same connection with `replicaOf` set to this
 * environment's id, and answers with {@link AttachedEnvironmentReplicaResult}. Several replicate
 * requests may run at once. `unsupported` means this environment can never be replicated and
 * `unavailable` that it cannot be now (for example, no capacity); neither is worth retrying
 * immediately.
 */
export interface AttachedEnvironmentReplicate {
    readonly kind: 'replicate';
    /** Also request an optional sibling snapshot of the same pre-copy state. */
    readonly reserve?: true;
    /** A short name for the client's logs, such as "builder-2 codex". */
    readonly label?: string;
}

/** Consume a snapshot once on its original source. Never copy the current source as a fallback. */
export interface AttachedEnvironmentMaterialize {
    readonly kind: 'materialize';
    /**
     * Opaque identifier issued by this source on this connection.
     * @pattern ^reservation-[0-9a-f]{32}$
     * @maxLength 44
     */
    readonly reservation: string;
    /** A short name for the client's logs. */
    readonly label?: string;
}

/** Release an unused snapshot. Idempotent even when the snapshot was already consumed. */
export interface AttachedEnvironmentReleaseReservation {
    readonly kind: 'releaseReservation';
    /**
     * Opaque identifier issued by this source on this connection.
     * @pattern ^reservation-[0-9a-f]{32}$
     * @maxLength 44
     */
    readonly reservation: string;
}

/**
 * Makes this environment's files equal to one of its replicas'.
 *
 * @remarks
 * Every file, directory and link the replica created, changed or removed since it was created is
 * created, changed or removed here, with its mode and owner. When this environment was not changed
 * after the replica was made, its filesystem afterwards equals the replica's; paths only this
 * environment changed meanwhile keep their state. The replica stays attached and unchanged until
 * it is discarded. A promote that fails leaves this environment unchanged, except when its error
 * result sets `partial`.
 */
export interface AttachedEnvironmentPromote {
    readonly kind: 'promote';
    /** A replica of this environment, as returned by `replicate`. */
    readonly replicaId: string;
}

/**
 * Destroys one of this environment's replicas and detaches it.
 *
 * @remarks
 * Idempotent: a replica that is unknown or already gone is answered with `done` as well.
 */
export interface AttachedEnvironmentDiscard {
    readonly kind: 'discard';
    /** A replica of this environment, as returned by `replicate`. */
    readonly replicaId: string;
}

/** One operation Nexa asks the attaching client to run. */
export type AttachedEnvironmentOperation =
    | AttachedEnvironmentExec
    | AttachedEnvironmentRead
    | AttachedEnvironmentPdfText
    | AttachedEnvironmentPdfPage
    | AttachedEnvironmentExcelText
    | AttachedEnvironmentMcpList
    | AttachedEnvironmentMcpCall
    | AttachedEnvironmentWrite
    | AttachedEnvironmentList
    | AttachedEnvironmentStat
    | AttachedEnvironmentRemove
    | AttachedEnvironmentReplicate
    | AttachedEnvironmentMaterialize
    | AttachedEnvironmentReleaseReservation
    | AttachedEnvironmentPromote
    | AttachedEnvironmentDiscard;

/** The payload of an `environment.request` event. */
export interface AttachedEnvironmentRequestData {
    readonly environmentId: string;
    readonly requestId: string;
    readonly operation: AttachedEnvironmentOperation;
}

/** How a command ended, with its bounded output. */
export interface AttachedEnvironmentExecResult {
    readonly kind: 'exec';
    /** Null when the command ended on a signal or a timeout. */
    readonly exitCode: number | null;
    readonly signal: string | null;
    readonly timedOut: boolean;
    readonly stdout: string;
    readonly stderr: string;
    /** Supplied only for a scoped command. Confirmed means its entire owned process tree is gone. */
    readonly cleanup?: AttachedEnvironmentCleanup;
}

/** A file's bytes. */
export interface AttachedEnvironmentReadResult {
    readonly kind: 'read';
    /** File bytes, base64. */
    readonly data: string;
}

/** Bounded physical page text returned after the owner joins the source read and decoder. */
export interface AttachedEnvironmentPdfTextResult {
    readonly kind: 'pdf-text';
    /**
     * UTF-8 text separated by form feeds in physical page order.
     * @maxLength 10000
     */
    readonly text: string;
    /**
     * @minimum 1
     * @maximum 64
     * @TJS-type integer
     */
    readonly pages: number;
    readonly truncated: boolean;
}

/** The joined owner's PNG image of the requested physical page. */
export interface AttachedEnvironmentPdfPageResult {
    readonly kind: 'pdf-page';
    /**
     * Canonical base64-encoded PNG bytes.
     * @minLength 44
     * @maxLength 524288
     */
    readonly image: string;
    /**
     * @minimum 1
     * @maximum 100000
     * @TJS-type integer
     */
    readonly page: number;
}

/** Bounded worksheet text returned after the owner finishes the authorized decode. */
export interface AttachedEnvironmentExcelTextResult {
    readonly kind: 'excel-text';
    /**
     * The bounded text representing the decoded sheets.
     * @maxLength 10000
     */
    readonly text: string;
    /**
     * Number of sheets represented in the result.
     * @minimum 1
     * @maximum 2000
     * @TJS-type integer
     */
    readonly sheets: number;
    /** Whether the bounds excluded workbook content. */
    readonly truncated: boolean;
    /** Whether the text includes stored numeric formula results. */
    readonly includesNumericCaches: boolean;
}

/** A write, remove or discard finished. */
export interface AttachedEnvironmentDoneResult {
    readonly kind: 'done';
}

/** One directory entry. */
export interface AttachedEnvironmentEntry {
    readonly name: string;
    readonly type: 'file' | 'directory' | 'symlink' | 'other';
}

/** A directory listing. */
export interface AttachedEnvironmentListResult {
    readonly kind: 'list';
    readonly entries: readonly AttachedEnvironmentEntry[];
}

/** What one path is. */
export interface AttachedEnvironmentStatResult {
    readonly kind: 'stat';
    readonly type: 'file' | 'directory' | 'symlink' | 'other';
    /**
     * @minimum 0
     * @TJS-type integer
     */
    readonly size: number;
    /** Epoch milliseconds. */
    readonly modifiedAt: number;
    /**
     * @minimum 0
     * @maximum 65535
     * @TJS-type integer
     */
    readonly mode: number;
}

/** The replica a `replicate` created, already attached on the same connection. */
export interface AttachedEnvironmentReplicaResult {
    readonly kind: 'replica';
    /**
     * Optional sibling snapshot, returned only on an explicit reservation request.
     * @pattern ^reservation-[0-9a-f]{32}$
     * @maxLength 44
     */
    readonly reservation?: string;
    /** The replica as `environments.attach` returned it; its `replicaOf` names the source. */
    readonly environment: AttachedEnvironment;
    readonly processes: AttachedEnvironmentProcesses;
}

/** What a `promote` carried into the environment. */
export interface AttachedEnvironmentPromotedResult {
    readonly kind: 'promoted';
    readonly processes: AttachedEnvironmentProcesses;
    /**
     * Files, directories and links created or changed.
     * @minimum 0
     * @TJS-type integer
     */
    readonly written: number;
    /**
     * Paths removed; a removed directory counts once with everything in it.
     * @minimum 0
     * @TJS-type integer
     */
    readonly deleted: number;
    /**
     * Bytes of file content carried, when the host measures it.
     * @minimum 0
     * @TJS-type integer
     */
    readonly bytes?: number;
}

/** Why an operation failed. */
export const AttachedEnvironmentErrorCode = {
    NotFound: 'not-found',
    Denied: 'denied',
    Failed: 'failed',
    /** The environment can never perform this operation, such as a replicate its host cannot do. */
    Unsupported: 'unsupported',
    /** The environment cannot perform it now, such as a replicate without capacity. */
    Unavailable: 'unavailable',
} as const;

/** Union of {@link AttachedEnvironmentErrorCode} values. */
export type AttachedEnvironmentErrorCode =
    (typeof AttachedEnvironmentErrorCode)[keyof typeof AttachedEnvironmentErrorCode];

/** The operation failed. */
export interface AttachedEnvironmentErrorResult {
    readonly kind: 'error';
    readonly code: AttachedEnvironmentErrorCode;
    readonly message: string;
    /**
     * Only for a failed `promote`: the environment may have been partly changed before the failure
     * and could not be restored. Absent means it is unchanged.
     */
    readonly partial?: true;
}

/** Union of every operation result. */
export type AttachedEnvironmentResult =
    | AttachedEnvironmentExecResult
    | AttachedEnvironmentReadResult
    | AttachedEnvironmentPdfTextResult
    | AttachedEnvironmentPdfPageResult
    | AttachedEnvironmentExcelTextResult
    | AttachedEnvironmentMcpResult
    | AttachedEnvironmentDoneResult
    | AttachedEnvironmentListResult
    | AttachedEnvironmentStatResult
    | AttachedEnvironmentReplicaResult
    | AttachedEnvironmentPromotedResult
    | AttachedEnvironmentErrorResult;

/** Answers one `environment.request`. */
export interface AttachedEnvironmentRespondParams {
    readonly requestId: string;
    readonly result: AttachedEnvironmentResult;
}

/** The answer was accepted. */
export interface AttachedEnvironmentRespondResult {
    readonly accepted: boolean;
}

/** `environments.attach` contract. */
export interface EnvironmentsAttachMethod {
    readonly params: AttachEnvironmentParams;
    readonly result: AttachedEnvironment;
}

/** `environments.detach` contract. */
export interface EnvironmentsDetachMethod {
    readonly params: AttachedEnvironmentParams;
    readonly result: AttachedEnvironmentRespondResult;
}

/** `environments.list` contract. */
export interface EnvironmentsListMethod {
    readonly params: Readonly<Record<string, never>>;
    readonly result: AttachedEnvironmentsPage;
}

/** `environments.respond` contract. */
export interface EnvironmentsRespondMethod {
    readonly params: AttachedEnvironmentRespondParams;
    readonly result: AttachedEnvironmentRespondResult;
}

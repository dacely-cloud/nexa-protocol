// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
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
};
/** Supported command ownership contracts an attaching responder can implement. */
export const AttachedEnvironmentVerification = {
    ProcessTreeV1: 'process-tree-v1',
};
/** The responder's cleanup evidence for a scoped command. */
export const AttachedEnvironmentCleanup = {
    Confirmed: 'confirmed',
    Unconfirmed: 'unconfirmed',
};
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
};
/** Whether running processes were carried by a replicate or a promote. */
export const AttachedEnvironmentProcesses = {
    /** The processes running in the source run in the result too. */
    Carried: 'carried',
    /**
     * Only files were carried. A new replica runs only what its environment starts by itself; after
     * a promote the target keeps running its own processes, which may still use the old files.
     */
    NotCarried: 'not-carried',
};
/** What a declared root lets the agent's file tools do. */
export const AttachedEnvironmentRootAccess = {
    ReadWrite: 'read-write',
    ReadOnly: 'read-only',
};
/** The maximum dimensions and bytes of a page image on the owner channel. */
export const AttachedEnvironmentPdfPageLimit = {
    Edge: 1600,
    ImageBytes: 393216,
    Base64Chars: 524288,
};
/** Workbook bounds for attached owner responses. */
export const AttachedEnvironmentExcelTextLimit = {
    Sheets: 2000,
    TextChars: 10_000,
    PathChars: 4096,
};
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
};
/** Why an operation failed. */
export const AttachedEnvironmentErrorCode = {
    NotFound: 'not-found',
    Denied: 'denied',
    Failed: 'failed',
    /** The environment can never perform this operation, such as a replicate its host cannot do. */
    Unsupported: 'unsupported',
    /** The environment cannot perform it now, such as a replicate without capacity. */
    Unavailable: 'unavailable',
};

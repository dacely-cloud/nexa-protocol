# Attached environment replicas

A client that attaches its own environment (see `environments.attach` in the [RPC reference](methods.md)) can let
Nexa ask for **replicas** of it: independent copies in the same starting state. Maestro uses them to run
complementary builders side by side, each in its own replica, and then **promote** the winning replica's files into
the original environment and **discard** the rest. The types live in
`nexa-protocol/environments/AttachedEnvironmentTypes.js`.

## Capability

- The gateway advertises `hello.features.attachedReplicas`. Without it a client sends neither `replication` nor
  `replicaOf`, and the gateway never sends a replica operation.
- A client whose host can copy an environment attaches it with `replication: 'filesystem-v1'`
  ([AttachedEnvironmentReplication](protocol.md#attachedenvironmentreplication)). The attached view echoes it, so
  Nexa knows without a round trip whether it may ask. An environment attached without `replication` never receives
  `replicate`, `promote` or `discard`: a client that does not know these kinds would treat the event as a broken
  connection.

## Operations

The three basic operations are `environment.request` operations answered with `environments.respond`, and all three are sent to the
**source** environment, never to the replica.

| Operation                                                                       | Answer                                                                                                           |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `{ kind: 'replicate', label? }` ([↗](protocol.md#attachedenvironmentreplicate)) | `{ kind: 'replica', environment, processes }` ([↗](protocol.md#attachedenvironmentreplicaresult))                |
| `{ kind: 'promote', replicaId }` ([↗](protocol.md#attachedenvironmentpromote))  | `{ kind: 'promoted', processes, written, deleted, bytes? }` ([↗](protocol.md#attachedenvironmentpromotedresult)) |
| `{ kind: 'discard', replicaId }` ([↗](protocol.md#attachedenvironmentdiscard))  | `{ kind: 'done' }`                                                                                               |

### replicate

The client creates an independent copy of the source **in its state at the time of the request**, attaches it on the
**same connection** with `environments.attach` and `replicaOf` set to the source's id, and answers with the view that
call returned. The gateway accepts the answer only when that environment is attached on this connection with
`replicaOf` equal to the source. `label` is a short name for the client's logs. Several replicate requests may run at
once on one source; neither side limits how many. A replica may itself declare `replication`, and its own replicas
then name it in `replicaOf`.

`processes` says whether the processes running in the source run in the replica too (`carried`) or only its files
were copied (`not-carried`: the replica runs only what its environment starts by itself).

When the gateway does not accept the answer (`environments.respond` returns `accepted: false`, because the request
was cancelled or the turn ended), the client discards the replica it made, so a late answer never leaks one.

### Optional sibling snapshots

A client may declare `replicaReservations: true` on a replicating source only when the gateway advertises
both `attachedReplicas` and `attachedReplicaReservations`. Both sides must opt in. Without this agreement
the caller makes ordinary replicas before editing the source.

A `replicate` request with `reserve: true` creates a normal replica. Its answer may also include a
`reservation` for one independent sibling based on the same filesystem snapshot. If it is absent,
the caller can still make another ordinary replica before work starts. A reservation belongs to the
source connection and grants no operations on its own. Keep the identifier out of model context and logs.

- `materialize` with that reservation and an optional label consumes it once and returns an ordinary
  attached replica with its own permissions and verification binding. Changes made since the snapshot
  to the source or any replica must be absent. If the snapshot is lost, report an error. Never replace
  it with the source's current files.
- `releaseReservation` with that reservation returns `done` and frees the snapshot. Repeated release
  is harmless. Discarding a sibling leaves the snapshot intact. Release unclaimed snapshots on refusal,
  cancellation, detach and connection loss. Bound storage before offering the reservation.

### promote

Every file, directory and link the replica created, changed or removed **since it was created** is created, changed
or removed in the source, with its mode and owner. If the source was not changed after the replica was made, its
filesystem afterwards equals the replica's. Paths only the source changed meanwhile keep their own state.

- The replica stays attached and unchanged; promote does not consume it, so a failed promote can be retried and a
  replica can be promoted more than once.
- `written` counts files, directories and links created or changed, `deleted` counts removed paths (a removed
  directory counts once with everything in it), and `bytes` is the file content carried, when the host measures it.
- `processes: 'not-carried'` means the source keeps running its own processes, which may still use the old files;
  restart services that the promoted files concern.
- **Atomic from the caller's view.** A promote that fails leaves the source unchanged. The only exception is an error
  answer with `partial: true`: the source may have been partly changed and could not be restored.

### discard

Destroys the replica and detaches it. Idempotent: an unknown or already discarded replica is answered with `done`.
The client also discards every replica of a source when the source is detached or its connection closes.

## Errors

Errors are [AttachedEnvironmentErrorResult](protocol.md#attachedenvironmenterrorresult) answers with a typed `code`:

| Code          | Meaning                                                                                       |
| ------------- | --------------------------------------------------------------------------------------------- |
| `unsupported` | This environment can never do it (for example, its host cannot replicate this kind of setup). |
| `unavailable` | It cannot do it now, such as a replicate without capacity. Narrow the work rather than retry. |
| `not-found`   | `promote` named a replica this source does not have.                                          |
| `failed`      | It failed; `message` says why. On `promote`, `partial: true` marks a possibly changed source. |

Nothing in the contract bounds how long an operation may take; a replicate or a promote ends when the client
answers, the request is cancelled, or the environment closes.

## Scope

A replica is an ordinary environment of the connection that attached it. A turn that names the source in
`attachedEnvironments` may use the source's replicas without naming them: a replica inherits its source's turn
binding. Ids learned elsewhere still grant nothing, since every lookup names the connection.

## Filesystem

`filesystem-v1` covers the environment's filesystem as its host defines it, and the host documents what that is. A
container host covers the container's root filesystem and leaves separate mounts alone: `/proc`, `/sys`, `/dev`,
`/run`, bind-mounted files such as `/etc/hosts`, the harness's own log directories and volumes are neither compared
nor transferred.

## Hosts

nexa-transport's `AttachedEnvironmentHost` takes an optional replica provider; a client that supplies one declares
`replication` when the gateway supports it and gets the attach, answer, discard-on-refusal and discard-on-detach
behaviour above. The Terminal-Bench harness (`nerva-integration/maestro-bench`) implements replicas for every Harbor
environment type.

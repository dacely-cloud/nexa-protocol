# Nerva Meet

Group calls. Types: `meet/MeetTypes.js` (what is shown), `meet/MeetRequests.js` (what is asked), `meet/MeetEvents.js`
(what is told), `meet/MeetLimits.js` (bounds and share choices). Methods are listed in [methods.md](methods.md).

## Two connections

- **Gateway** (the usual RPC socket): who may be in, roles, waiting room, hands, chat, transcript, Nexa. It is the
  only authority. Each method checks the caller again.
- **Media server** (LiveKit, `livekit-client` 2.26.3): sound, pictures, who speaks, whether a track is on, quality
  of the line. The identity there is `participantId`. Room metadata, names and data messages there are unused; ignore them.

## Course

1. `meet.create` makes a meeting; the answer has its `invite`. `meet.preview` shows a meeting before joining.
2. `meet.join` answers `in`, `waiting`, or why not. While waiting, `admitted` or `refused` arrives as an event.
3. Connect the media client with `media.url` and `media.token` at once; the token lasts one minute.
   LiveKit renews it for a running connection.
4. Listen for `meet.event` before joining. Keep events that arrive before the answer, then use those above its `sequence`.
   They carry changes. `meeting` replaces the whole view, so there is nothing to merge.
5. Lost gateway socket: `meet.resume` with the `seat`. Lost media only: LiveKit returns by itself; when it gives up,
   `meet.resume` gives a new token. The place is kept for two minutes.
6. `meet.leave` leaves. The host leaving does not end the meeting; `meet.end` does. A meeting without people ends
   after five minutes.

An account is needed to join. Participants never see account ids, so people without one can be added later.

## Nexa

Everything it does in an account happens in the account of `nexa.invitedBy`, and only for what that person or a
`trusted` participant says, known by whose microphone it was. For anybody else it talks and looks up public things.
`listening` and `transcribing` must be visible to everybody all the time, in the preview as well.

Its voice is a track of the participant `nexa.participantId` with the source `microphone`.

## Errors

A refused entry is a result, not an error. Otherwise the usual gateway errors: `invalid-request` (malformed),
`forbidden` (not the host), `not-found` (no such meeting for this caller, or an unknown or
revoked invite; the two are not told apart), `conflict` (the meeting has ended, or somebody else invited Nexa),
`rate-limit`, `config` (no media server here).

# Nerva Meet

Group calls. Types: `meet/MeetTypes.js` (what is shown), `meet/MeetRequests.js` (what is asked), `meet/MeetEvents.js`
(what is told), `meet/MeetPlayerTypes.js` and `meet/MeetPlayerRequests.js` (what plays for everybody),
`meet/MeetLimits.js` (bounds and share choices). Methods are listed in [methods.md](methods.md).

## Connections

- **Gateway** (the usual RPC socket): who may be in, roles, waiting room, hands, chat, transcript, Nexa. It is the
  only authority. Each method checks the caller again.
- **Two media sockets** on the same host, path `/meet/media`: one for sound, one for pictures, so that a big picture
  never holds up speech. The gateway passes on encoded frames and never decodes a picture. See [Media](#media).

## Course

1. `meet.create` makes a meeting; the answer has its `invite`. `meet.preview` shows a meeting before joining.
2. `meet.join` and `meet.resume` answer `in`, `waiting`, or why not. `elsewhere` means that the meeting runs on
   the gateway behind the other address: offer to go there and join with the same invite or id. While waiting, `admitted` or `refused` arrives as an event.
3. Open the media sockets at once with `media.keys`; the keys last one minute and work once.
4. Listen for `meet.event` before joining. Keep events that arrive before the answer, then use those above its `sequence`.
   They carry changes. `meeting` replaces the whole view, so there is nothing to merge.
5. Lost gateway socket: `meet.resume` with the `seat`. Lost media socket: `meet.resume` gives new keys. The place is
   kept for two minutes.
6. `meet.leave` leaves. The host leaving does not end the meeting; `meet.end` does. A meeting without people ends
   after five minutes.

An account is needed to join. Participants never see account ids, so people without one can be added later.

## Nexa

Everything it does in an account happens in the account of `nexa.invitedBy`, and only for what that person
says, known by whose microphone it was. For anybody else it talks and looks up public things.
`listening` and `transcribing` must be visible to everybody all the time, in the preview as well.

Its voice is a track of the participant `nexa.participantId` with the source `microphone`.

## Player

A meeting has one player with one queue, `player` in the view (feature `meetPlayer`). The gateway keeps what plays
and where it is, and every client plays along. Nothing that plays ever passes through the gateway's storage.

- The place now is `position + (now - at) / 1000` while `playing`, by the clock of the gateway. Ask `meet.clock` a few
  times, take the answer with the shortest way, and ask again now and then. A new track has its `at` a moment ahead.
- `youtube`: play `videoId` in YouTube's own player, visible, with nothing over it.
- `file` (feature `meetPlayerFiles`): whoever added it sends it over the media sockets while it plays, a video as a
  `screen` source with its `screenSound`, music as `screenSound` alone. The others only play what arrives. The gateway
  never has the file. It leaves the queue with its owner, and only its owner reports its end.
- At the end of a track, or when its owner does not let it play here, send `meet.player.report`. Who may control the
  track sends it at once, everybody else a few seconds later, and only when it is still the same track with the same
  `at`. When a file of somebody else should have ended more than ten seconds ago, its owner's device is asleep, and
  the report of any other client counts.
- Play it at the person's own volume times `level / 50`, at most 100.
- Nexa puts its music into the same queue, and `addedBy` is then its participant. What somebody asks of it aloud needs
  the same say over the player as an order from their client.

`settings.play` decides who controls, and without it everybody does. Without a say over a track, an order is `forbidden`. A track can only be moved
past tracks that the caller controls as well, and `meet.player.stop` needs a say over everything that is still to come.
Who may not share a screen cannot add anything.

## Errors

A refused entry is a result, not an error. Otherwise the usual gateway errors: `invalid-request` (malformed),
`forbidden` (not the host), `not-found` (no such meeting for this caller, or an unknown or
revoked invite; the two are not told apart), `conflict` (the meeting has ended, or somebody else invited Nexa),
`rate-limit`, `config` (no meetings here).

## Media

Types: `meet/MeetMediaTypes.js` (messages), `meet/MeetMediaLimits.js` (bounds, times, close codes),
`meet/MeetMediaFrames.js` (binary messages: `split`, `read` and `MeetMediaJoiner`), `meet/MeetMediaMessages.js` (what
the gateway accepts). Text messages are control JSON, binary messages are media. Compression is off.

### Opening

1. Connect without anything secret in the address. The gateway checks the origin.
2. Send `hello` with the key of the lane. A key belongs to one person, window, meeting and lane, and works once.
3. `ready` comes, then the full `tracks` list of the lane, again after each change. Nothing else counts before `hello`.

Send `ping` every two seconds; a socket silent for 15 seconds is closed. The close codes are in `MeetMediaClose`.
After a lost socket, take new keys, say `hello`, and `publish` with the same `ref`: within 20 seconds the tracks keep
their ids. The others go on at the next key frame.

### Frames

Big endian, 20 bytes, then the encoded data:

| Byte | Field    |                                                         |
| ---- | -------- | ------------------------------------------------------- |
| 0    | version  | 1                                                       |
| 1    | flags    | 1 key frame, 2 no other frame refers to it, 4 last part |
| 2    | track    | u16, given by the gateway                               |
| 4    | sequence | u32, one for each frame, the same in all its parts      |
| 8    | time     | u64, microseconds of the sender's clock                 |
| 16   | part     | u16, from 0                                             |
| 18   | reserved | 0                                                       |

Pictures are split into parts of up to 64 KiB, so that a big one is passed on while it still arrives. A frame may
stop in the middle; throw it away when a part of a newer one comes. Sound is always one part: Opus, 48 kHz, 20 ms.

### Sending

`publish` a source with all its layers; `published` gives each layer its track. Layer 0 is the smallest. `configure`
comes before the key frame with a new format. `idle` says that nobody watches a layer. On `keyframe`, make one.
`codecs` lists what everybody can decode. `received` tells each second what arrived, to judge the own line by.

What a person may send is decided by the meeting. A frame for a track of somebody else closes the socket. After
`silenced`, nothing of the source is passed on until its sender says `mute` with `muted: false`, and not at all while
it is `blocked`. Frames that were on their way are ignored without harm.

### Receiving

Sound of everybody comes by itself. Pictures come for the tracks in `watch`, which is always the whole list. Each
begins with a key frame.

Confirm with `got` how many bytes of binary messages arrived on this socket altogether: after every 64 KiB, and every
100 ms while something arrives. What is not confirmed counts as on its way. When that is too much, pictures are left
out up to the next key frame, and old sound is left out, so that the delay never grows. `behind` tells it; choose
smaller layers then.

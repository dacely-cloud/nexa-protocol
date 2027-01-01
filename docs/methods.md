# RPC reference

All 361 gateway methods. `connect` is managed by `NexaClient.connect` in nexa-transport; the remaining 360 use `client.call(Method.Name, params)`. The method catalog is `nexa-protocol/gateway/Method.js` and the parameter and result types come from `nexa-protocol/gateway/ProtocolTypes.js`. Examples are independent templates; replace identifiers and values before calling. Administrative and destructive methods change server state. Availability depends on the authenticated identity, scopes, and server policy.

- [account.storage](#accountstorage)
- [accounts.create](#accountscreate)
- [accounts.list](#accountslist)
- [accounts.remove](#accountsremove)
- [accounts.usage](#accountsusage)
- [agent.ask](#agentask)
- [agent.profiles.create](#agentprofilescreate)
- [agent.profiles.delete](#agentprofilesdelete)
- [agent.profiles.list](#agentprofileslist)
- [agent.profiles.update](#agentprofilesupdate)
- [agent.profiles.upgrade](#agentprofilesupgrade)
- [agent.steer](#agentsteer)
- [agent.stream](#agentstream)
- [agents.define](#agentsdefine)
- [agents.list](#agentslist)
- [approvals.list](#approvalslist)
- [approvals.resolve](#approvalsresolve)
- [artifacts.share.get](#artifactsshareget)
- [artifacts.share.list](#artifactssharelist)
- [artifacts.share.publishSnapshot](#artifactssharepublishsnapshot)
- [artifacts.share.rotate](#artifactssharerotate)
- [artifacts.share.set](#artifactsshareset)
- [channels.deadLetters.list](#channelsdeadletterslist)
- [channels.list](#channelslist)
- [channels.status](#channelsstatus)
- [config.get](#configget)
- [config.set](#configset)
- [config.unset](#configunset)
- [connect](#connect)
- [connections.applications.activity](#connectionsapplicationsactivity)
- [connections.applications.check](#connectionsapplicationscheck)
- [connections.applications.logout](#connectionsapplicationslogout)
- [connections.applications.setup](#connectionsapplicationssetup)
- [connections.applications.stop](#connectionsapplicationsstop)
- [connections.health](#connectionshealth)
- [connections.models.list](#connectionsmodelslist)
- [connections.tools.install](#connectionstoolsinstall)
- [connections.tools.remove](#connectionstoolsremove)
- [connections.tools.status](#connectionstoolsstatus)
- [connectors.context.check](#connectorscontextcheck)
- [connectors.execution](#connectorsexecution)
- [connectors.execution.cancel](#connectorsexecutioncancel)
- [connectors.execution.get](#connectorsexecutionget)
- [connectors.execution.jobs](#connectorsexecutionjobs)
- [connectors.execution.output](#connectorsexecutionoutput)
- [connectors.execution.submit](#connectorsexecutionsubmit)
- [connectors.files.get](#connectorsfilesget)
- [connectors.files.submit](#connectorsfilessubmit)
- [connectors.filesystem](#connectorsfilesystem)
- [connectors.get](#connectorsget)
- [connectors.host.result](#connectorshostresult)
- [connectors.host.status](#connectorshoststatus)
- [connectors.host.submit](#connectorshostsubmit)
- [connectors.instructions.get](#connectorsinstructionsget)
- [connectors.instructions.update](#connectorsinstructionsupdate)
- [connectors.inventory](#connectorsinventory)
- [connectors.link.approve](#connectorslinkapprove)
- [connectors.link.deny](#connectorslinkdeny)
- [connectors.link.review](#connectorslinkreview)
- [connectors.list](#connectorslist)
- [connectors.revoke](#connectorsrevoke)
- [connectors.workspace.catalog](#connectorsworkspacecatalog)
- [connectors.workspace.clear](#connectorsworkspaceclear)
- [connectors.workspace.create](#connectorsworkspacecreate)
- [connectors.workspace.get](#connectorsworkspaceget)
- [connectors.workspace.preference.get](#connectorsworkspacepreferenceget)
- [connectors.workspace.preference.set](#connectorsworkspacepreferenceset)
- [connectors.workspace.select](#connectorsworkspaceselect)
- [connectors.workspace.select-host](#connectorsworkspaceselect-host)
- [connectors.workspace.select-joint](#connectorsworkspaceselect-joint)
- [credit.budgets](#creditbudgets)
- [credit.removeBudget](#creditremovebudget)
- [credit.resetAllowance](#creditresetallowance)
- [credit.resetHistory](#creditresethistory)
- [credit.resets](#creditresets)
- [credit.setBudget](#creditsetbudget)
- [credit.spend](#creditspend)
- [credit.summary](#creditsummary)
- [credit.wallet](#creditwallet)
- [credit.walletHistory](#creditwallethistory)
- [data.upload.cancel](#datauploadcancel)
- [data.upload.create](#datauploadcreate)
- [data.upload.finish](#datauploadfinish)
- [data.upload.select](#datauploadselect)
- [data.upload.start](#datauploadstart)
- [data.upload.target](#datauploadtarget)
- [decision.run](#decisionrun)
- [design.arrange](#designarrange)
- [design.asset.cancel](#designassetcancel)
- [design.asset.chunk](#designassetchunk)
- [design.asset.finish](#designassetfinish)
- [design.asset.list](#designassetlist)
- [design.asset.read](#designassetread)
- [design.asset.remove](#designassetremove)
- [design.asset.start](#designassetstart)
- [design.asset.thumbnail](#designassetthumbnail)
- [design.canvas](#designcanvas)
- [design.canvas.metrics](#designcanvasmetrics)
- [design.changes](#designchanges)
- [design.clipboard.copy](#designclipboardcopy)
- [design.clipboard.cut](#designclipboardcut)
- [design.clipboard.paste](#designclipboardpaste)
- [design.colors](#designcolors)
- [design.comment.text](#designcommenttext)
- [design.comments](#designcomments)
- [design.component](#designcomponent)
- [design.create](#designcreate)
- [design.delete](#designdelete)
- [design.duplicate](#designduplicate)
- [design.events](#designevents)
- [design.font.list](#designfontlist)
- [design.font.read](#designfontread)
- [design.import](#designimport)
- [design.layout](#designlayout)
- [design.layout.preview](#designlayoutpreview)
- [design.list](#designlist)
- [design.pattern.tile](#designpatterntile)
- [design.read](#designread)
- [design.save](#designsave)
- [design.svg.import](#designsvgimport)
- [design.text.window](#designtextwindow)
- [design.transfer](#designtransfer)
- [design.undo](#designundo)
- [design.view](#designview)
- [devices.approve](#devicesapprove)
- [devices.list](#deviceslist)
- [devices.reject](#devicesreject)
- [devices.revoke](#devicesrevoke)
- [environment.admin.fleet](#environmentadminfleet)
- [environment.admin.hostProvisioning](#environmentadminhostprovisioning)
- [environment.admin.inspect](#environmentadmininspect)
- [environment.admin.mutate](#environmentadminmutate)
- [environment.admin.network](#environmentadminnetwork)
- [environment.admin.operation](#environmentadminoperation)
- [environment.admin.usage](#environmentadminusage)
- [environment.prepare](#environmentprepare)
- [environment.status](#environmentstatus)
- [environment.usage](#environmentusage)
- [environment.visit](#environmentvisit)
- [environments.attach](#environmentsattach)
- [environments.detach](#environmentsdetach)
- [environments.list](#environmentslist)
- [environments.respond](#environmentsrespond)
- [health](#health)
- [jobs.add](#jobsadd)
- [jobs.list](#jobslist)
- [jobs.remove](#jobsremove)
- [logs.tail](#logstail)
- [luau.editor.close](#luaueditorclose)
- [luau.editor.commit](#luaueditorcommit)
- [luau.editor.completion](#luaueditorcompletion)
- [luau.editor.definition](#luaueditordefinition)
- [luau.editor.hover](#luaueditorhover)
- [luau.editor.stage](#luaueditorstage)
- [luau.editor.start](#luaueditorstart)
- [maestro.linkedComputers.noticed](#maestrolinkedcomputersnoticed)
- [maestro.models.list](#maestromodelslist)
- [maestro.policy.get](#maestropolicyget)
- [maestro.policy.set](#maestropolicyset)
- [media.acknowledge](#mediaacknowledge)
- [meet.admit](#meetadmit)
- [meet.chat.read](#meetchatread)
- [meet.chat.send](#meetchatsend)
- [meet.clean](#meetclean)
- [meet.clock](#meetclock)
- [meet.create](#meetcreate)
- [meet.delete](#meetdelete)
- [meet.end](#meetend)
- [meet.get](#meetget)
- [meet.hand](#meethand)
- [meet.invite.renew](#meetinviterenew)
- [meet.invite.revoke](#meetinviterevoke)
- [meet.join](#meetjoin)
- [meet.leave](#meetleave)
- [meet.list](#meetlist)
- [meet.nexa.clear](#meetnexaclear)
- [meet.nexa.hush](#meetnexahush)
- [meet.nexa.remove](#meetnexaremove)
- [meet.nexa.set](#meetnexaset)
- [meet.nexa.show](#meetnexashow)
- [meet.nexa.tile](#meetnexatile)
- [meet.player.add](#meetplayeradd)
- [meet.player.go](#meetplayergo)
- [meet.player.move](#meetplayermove)
- [meet.player.remove](#meetplayerremove)
- [meet.player.report](#meetplayerreport)
- [meet.player.set](#meetplayerset)
- [meet.player.stop](#meetplayerstop)
- [meet.preview](#meetpreview)
- [meet.refuse](#meetrefuse)
- [meet.remove](#meetremove)
- [meet.resume](#meetresume)
- [meet.silence](#meetsilence)
- [meet.transcript.delete](#meettranscriptdelete)
- [meet.transcript.read](#meettranscriptread)
- [meet.unblock](#meetunblock)
- [meet.update](#meetupdate)
- [processes.input](#processesinput)
- [processes.list](#processeslist)
- [processes.log](#processeslog)
- [processes.resize](#processesresize)
- [processes.stop](#processesstop)
- [redteam.get](#redteamget)
- [redteam.list](#redteamlist)
- [redteam.start](#redteamstart)
- [redteam.stop](#redteamstop)
- [redteam.update](#redteamupdate)
- [reverse.browser](#reversebrowser)
- [reverse.browser.modules](#reversebrowsermodules)
- [reverse.browser.screenshot](#reversebrowserscreenshot)
- [reverse.browser.sources](#reversebrowsersources)
- [reverse.browser.storage](#reversebrowserstorage)
- [reverse.browser.storage.comparison](#reversebrowserstoragecomparison)
- [reverse.browser.structure](#reversebrowserstructure)
- [reverse.browser.webmcp](#reversebrowserwebmcp)
- [reverse.catalog](#reversecatalog)
- [reverse.evidence](#reverseevidence)
- [reverse.functions](#reversefunctions)
- [reverse.graph](#reversegraph)
- [reverse.inspect](#reverseinspect)
- [reverse.network](#reversenetwork)
- [reverse.network.detail](#reversenetworkdetail)
- [roblox.credentials.remove](#robloxcredentialsremove)
- [roblox.credentials.set](#robloxcredentialsset)
- [roblox.credentials.status](#robloxcredentialsstatus)
- [roblox.preview.asset](#robloxpreviewasset)
- [roblox.preview.fault](#robloxpreviewfault)
- [roblox.preview.import](#robloxpreviewimport)
- [roblox.telemetry.funnel](#robloxtelemetryfunnel)
- [roblox.telemetry.performance](#robloxtelemetryperformance)
- [roblox.telemetry.projects](#robloxtelemetryprojects)
- [sessions.board](#sessionsboard)
- [sessions.delete](#sessionsdelete)
- [sessions.download](#sessionsdownload)
- [sessions.file.delete](#sessionsfiledelete)
- [sessions.file.link](#sessionsfilelink)
- [sessions.files](#sessionsfiles)
- [sessions.get](#sessionsget)
- [sessions.input](#sessionsinput)
- [sessions.list](#sessionslist)
- [sessions.maestro.steer](#sessionsmaestrosteer)
- [sessions.messages](#sessionsmessages)
- [sessions.pin](#sessionspin)
- [sessions.pins](#sessionspins)
- [sessions.planning](#sessionsplanning)
- [sessions.rename](#sessionsrename)
- [sessions.retry](#sessionsretry)
- [sessions.share.get](#sessionsshareget)
- [sessions.share.list](#sessionssharelist)
- [sessions.share.preview](#sessionssharepreview)
- [sessions.share.publication](#sessionssharepublication)
- [sessions.share.rotate](#sessionssharerotate)
- [sessions.share.set](#sessionsshareset)
- [sessions.share.update](#sessionsshareupdate)
- [sessions.site](#sessionssite)
- [sessions.sprint](#sessionssprint)
- [sessions.subscribe](#sessionssubscribe)
- [sessions.transcript](#sessionstranscript)
- [sessions.turnReceipt](#sessionsturnreceipt)
- [sessions.unpin](#sessionsunpin)
- [sessions.unsubscribe](#sessionsunsubscribe)
- [sessions.versions](#sessionsversions)
- [sessions.watcherParticipants](#sessionswatcherparticipants)
- [shares.create](#sharescreate)
- [shares.list](#shareslist)
- [shares.remove](#sharesremove)
- [shares.setMember](#sharessetmember)
- [tasks.cancel](#taskscancel)
- [tasks.get](#tasksget)
- [tasks.list](#taskslist)
- [teams.create](#teamscreate)
- [teams.list](#teamslist)
- [teams.remove](#teamsremove)
- [teams.setMember](#teamssetmember)
- [voice.audio](#voiceaudio)
- [voice.calls.delete](#voicecallsdelete)
- [voice.calls.export](#voicecallsexport)
- [voice.calls.list](#voicecallslist)
- [voice.calls.read](#voicecallsread)
- [voice.companion.confirm](#voicecompanionconfirm)
- [voice.companion.interrupt](#voicecompanioninterrupt)
- [voice.companion.queue](#voicecompanionqueue)
- [voice.companion.result](#voicecompanionresult)
- [voice.companion.start](#voicecompanionstart)
- [voice.companion.view](#voicecompanionview)
- [voice.sample.delete](#voicesampledelete)
- [voice.sample.read](#voicesampleread)
- [voice.sample.save](#voicesamplesave)
- [voice.start](#voicestart)
- [voice.stop](#voicestop)
- [voice.transcribe](#voicetranscribe)
- [web.picture](#webpicture)
- [workflows.attention.list](#workflowsattentionlist)
- [workflows.catalog](#workflowscatalog)
- [workflows.create](#workflowscreate)
- [workflows.delete](#workflowsdelete)
- [workflows.list](#workflowslist)
- [workflows.models](#workflowsmodels)
- [workflows.models.image.quote](#workflowsmodelsimagequote)
- [workflows.models.image.resolve](#workflowsmodelsimageresolve)
- [workflows.models.refresh](#workflowsmodelsrefresh)
- [workflows.models.resolve](#workflowsmodelsresolve)
- [workflows.planning.cancel](#workflowsplanningcancel)
- [workflows.planning.history](#workflowsplanninghistory)
- [workflows.planning.read](#workflowsplanningread)
- [workflows.planning.send](#workflowsplanningsend)
- [workflows.planning.sources](#workflowsplanningsources)
- [workflows.publications.check](#workflowspublicationscheck)
- [workflows.publications.list](#workflowspublicationslist)
- [workflows.publications.publish](#workflowspublicationspublish)
- [workflows.publications.read](#workflowspublicationsread)
- [workflows.publications.run](#workflowspublicationsrun)
- [workflows.read](#workflowsread)
- [workflows.record](#workflowsrecord)
- [workflows.records](#workflowsrecords)
- [workflows.runs.agent.control](#workflowsrunsagentcontrol)
- [workflows.runs.agent.input](#workflowsrunsagentinput)
- [workflows.runs.agent.read](#workflowsrunsagentread)
- [workflows.runs.approval.decide](#workflowsrunsapprovaldecide)
- [workflows.runs.artifact](#workflowsrunsartifact)
- [workflows.runs.artifacts](#workflowsrunsartifacts)
- [workflows.runs.attempts](#workflowsrunsattempts)
- [workflows.runs.cancel](#workflowsrunscancel)
- [workflows.runs.events](#workflowsrunsevents)
- [workflows.runs.inputs](#workflowsrunsinputs)
- [workflows.runs.list](#workflowsrunslist)
- [workflows.runs.loopPricing](#workflowsrunslooppricing)
- [workflows.runs.loopSpending](#workflowsrunsloopspending)
- [workflows.runs.output](#workflowsrunsoutput)
- [workflows.runs.question.answer](#workflowsrunsquestionanswer)
- [workflows.runs.question.read](#workflowsrunsquestionread)
- [workflows.runs.questions](#workflowsrunsquestions)
- [workflows.runs.read](#workflowsrunsread)
- [workflows.runs.start](#workflowsrunsstart)
- [workflows.runs.steps](#workflowsrunssteps)
- [workflows.runs.terminal.command](#workflowsrunsterminalcommand)
- [workflows.runs.terminal.read](#workflowsrunsterminalread)
- [workflows.runs.usage](#workflowsrunsusage)
- [workflows.runs.usageBreakdown](#workflowsrunsusagebreakdown)
- [workflows.save](#workflowssave)
- [workflows.schedules.disable](#workflowsschedulesdisable)
- [workflows.schedules.enable](#workflowsschedulesenable)
- [workflows.schedules.preview](#workflowsschedulespreview)
- [workflows.schedules.read](#workflowsschedulesread)
- [workflows.validate](#workflowsvalidate)
- [workspace.files.cancel](#workspacefilescancel)
- [workspace.files.chunk](#workspacefileschunk)
- [workspace.files.create](#workspacefilescreate)
- [workspace.files.finish](#workspacefilesfinish)
- [workspace.files.list](#workspacefileslist)
- [workspace.files.mkdir](#workspacefilesmkdir)
- [workspace.files.read](#workspacefilesread)
- [workspace.files.remove](#workspacefilesremove)
- [workspace.files.rename](#workspacefilesrename)
- [workspace.files.start](#workspacefilesstart)
- [workspaces.create](#workspacescreate)
- [workspaces.describe](#workspacesdescribe)
- [workspaces.destroy](#workspacesdestroy)
- [workspaces.list](#workspaceslist)
- [workspaces.page](#workspacespage)
- [workspaces.visit](#workspacesvisit)

## account.storage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AccountStorage> = {};
const result: ResultOf<typeof Method.AccountStorage> = await client.call(
    Method.AccountStorage,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [AccountStorageResult](protocol.md#accountstorageresult).

## accounts.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AccountsCreate> = {
    displayName: 'YOUR_DISPLAYNAME',
};
const result: ResultOf<typeof Method.AccountsCreate> = await client.call(
    Method.AccountsCreate,
    params,
);
```

Parameters: [AccountCreateParams](protocol.md#accountcreateparams).

| Field         | Required | Type     | Description |
| ------------- | -------- | -------- | ----------- |
| `displayName` | Yes      | `string` |             |
| `localId`     | No       | `string` |             |
| `model`       | No       | `string` |             |
| `role`        | No       | `string` |             |

Result: [AccountSummary](protocol.md#accountsummary).

## accounts.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AccountsList> = {};
const result: ResultOf<typeof Method.AccountsList> = await client.call(Method.AccountsList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [AccountSummary](protocol.md#accountsummary).

## accounts.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AccountsRemove> = {
    principalId: 'YOUR_PRINCIPALID',
};
const result: ResultOf<typeof Method.AccountsRemove> = await client.call(
    Method.AccountsRemove,
    params,
);
```

Parameters: [AccountRemoveParams](protocol.md#accountremoveparams).

| Field             | Required | Type      | Description                                                  |
| ----------------- | -------- | --------- | ------------------------------------------------------------ |
| `principalId`     | Yes      | `string`  |                                                              |
| `removeWorkspace` | No       | `boolean` | Whether the workspace directory goes too. Defaults to FALSE. |

Result: [OkResult](protocol.md#okresult).

## accounts.usage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AccountsUsage> = {};
const result: ResultOf<typeof Method.AccountsUsage> = await client.call(
    Method.AccountsUsage,
    params,
);
```

Parameters: [AccountsUsageParams](protocol.md#accountsusageparams).

| Field    | Required | Type     | Description                                |
| -------- | -------- | -------- | ------------------------------------------ |
| `fromMs` | No       | `number` |                                            |
| `toMs`   | No       | `number` |                                            |
| `userId` | No       | `string` | One account, or every account when absent. |

Result: [AccountsUsageResult](protocol.md#accountsusageresult).

## agent.ask

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentAsk> = {
    message: 'Your request',
};
const result: ResultOf<typeof Method.AgentAsk> = await client.call(Method.AgentAsk, params);
```

With a personal API key, omit `userId`; the gateway uses the authenticated identity. A display name such as `Ralph` is not the internal principal `user:ralph`.

Parameters: [AskParams](protocol.md#askparams).

| Field                  | Required | Type                                                        | Description                                                                                              |
| ---------------------- | -------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `agentId`              | No       | `string`                                                    |                                                                                                          |
| `attachedEnvironments` | No       | Array of `string`                                           | Environments this connection attached that the turn may work in; the first is the main workspace.        |
| `attachments`          | No       | Array of [InboundAttachment](protocol.md#inboundattachment) | User-authored image, video, document, and text blocks, in display order.                                 |
| `conversationId`       | No       | `string`                                                    | Continues an existing conversation.                                                                      |
| `cwd`                  | No       | `string`                                                    | Where tools operate.                                                                                     |
| `maestro`              | No       | [MaestroTurnOptions](protocol.md#maestroturnoptions)        | Per-turn Maestro options; used only when `model` selects Maestro.                                        |
| `message`              | Yes      | `string`                                                    | User text; may be blank when at least one attachment contains content.                                   |
| `model`                | No       | [ChatModelSelection](protocol.md#chatmodelselection)        | A model the user connected with their own key or subscription; absent selects the Nexa model.            |
| `modelReview`          | No       | `boolean`                                                   | Optional AI completion audit for this turn; local execution checks always remain enabled.                |
| `reasoningEffort`      | No       | [ReasoningEffort](protocol.md#reasoningeffort)              | Per-turn reasoning preference; never changes the saved agent configuration.                              |
| `responseFormat`       | No       | `"json"` / `"text"`                                         | Final answer format; JSON mode does not disable tools or verification.                                   |
| `safeguardFallback`    | No       | [SafeguardFallback](protocol.md#safeguardfallback)          | Answers messages a selected subscription model declines on a safety refusal; absent reports the refusal. |
| `targetTimeSeconds`    | No       | `integer`                                                   | Soft task time target in seconds; never a cancellation deadline.                                         |
| `uploadedSources`      | No       | Array of `string`                                           | Opaque completed uploads; not storage paths or authorization.                                            |
| `userId`               | No       | `string`                                                    | The principal the turn is billed and authorized as.                                                      |
| `userRegion`           | No       | [UserRegion](protocol.md#userregion)                        | Coarse regional preferences, never authorization or precise location.                                    |
| `webPolicy`            | No       | [TurnWebPolicy](protocol.md#turnwebpolicy)                  | Sources the turn's web tools may not reach; send only when the gateway advertises `webPolicy`.           |

Result: [AskResult](protocol.md#askresult).

## agent.profiles.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentProfilesCreate> = {
    expectedDirectoryRevision: 'YOUR_EXPECTEDDIRECTORYREVISION',
    profile: {
        description: 'YOUR_DESCRIPTION',
        instructions: 'YOUR_INSTRUCTIONS',
        model: 'YOUR_MODEL',
        name: 'YOUR_NAME',
        provider: 'YOUR_PROVIDER',
        tools: [],
    },
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.AgentProfilesCreate> = await client.call(
    Method.AgentProfilesCreate,
    params,
);
```

Parameters: [AgentProfileCreateParams](protocol.md#agentprofilecreateparams).

| Field                       | Required | Type                                               | Description                                                         |
| --------------------------- | -------- | -------------------------------------------------- | ------------------------------------------------------------------- |
| `expectedDirectoryRevision` | Yes      | `string`                                           | Directory revision captured when this creation was prepared.        |
| `profile`                   | Yes      | [AgentProfileInput](protocol.md#agentprofileinput) |                                                                     |
| `requestId`                 | Yes      | `string`                                           | Stable creation identity reused after an ambiguous acknowledgement. |

Result: [AgentProfilesResult](protocol.md#agentprofilesresult).

## agent.profiles.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentProfilesDelete> = {
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.AgentProfilesDelete> = await client.call(
    Method.AgentProfilesDelete,
    params,
);
```

Parameters: [AgentProfileDeleteParams](protocol.md#agentprofiledeleteparams).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `expectedRevision` | Yes      | `string` |             |
| `id`               | Yes      | `string` |             |

Result: [AgentProfilesResult](protocol.md#agentprofilesresult).

## agent.profiles.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentProfilesList> = {};
const result: ResultOf<typeof Method.AgentProfilesList> = await client.call(
    Method.AgentProfilesList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [AgentProfilesResult](protocol.md#agentprofilesresult).

## agent.profiles.update

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentProfilesUpdate> = {
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    profile: {
        description: 'YOUR_DESCRIPTION',
        instructions: 'YOUR_INSTRUCTIONS',
        model: 'YOUR_MODEL',
        name: 'YOUR_NAME',
        provider: 'YOUR_PROVIDER',
        tools: [],
    },
};
const result: ResultOf<typeof Method.AgentProfilesUpdate> = await client.call(
    Method.AgentProfilesUpdate,
    params,
);
```

Parameters: [AgentProfileUpdateParams](protocol.md#agentprofileupdateparams).

| Field              | Required | Type                                               | Description |
| ------------------ | -------- | -------------------------------------------------- | ----------- |
| `expectedRevision` | Yes      | `string`                                           |             |
| `id`               | Yes      | `string`                                           |             |
| `profile`          | Yes      | [AgentProfileInput](protocol.md#agentprofileinput) |             |

Result: [AgentProfilesResult](protocol.md#agentprofilesresult).

## agent.profiles.upgrade

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentProfilesUpgrade> = {
    expectedDirectoryRevision: 'YOUR_EXPECTEDDIRECTORYREVISION',
};
const result: ResultOf<typeof Method.AgentProfilesUpgrade> = await client.call(
    Method.AgentProfilesUpgrade,
    params,
);
```

Parameters: [AgentProfileUpgradeParams](protocol.md#agentprofileupgradeparams).

| Field                       | Required | Type     | Description |
| --------------------------- | -------- | -------- | ----------- |
| `expectedDirectoryRevision` | Yes      | `string` |             |

Result: [AgentProfilesResult](protocol.md#agentprofilesresult).

## agent.steer

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentSteer> = {
    message: 'Your request',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.AgentSteer> = await client.call(Method.AgentSteer, params);
```

Parameters: [SteerParams](protocol.md#steerparams).

| Field     | Required | Type                                                | Description |
| --------- | -------- | --------------------------------------------------- | ----------- |
| `images`  | No       | Array of [SteeringImage](protocol.md#steeringimage) |             |
| `message` | Yes      | `string`                                            |             |
| `runId`   | Yes      | `string`                                            |             |
| `target`  | No       | [SteeringTarget](protocol.md#steeringtarget)        |             |

Result: [SteerResult](protocol.md#steerresult).

## agent.stream

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentStream> = {
    message: 'Your request',
};
const result: ResultOf<typeof Method.AgentStream> = await client.call(Method.AgentStream, params);
```

With a personal API key, omit `userId`; the gateway uses the authenticated identity. A display name such as `Ralph` is not the internal principal `user:ralph`.

Parameters: [StreamParams](protocol.md#streamparams).

| Field                  | Required | Type                                                        | Description                                                                                              |
| ---------------------- | -------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `agentId`              | No       | `string`                                                    |                                                                                                          |
| `attachedEnvironments` | No       | Array of `string`                                           | Environments this connection attached that the turn may work in; the first is the main workspace.        |
| `attachments`          | No       | Array of [InboundAttachment](protocol.md#inboundattachment) | User-authored image, video, document, and text blocks, in display order.                                 |
| `conversationId`       | No       | `string`                                                    | Continues an existing conversation.                                                                      |
| `cwd`                  | No       | `string`                                                    | Where tools operate.                                                                                     |
| `maestro`              | No       | [MaestroTurnOptions](protocol.md#maestroturnoptions)        | Per-turn Maestro options; used only when `model` selects Maestro.                                        |
| `message`              | Yes      | `string`                                                    | User text; may be blank when at least one attachment contains content.                                   |
| `model`                | No       | [ChatModelSelection](protocol.md#chatmodelselection)        | A model the user connected with their own key or subscription; absent selects the Nexa model.            |
| `modelReview`          | No       | `boolean`                                                   | Optional AI completion audit for this turn; local execution checks always remain enabled.                |
| `reasoningEffort`      | No       | [ReasoningEffort](protocol.md#reasoningeffort)              | Per-turn reasoning preference; never changes the saved agent configuration.                              |
| `responseFormat`       | No       | `"json"` / `"text"`                                         | Final answer format; JSON mode does not disable tools or verification.                                   |
| `safeguardFallback`    | No       | [SafeguardFallback](protocol.md#safeguardfallback)          | Answers messages a selected subscription model declines on a safety refusal; absent reports the refusal. |
| `streamId`             | No       | `string`                                                    | The stream's id, chosen by the CLIENT.                                                                   |
| `targetTimeSeconds`    | No       | `integer`                                                   | Soft task time target in seconds; never a cancellation deadline.                                         |
| `uploadedSources`      | No       | Array of `string`                                           | Opaque completed uploads; not storage paths or authorization.                                            |
| `userId`               | No       | `string`                                                    | The principal the turn is billed and authorized as.                                                      |
| `userRegion`           | No       | [UserRegion](protocol.md#userregion)                        | Coarse regional preferences, never authorization or precise location.                                    |
| `webPolicy`            | No       | [TurnWebPolicy](protocol.md#turnwebpolicy)                  | Sources the turn's web tools may not reach; send only when the gateway advertises `webPolicy`.           |

Result: [StreamAccepted](protocol.md#streamaccepted).

## agents.define

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentsDefine> = {
    agent: {
        id: 'YOUR_ID',
        model: 'YOUR_MODEL',
        name: 'YOUR_NAME',
        provider: 'YOUR_PROVIDER',
    },
};
const result: ResultOf<typeof Method.AgentsDefine> = await client.call(Method.AgentsDefine, params);
```

Parameters: [AgentDefineParams](protocol.md#agentdefineparams).

| Field   | Required | Type                                           | Description |
| ------- | -------- | ---------------------------------------------- | ----------- |
| `agent` | Yes      | [AgentDefinition](protocol.md#agentdefinition) |             |

Result: [OkResult](protocol.md#okresult).

## agents.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.AgentsList> = {};
const result: ResultOf<typeof Method.AgentsList> = await client.call(Method.AgentsList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [AgentDefinition](protocol.md#agentdefinition).

## approvals.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ApprovalsList> = {};
const result: ResultOf<typeof Method.ApprovalsList> = await client.call(
    Method.ApprovalsList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [PendingApproval](protocol.md#pendingapproval).

## approvals.resolve

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ApprovalsResolve> = {
    approvalId: 'YOUR_APPROVALID',
    approved: false,
};
const result: ResultOf<typeof Method.ApprovalsResolve> = await client.call(
    Method.ApprovalsResolve,
    params,
);
```

Parameters: [ApprovalResolveParams](protocol.md#approvalresolveparams).

| Field        | Required | Type      | Description |
| ------------ | -------- | --------- | ----------- |
| `approvalId` | Yes      | `string`  |             |
| `approved`   | Yes      | `boolean` |             |
| `reason`     | No       | `string`  |             |

Result: [OkResult](protocol.md#okresult).

## artifacts.share.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ArtifactsShareGet> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ArtifactsShareGet> = await client.call(
    Method.ArtifactsShareGet,
    params,
);
```

Parameters: [ArtifactShareTarget](protocol.md#artifactsharetarget).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `attachmentId` | Yes      | `string` |             |
| `sessionId`    | Yes      | `string` |             |

Result: [ArtifactShareStatus](protocol.md#artifactsharestatus).

## artifacts.share.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ArtifactsShareList> = {};
const result: ResultOf<typeof Method.ArtifactsShareList> = await client.call(
    Method.ArtifactsShareList,
    params,
);
```

Parameters: [ShareListParams](protocol.md#sharelistparams).

| Field   | Required | Type     | Description                                           |
| ------- | -------- | -------- | ----------------------------------------------------- |
| `after` | No       | `string` | `next` of the page before. Absent for the first page. |

Result: [ArtifactShareListResult](protocol.md#artifactsharelistresult).

## artifacts.share.publishSnapshot

Use `await client.publishArtifactSnapshot({ sessionId, filename, mimeType }, bytes)` with a `Uint8Array` of the selected content. The SDK sends the bytes in a negotiated binary frame. The `data` field below is the SDK’s internal empty sentinel for parameter validation.

Parameters: [ArtifactSnapshotParams](protocol.md#artifactsnapshotparams).

| Field       | Required | Type     | Description                                                                             |
| ----------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `data`      | Yes      | `string` | The SDK validates an empty stub, then replaces it with the negotiated raw byte carrier. |
| `filename`  | Yes      | `string` |                                                                                         |
| `mimeType`  | Yes      | `string` |                                                                                         |
| `sessionId` | Yes      | `string` |                                                                                         |

Result: [ArtifactSnapshotPublication](protocol.md#artifactsnapshotpublication).

## artifacts.share.rotate

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ArtifactsShareRotate> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ArtifactsShareRotate> = await client.call(
    Method.ArtifactsShareRotate,
    params,
);
```

Parameters: [ArtifactShareTarget](protocol.md#artifactsharetarget).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `attachmentId` | Yes      | `string` |             |
| `sessionId`    | Yes      | `string` |             |

Result: [ArtifactShareStatus](protocol.md#artifactsharestatus).

## artifacts.share.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ArtifactsShareSet> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    sessionId: 'YOUR_SESSIONID',
    visibility: 'link',
};
const result: ResultOf<typeof Method.ArtifactsShareSet> = await client.call(
    Method.ArtifactsShareSet,
    params,
);
```

Parameters: [ArtifactShareSetParams](protocol.md#artifactsharesetparams).

| Field          | Required | Type                                                           | Description |
| -------------- | -------- | -------------------------------------------------------------- | ----------- |
| `attachmentId` | Yes      | `string`                                                       |             |
| `sessionId`    | Yes      | `string`                                                       |             |
| `visibility`   | Yes      | [ArtifactShareVisibility](protocol.md#artifactsharevisibility) |             |

Result: [ArtifactShareStatus](protocol.md#artifactsharestatus).

## channels.deadLetters.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ChannelsDeadLettersList> = {};
const result: ResultOf<typeof Method.ChannelsDeadLettersList> = await client.call(
    Method.ChannelsDeadLettersList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [DeadLetter](protocol.md#deadletter).

## channels.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ChannelsList> = {};
const result: ResultOf<typeof Method.ChannelsList> = await client.call(Method.ChannelsList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [ChannelInfo](protocol.md#channelinfo).

## channels.status

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ChannelsStatus> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.ChannelsStatus> = await client.call(
    Method.ChannelsStatus,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [ChannelStatusResult](protocol.md#channelstatusresult).

## config.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConfigGet> = {};
const result: ResultOf<typeof Method.ConfigGet> = await client.call(Method.ConfigGet, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [ConfigResult](protocol.md#configresult).

## config.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConfigSet> = {
    key: 'YOUR_KEY',
    value: false,
};
const result: ResultOf<typeof Method.ConfigSet> = await client.call(Method.ConfigSet, params);
```

Parameters: [ConfigWriteParams](protocol.md#configwriteparams).

| Field   | Required | Type                               | Description                |
| ------- | -------- | ---------------------------------- | -------------------------- |
| `key`   | Yes      | `string`                           |                            |
| `value` | Yes      | [JsonValue](protocol.md#jsonvalue) | The value, already parsed. |

Result: [ConfigWriteResult](protocol.md#configwriteresult).

## config.unset

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConfigUnset> = {
    key: 'YOUR_KEY',
};
const result: ResultOf<typeof Method.ConfigUnset> = await client.call(Method.ConfigUnset, params);
```

Parameters: Object (fields below).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `key` | Yes      | `string` |             |

Result: [ConfigWriteResult](protocol.md#configwriteresult).

## connect

Use `await NexaClient.connect({ url, apiKey })` from nexa-transport; the SDK handles challenge, protocol negotiation, and authentication. Do not call `Method.Connect` yourself.

Parameters: [ConnectParams](protocol.md#connectparams).

| Field         | Required | Type                                               | Description                                                            |
| ------------- | -------- | -------------------------------------------------- | ---------------------------------------------------------------------- |
| `client`      | Yes      | [ConnectClientInfo](protocol.md#connectclientinfo) |                                                                        |
| `maxProtocol` | Yes      | `number`                                           | The newest protocol the client can speak.                              |
| `minProtocol` | Yes      | `number`                                           | The oldest protocol the client can speak.                              |
| `nonce`       | Yes      | `string`                                           | The challenge nonce, proving the client read the server's first frame. |

Result: [HelloOk](protocol.md#hellook).

## connections.applications.activity

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsApplicationsActivity> = {};
const result: ResultOf<typeof Method.ConnectionsApplicationsActivity> = await client.call(
    Method.ConnectionsApplicationsActivity,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [ConnectionApplicationActivity](protocol.md#connectionapplicationactivity).

## connections.applications.check

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsApplicationsCheck> = {};
const result: ResultOf<typeof Method.ConnectionsApplicationsCheck> = await client.call(
    Method.ConnectionsApplicationsCheck,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [ConnectionApplicationsPage](protocol.md#connectionapplicationspage).

## connections.applications.logout

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsApplicationsLogout> = {
    application: 'antigravity',
};
const result: ResultOf<typeof Method.ConnectionsApplicationsLogout> = await client.call(
    Method.ConnectionsApplicationsLogout,
    params,
);
```

Parameters: [ConnectionApplicationLogoutRequest](protocol.md#connectionapplicationlogoutrequest).

| Field         | Required | Type                                                   | Description |
| ------------- | -------- | ------------------------------------------------------ | ----------- |
| `application` | Yes      | [WorkflowApplication](protocol.md#workflowapplication) |             |

Result: [WorkflowApplicationStatus](protocol.md#workflowapplicationstatus).

## connections.applications.setup

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsApplicationsSetup> = {
    application: 'antigravity',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ConnectionsApplicationsSetup> = await client.call(
    Method.ConnectionsApplicationsSetup,
    params,
);
```

Parameters: [ConnectionApplicationSetupRequest](protocol.md#connectionapplicationsetuprequest).

| Field         | Required | Type                                                   | Description |
| ------------- | -------- | ------------------------------------------------------ | ----------- |
| `application` | Yes      | [WorkflowApplication](protocol.md#workflowapplication) |             |
| `sessionId`   | Yes      | `string`                                               |             |

Result: [WorkflowTerminalSnapshot](protocol.md#workflowterminalsnapshot).

## connections.applications.stop

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsApplicationsStop> = {
    application: 'antigravity',
    source: 'chat',
    taskId: 'YOUR_TASKID',
};
const result: ResultOf<typeof Method.ConnectionsApplicationsStop> = await client.call(
    Method.ConnectionsApplicationsStop,
    params,
);
```

Parameters: [ConnectionApplicationStopRequest](protocol.md#connectionapplicationstoprequest).

| Field         | Required | Type                                                                           | Description |
| ------------- | -------- | ------------------------------------------------------------------------------ | ----------- |
| `application` | Yes      | [WorkflowApplication](protocol.md#workflowapplication)                         |             |
| `source`      | Yes      | [ConnectionApplicationTaskSource](protocol.md#connectionapplicationtasksource) |             |
| `taskId`      | Yes      | `string`                                                                       |             |

Result: [ConnectionApplicationActivity](protocol.md#connectionapplicationactivity).

## connections.health

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsHealth> = {};
const result: ResultOf<typeof Method.ConnectionsHealth> = await client.call(
    Method.ConnectionsHealth,
    params,
);
```

Parameters: [ConnectionHealthRequest](protocol.md#connectionhealthrequest).

| Field     | Required | Type      | Description                                                                  |
| --------- | -------- | --------- | ---------------------------------------------------------------------------- |
| `refresh` | No       | `boolean` | Ask the providers for usage now; a measurement under a minute old is reused. |

Result: [ConnectionHealthPage](protocol.md#connectionhealthpage).

## connections.models.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsModelsList> = {};
const result: ResultOf<typeof Method.ConnectionsModelsList> = await client.call(
    Method.ConnectionsModelsList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [ChatModelsPage](protocol.md#chatmodelspage).

## connections.tools.install

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsToolsInstall> = {
    tool: 'ida-pro',
};
const result: ResultOf<typeof Method.ConnectionsToolsInstall> = await client.call(
    Method.ConnectionsToolsInstall,
    params,
);
```

Parameters: [LicensedToolRequest](protocol.md#licensedtoolrequest).

| Field  | Required | Type        | Description                                                                          |
| ------ | -------- | ----------- | ------------------------------------------------------------------------------------ |
| `tool` | Yes      | `"ida-pro"` | Licensed desktop software a user links once and Nexa installs on that user's own VM. |

Result: [LicensedToolStatus](protocol.md#licensedtoolstatus).

## connections.tools.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsToolsRemove> = {
    tool: 'ida-pro',
};
const result: ResultOf<typeof Method.ConnectionsToolsRemove> = await client.call(
    Method.ConnectionsToolsRemove,
    params,
);
```

Parameters: [LicensedToolRequest](protocol.md#licensedtoolrequest).

| Field  | Required | Type        | Description                                                                          |
| ------ | -------- | ----------- | ------------------------------------------------------------------------------------ |
| `tool` | Yes      | `"ida-pro"` | Licensed desktop software a user links once and Nexa installs on that user's own VM. |

Result: [LicensedToolStatus](protocol.md#licensedtoolstatus).

## connections.tools.status

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectionsToolsStatus> = {};
const result: ResultOf<typeof Method.ConnectionsToolsStatus> = await client.call(
    Method.ConnectionsToolsStatus,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [LicensedToolsPage](protocol.md#licensedtoolspage).

## connectors.context.check

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsContextCheck> = {
    knownVersion: null,
};
const result: ResultOf<typeof Method.ConnectorsContextCheck> = await client.call(
    Method.ConnectorsContextCheck,
    params,
);
```

Parameters: [ConnectorContextCheckQuery](protocol.md#connectorcontextcheckquery).

| Field          | Required | Type          | Description |
| -------------- | -------- | ------------- | ----------- |
| `knownVersion` | Yes      | `null,string` |             |

Result: [ConnectorContextCheckView](protocol.md#connectorcontextcheckview).

## connectors.execution

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsExecution> = {
    environmentId: 'YOUR_ENVIRONMENTID',
};
const result: ResultOf<typeof Method.ConnectorsExecution> = await client.call(
    Method.ConnectorsExecution,
    params,
);
```

Parameters: [ConnectorEnvironmentParams](protocol.md#connectorenvironmentparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |

Result: [ConnectorExecutionStatus](protocol.md#connectorexecutionstatus).

## connectors.execution.cancel

```ts
import {
    ConnectorExecutionAccess,
    ConnectorExecutionLane,
} from 'nexa-protocol/dataplane/ConnectorExecutionTypes.js';
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsExecutionCancel> = {
    admissionHash: 'YOUR_ADMISSIONHASH',
    environmentId: 'YOUR_ENVIRONMENTID',
    jobId: 'YOUR_JOBID',
    lane: ConnectorExecutionLane.First,
    requestId: 'YOUR_REQUESTID',
    sequence: 'YOUR_SEQUENCE',
    workspaceAccess: ConnectorExecutionAccess.ReadOnly,
};
const result: ResultOf<typeof Method.ConnectorsExecutionCancel> = await client.call(
    Method.ConnectorsExecutionCancel,
    params,
);
```

Parameters: [ConnectorExecutionStopParams](protocol.md#connectorexecutionstopparams).

| Field             | Required | Type                                                             | Description |
| ----------------- | -------- | ---------------------------------------------------------------- | ----------- |
| `admissionHash`   | Yes      | `string`                                                         |             |
| `environmentId`   | Yes      | `string`                                                         |             |
| `jobId`           | Yes      | `string`                                                         |             |
| `lane`            | Yes      | [ExecutionLane](protocol.md#executionlane)                       |             |
| `requestId`       | Yes      | `string`                                                         |             |
| `sequence`        | Yes      | `string`                                                         |             |
| `workspaceAccess` | Yes      | [ExecutionWorkspaceAccess](protocol.md#executionworkspaceaccess) |             |

Result: [ConnectorExecutionStopReceipt](protocol.md#connectorexecutionstopreceipt).

## connectors.execution.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsExecutionGet> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    jobId: 'YOUR_JOBID',
};
const result: ResultOf<typeof Method.ConnectorsExecutionGet> = await client.call(
    Method.ConnectorsExecutionGet,
    params,
);
```

Parameters: [ConnectorResultParams](protocol.md#connectorresultparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |
| `jobId`         | Yes      | `string` |             |

Result: [ConnectorExecutionJob](protocol.md#connectorexecutionjob).

## connectors.execution.jobs

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsExecutionJobs> = {
    environmentId: 'YOUR_ENVIRONMENTID',
};
const result: ResultOf<typeof Method.ConnectorsExecutionJobs> = await client.call(
    Method.ConnectorsExecutionJobs,
    params,
);
```

Parameters: [ConnectorEnvironmentParams](protocol.md#connectorenvironmentparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |

Result: [ConnectorExecutionCurrentJobs](protocol.md#connectorexecutioncurrentjobs).

## connectors.execution.output

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsExecutionOutput> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    jobId: 'YOUR_JOBID',
};
const result: ResultOf<typeof Method.ConnectorsExecutionOutput> = await client.call(
    Method.ConnectorsExecutionOutput,
    params,
);
```

Parameters: [ConnectorResultParams](protocol.md#connectorresultparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |
| `jobId`         | Yes      | `string` |             |

Result: [ConnectorExecutionOutputView](protocol.md#connectorexecutionoutputview).

## connectors.execution.submit

```ts
import {
    ConnectorExecutionAccess,
    ConnectorExecutionLane,
} from 'nexa-protocol/dataplane/ConnectorExecutionTypes.js';
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsExecutionSubmit> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    lane: ConnectorExecutionLane.First,
    previousSequence: 'YOUR_PREVIOUSSEQUENCE',
    request: {
        arguments: [],
        policySha256: 'YOUR_POLICYSHA256',
        programId: 'YOUR_PROGRAMID',
        requestId: 'YOUR_REQUESTID',
        rootId: 'YOUR_ROOTID',
    },
    workspaceAccess: ConnectorExecutionAccess.ReadOnly,
};
const result: ResultOf<typeof Method.ConnectorsExecutionSubmit> = await client.call(
    Method.ConnectorsExecutionSubmit,
    params,
);
```

Parameters: [ConnectorExecutionSubmitParams](protocol.md#connectorexecutionsubmitparams).

| Field              | Required | Type                                                             | Description |
| ------------------ | -------- | ---------------------------------------------------------------- | ----------- |
| `environmentId`    | Yes      | `string`                                                         |             |
| `lane`             | Yes      | [ExecutionLane](protocol.md#executionlane)                       |             |
| `previousSequence` | Yes      | `string`                                                         |             |
| `request`          | Yes      | [ExecutionRequest](protocol.md#executionrequest)                 |             |
| `workspaceAccess`  | Yes      | [ExecutionWorkspaceAccess](protocol.md#executionworkspaceaccess) |             |

Result: [ConnectorExecutionJob](protocol.md#connectorexecutionjob).

## connectors.files.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsFilesGet> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    jobId: 'YOUR_JOBID',
};
const result: ResultOf<typeof Method.ConnectorsFilesGet> = await client.call(
    Method.ConnectorsFilesGet,
    params,
);
```

Parameters: [ConnectorResultParams](protocol.md#connectorresultparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |
| `jobId`         | Yes      | `string` |             |

Result: [ConnectorJob](protocol.md#connectorjob).

## connectors.files.submit

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsFilesSubmit> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    previousSequence: 'YOUR_PREVIOUSSEQUENCE',
    request: {
        action: 'stat',
        path: 'YOUR_PATH',
        policySha256: 'YOUR_POLICYSHA256',
        requestId: 'YOUR_REQUESTID',
        rootId: 'YOUR_ROOTID',
    },
};
const result: ResultOf<typeof Method.ConnectorsFilesSubmit> = await client.call(
    Method.ConnectorsFilesSubmit,
    params,
);
```

Parameters: [ConnectorSubmitParams](protocol.md#connectorsubmitparams).

| Field              | Required | Type                                                                   | Description |
| ------------------ | -------- | ---------------------------------------------------------------------- | ----------- |
| `environmentId`    | Yes      | `string`                                                               |             |
| `previousSequence` | Yes      | `string`                                                               |             |
| `request`          | Yes      | [ConnectorAccountFileRequest](protocol.md#connectoraccountfilerequest) |             |

Result: [ConnectorJob](protocol.md#connectorjob).

## connectors.filesystem

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsFilesystem> = {
    environmentId: 'YOUR_ENVIRONMENTID',
};
const result: ResultOf<typeof Method.ConnectorsFilesystem> = await client.call(
    Method.ConnectorsFilesystem,
    params,
);
```

Parameters: [ConnectorEnvironmentParams](protocol.md#connectorenvironmentparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |

Result: [ConnectorFileStatusstring](protocol.md#connectorfilestatusstring).

## connectors.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsGet> = {
    enrollmentId: 'YOUR_ENROLLMENTID',
};
const result: ResultOf<typeof Method.ConnectorsGet> = await client.call(
    Method.ConnectorsGet,
    params,
);
```

Parameters: [ConnectorGetParams](protocol.md#connectorgetparams).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `enrollmentId` | Yes      | `string` |             |

Result: [ConnectorEnrollmentViewstring](protocol.md#connectorenrollmentviewstring).

## connectors.host.result

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsHostResult> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    jobId: 'YOUR_JOBID',
};
const result: ResultOf<typeof Method.ConnectorsHostResult> = await client.call(
    Method.ConnectorsHostResult,
    params,
);
```

Parameters: [ConnectorHostResultParams](protocol.md#connectorhostresultparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |
| `jobId`         | Yes      | `string` |             |

Result: [ConnectorHostJobViewstring](protocol.md#connectorhostjobviewstring).

## connectors.host.status

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsHostStatus> = {
    environmentId: 'YOUR_ENVIRONMENTID',
};
const result: ResultOf<typeof Method.ConnectorsHostStatus> = await client.call(
    Method.ConnectorsHostStatus,
    params,
);
```

Parameters: [ConnectorHostStatusParams](protocol.md#connectorhoststatusparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |

Result: [ConnectorHostStatusstring](protocol.md#connectorhoststatusstring).

## connectors.host.submit

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsHostSubmit> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    previousSequence: 'YOUR_PREVIOUSSEQUENCE',
    request: {
        argumentsJson: 'YOUR_ARGUMENTSJSON',
        grantId: 'YOUR_GRANTID',
        grantRevision: 'YOUR_GRANTREVISION',
        toolName: 'application_open',
    },
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsHostSubmit> = await client.call(
    Method.ConnectorsHostSubmit,
    params,
);
```

Parameters: [ConnectorHostSubmitParams](protocol.md#connectorhostsubmitparams).

| Field              | Required | Type                                                                 | Description |
| ------------------ | -------- | -------------------------------------------------------------------- | ----------- |
| `environmentId`    | Yes      | `string`                                                             |             |
| `previousSequence` | Yes      | `string`                                                             |             |
| `request`          | Yes      | [ConnectorHostRequeststring](protocol.md#connectorhostrequeststring) |             |
| `requestId`        | Yes      | `string`                                                             |             |

Result: [ConnectorHostJobViewstring](protocol.md#connectorhostjobviewstring).

## connectors.instructions.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsInstructionsGet> = {
    enrollmentId: 'YOUR_ENROLLMENTID',
};
const result: ResultOf<typeof Method.ConnectorsInstructionsGet> = await client.call(
    Method.ConnectorsInstructionsGet,
    params,
);
```

Parameters: [ConnectorInstructionsGetParams](protocol.md#connectorinstructionsgetparams).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `enrollmentId` | Yes      | `string` |             |

Result: [ConnectorInstructionsViewstring](protocol.md#connectorinstructionsviewstring).

## connectors.instructions.update

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsInstructionsUpdate> = {
    enrollmentId: 'YOUR_ENROLLMENTID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    instructions: 'YOUR_INSTRUCTIONS',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsInstructionsUpdate> = await client.call(
    Method.ConnectorsInstructionsUpdate,
    params,
);
```

Parameters: [ConnectorInstructionsUpdateParams](protocol.md#connectorinstructionsupdateparams).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `enrollmentId`     | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `instructions`     | Yes      | `string` |             |
| `requestId`        | Yes      | `string` |             |

Result: [ConnectorInstructionsViewstring](protocol.md#connectorinstructionsviewstring).

## connectors.inventory

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsInventory> = {
    after: null,
};
const result: ResultOf<typeof Method.ConnectorsInventory> = await client.call(
    Method.ConnectorsInventory,
    params,
);
```

Parameters: [ConnectorInventoryQuery](protocol.md#connectorinventoryquery).

| Field   | Required | Type          | Description |
| ------- | -------- | ------------- | ----------- |
| `after` | Yes      | `null,string` |             |

Result: [ConnectorInventoryPagestring](protocol.md#connectorinventorypagestring).

## connectors.link.approve

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsLinkApprove> = {
    code: 'YOUR_CODE',
    linkId: 'YOUR_LINKID',
    name: 'YOUR_NAME',
    publicKey: 'YOUR_PUBLICKEY',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsLinkApprove> = await client.call(
    Method.ConnectorsLinkApprove,
    params,
);
```

Parameters: [ConnectorLinkApproveParams](protocol.md#connectorlinkapproveparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `code`      | Yes      | `string` |             |
| `linkId`    | Yes      | `string` |             |
| `name`      | Yes      | `string` |             |
| `publicKey` | Yes      | `string` |             |
| `requestId` | Yes      | `string` |             |

Result: [ConnectorLinkApprovedstring](protocol.md#connectorlinkapprovedstring).

## connectors.link.deny

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsLinkDeny> = {
    code: 'YOUR_CODE',
    linkId: 'YOUR_LINKID',
    publicKey: 'YOUR_PUBLICKEY',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsLinkDeny> = await client.call(
    Method.ConnectorsLinkDeny,
    params,
);
```

Parameters: [ConnectorLinkDenyParams](protocol.md#connectorlinkdenyparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `code`      | Yes      | `string` |             |
| `linkId`    | Yes      | `string` |             |
| `publicKey` | Yes      | `string` |             |
| `requestId` | Yes      | `string` |             |

Result: [ConnectorLinkDenied](protocol.md#connectorlinkdenied).

## connectors.link.review

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsLinkReview> = {
    code: 'YOUR_CODE',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsLinkReview> = await client.call(
    Method.ConnectorsLinkReview,
    params,
);
```

Parameters: [ConnectorLinkReviewParams](protocol.md#connectorlinkreviewparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `code`      | Yes      | `string` |             |
| `requestId` | Yes      | `string` |             |

Result: [ConnectorLinkReviewstring](protocol.md#connectorlinkreviewstring).

## connectors.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsList> = {};
const result: ResultOf<typeof Method.ConnectorsList> = await client.call(
    Method.ConnectorsList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [ConnectorEnrollmentListstring](protocol.md#connectorenrollmentliststring).

## connectors.revoke

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsRevoke> = {
    enrollmentId: 'YOUR_ENROLLMENTID',
    observedRevision: 'YOUR_OBSERVEDREVISION',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsRevoke> = await client.call(
    Method.ConnectorsRevoke,
    params,
);
```

Parameters: [ConnectorRevokeParams](protocol.md#connectorrevokeparams).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `enrollmentId`     | Yes      | `string` |             |
| `observedRevision` | Yes      | `string` |             |
| `requestId`        | Yes      | `string` |             |

Result: [ConnectorEnrollmentViewstring](protocol.md#connectorenrollmentviewstring).

## connectors.workspace.catalog

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceCatalog> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceCatalog> = await client.call(
    Method.ConnectorsWorkspaceCatalog,
    params,
);
```

Parameters: [ConnectorWorkspaceCatalogParams](protocol.md#connectorworkspacecatalogparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `environmentId` | Yes      | `string` |             |
| `sessionId`     | Yes      | `string` |             |

Result: [ConnectorWorkspaceCatalogView](protocol.md#connectorworkspacecatalogview).

## connectors.workspace.clear

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceClear> = {
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    requestId: 'YOUR_REQUESTID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceClear> = await client.call(
    Method.ConnectorsWorkspaceClear,
    params,
);
```

Parameters: [ConnectorWorkspaceClearParams](protocol.md#connectorworkspaceclearparams).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `expectedRevision` | Yes      | `string` |             |
| `requestId`        | Yes      | `string` |             |
| `sessionId`        | Yes      | `string` |             |

Result: [ConnectorWorkspaceSelectionView](protocol.md#connectorworkspaceselectionview).

## connectors.workspace.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceCreate> = {
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceCreate> = await client.call(
    Method.ConnectorsWorkspaceCreate,
    params,
);
```

Parameters: [ConnectorWorkspaceCreateParams](protocol.md#connectorworkspacecreateparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `requestId` | Yes      | `string` |             |

Result: [ConnectorWorkspaceSelectionView](protocol.md#connectorworkspaceselectionview).

## connectors.workspace.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceGet> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceGet> = await client.call(
    Method.ConnectorsWorkspaceGet,
    params,
);
```

Parameters: [ConnectorWorkspaceGetParams](protocol.md#connectorworkspacegetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [ConnectorWorkspaceSelectionView](protocol.md#connectorworkspaceselectionview).

## connectors.workspace.preference.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspacePreferenceGet> = {};
const result: ResultOf<typeof Method.ConnectorsWorkspacePreferenceGet> = await client.call(
    Method.ConnectorsWorkspacePreferenceGet,
    params,
);
```

Parameters: [WorkspacePreferenceGetParams](protocol.md#workspacepreferencegetparams).

Type: Dictionary.

Result: [WorkspacePreferenceView](protocol.md#workspacepreferenceview).

## connectors.workspace.preference.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspacePreferenceSet> = {
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    preference: {
        kind: 'managed',
    },
};
const result: ResultOf<typeof Method.ConnectorsWorkspacePreferenceSet> = await client.call(
    Method.ConnectorsWorkspacePreferenceSet,
    params,
);
```

Parameters: [WorkspacePreferenceSetParams](protocol.md#workspacepreferencesetparams).

| Field              | Required | Type                                                                                                                                                     | Description |
| ------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `expectedRevision` | Yes      | `string`                                                                                                                                                 |             |
| `preference`       | Yes      | [ManagedWorkspacePreference](protocol.md#managedworkspacepreference) / [ConnectorWorkspacePreference](protocol.md#connectorworkspacepreference) / `null` |             |

Result: [WorkspacePreferenceView](protocol.md#workspacepreferenceview).

## connectors.workspace.select

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceSelect> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    policySha256: 'YOUR_POLICYSHA256',
    requestId: 'YOUR_REQUESTID',
    rootId: 'YOUR_ROOTID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceSelect> = await client.call(
    Method.ConnectorsWorkspaceSelect,
    params,
);
```

Parameters: [ConnectorWorkspaceSelectParams](protocol.md#connectorworkspaceselectparams).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `environmentId`    | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `policySha256`     | Yes      | `string` |             |
| `requestId`        | Yes      | `string` |             |
| `rootId`           | Yes      | `string` |             |
| `sessionId`        | Yes      | `string` |             |

Result: [ConnectorWorkspaceSelectionView](protocol.md#connectorworkspaceselectionview).

## connectors.workspace.select-host

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceSelectHost> = {
    environmentId: 'YOUR_ENVIRONMENTID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    grantId: 'YOUR_GRANTID',
    grantRevision: 'YOUR_GRANTREVISION',
    requestId: 'YOUR_REQUESTID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceSelectHost> = await client.call(
    Method.ConnectorsWorkspaceSelectHost,
    params,
);
```

Parameters: [ConnectorWorkspaceSelectHostParams](protocol.md#connectorworkspaceselecthostparams).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `environmentId`    | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `grantId`          | Yes      | `string` |             |
| `grantRevision`    | Yes      | `string` |             |
| `requestId`        | Yes      | `string` |             |
| `sessionId`        | Yes      | `string` |             |

Result: [ConnectorWorkspaceSelectionView](protocol.md#connectorworkspaceselectionview).

## connectors.workspace.select-joint

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ConnectorsWorkspaceSelectJoint> = {
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    requestId: 'YOUR_REQUESTID',
    sessionId: 'YOUR_SESSIONID',
    target: {
        access: 'read-only',
        bindingRevision: 'YOUR_BINDINGREVISION',
        bindingSha256: 'YOUR_BINDINGSHA256',
        descriptorSha256: 'YOUR_DESCRIPTORSHA256',
        environmentId: 'YOUR_ENVIRONMENTID',
        executionPolicySha256: 'YOUR_EXECUTIONPOLICYSHA256',
        executionRootId: 'YOUR_EXECUTIONROOTID',
        filePolicySha256: 'YOUR_FILEPOLICYSHA256',
        fileRootId: 'YOUR_FILEROOTID',
    },
};
const result: ResultOf<typeof Method.ConnectorsWorkspaceSelectJoint> = await client.call(
    Method.ConnectorsWorkspaceSelectJoint,
    params,
);
```

Parameters: [ConnectorWorkspaceSelectJointParams](protocol.md#connectorworkspaceselectjointparams).

| Field              | Required | Type                                                                       | Description |
| ------------------ | -------- | -------------------------------------------------------------------------- | ----------- |
| `expectedRevision` | Yes      | `string`                                                                   |             |
| `requestId`        | Yes      | `string`                                                                   |             |
| `sessionId`        | Yes      | `string`                                                                   |             |
| `target`           | Yes      | [ConnectorWorkspaceJointTarget](protocol.md#connectorworkspacejointtarget) |             |

Result: [ConnectorWorkspaceSelectionView](protocol.md#connectorworkspaceselectionview).

## credit.budgets

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditBudgets> = {};
const result: ResultOf<typeof Method.CreditBudgets> = await client.call(
    Method.CreditBudgets,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [Budget](protocol.md#budget).

## credit.removeBudget

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditRemoveBudget> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.CreditRemoveBudget> = await client.call(
    Method.CreditRemoveBudget,
    params,
);
```

Parameters: Object (fields below).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: Object (fields below).

## credit.resetAllowance

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditResetAllowance> = {
    cycle: 'YOUR_CYCLE',
    requestId: 'YOUR_REQUESTID',
    week: 'YOUR_WEEK',
};
const result: ResultOf<typeof Method.CreditResetAllowance> = await client.call(
    Method.CreditResetAllowance,
    params,
);
```

Parameters: [ResetAllowanceParams](protocol.md#resetallowanceparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `cycle`     | Yes      | `string` |             |
| `requestId` | Yes      | `string` |             |
| `week`      | Yes      | `string` |             |

Result: [ResetAllowanceResult](protocol.md#resetallowanceresult).

## credit.resetHistory

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditResetHistory> = {};
const result: ResultOf<typeof Method.CreditResetHistory> = await client.call(
    Method.CreditResetHistory,
    params,
);
```

Parameters: Object (fields below).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `before` | No       | `string` |             |
| `userId` | No       | `string` |             |

Result: [ResetHistoryPage](protocol.md#resethistorypage).

## credit.resets

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditResets> = {};
const result: ResultOf<typeof Method.CreditResets> = await client.call(Method.CreditResets, params);
```

Parameters: Object (fields below).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `userId` | No       | `string` |             |

Result: [ResetSnapshot](protocol.md#resetsnapshot) / `null`.

## credit.setBudget

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditSetBudget> = {
    enforcement: 'block',
    limitMicrocents: 1,
    period: 'daily',
    scope: 'agent',
    scopeId: 'YOUR_SCOPEID',
};
const result: ResultOf<typeof Method.CreditSetBudget> = await client.call(
    Method.CreditSetBudget,
    params,
);
```

Parameters: [BudgetSetParams](protocol.md#budgetsetparams).

| Field             | Required | Type                                               | Description |
| ----------------- | -------- | -------------------------------------------------- | ----------- |
| `enforcement`     | Yes      | [BudgetEnforcement](protocol.md#budgetenforcement) |             |
| `id`              | No       | `string`                                           |             |
| `limitMicrocents` | Yes      | `number`                                           |             |
| `period`          | Yes      | [BudgetPeriod](protocol.md#budgetperiod)           |             |
| `scope`           | Yes      | [CreditScope](protocol.md#creditscope)             |             |
| `scopeId`         | Yes      | `string`                                           |             |

Result: [Budget](protocol.md#budget).

## credit.spend

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditSpend> = {};
const result: ResultOf<typeof Method.CreditSpend> = await client.call(Method.CreditSpend, params);
```

Parameters: [SpendParams](protocol.md#spendparams).

| Field            | Required | Type     | Description                                                                         |
| ---------------- | -------- | -------- | ----------------------------------------------------------------------------------- |
| `conversationId` | No       | `string` | Also returns this conversation's spend; the conversation must belong to the caller. |

Result: [SpendPage](protocol.md#spendpage).

## credit.summary

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditSummary> = {};
const result: ResultOf<typeof Method.CreditSummary> = await client.call(
    Method.CreditSummary,
    params,
);
```

Parameters: [CreditSummaryParams](protocol.md#creditsummaryparams).

| Field     | Required | Type                                   | Description |
| --------- | -------- | -------------------------------------- | ----------- |
| `from`    | No       | `number`                               |             |
| `scope`   | No       | [CreditScope](protocol.md#creditscope) |             |
| `scopeId` | No       | `string`                               |             |
| `to`      | No       | `number`                               |             |

Result: [CreditSummary](protocol.md#creditsummary).

## credit.wallet

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditWallet> = {};
const result: ResultOf<typeof Method.CreditWallet> = await client.call(Method.CreditWallet, params);
```

Parameters: Object (fields below).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `userId` | No       | `string` |             |

Result: [WalletSnapshot](protocol.md#walletsnapshot) / `null`.

## credit.walletHistory

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.CreditWalletHistory> = {};
const result: ResultOf<typeof Method.CreditWalletHistory> = await client.call(
    Method.CreditWalletHistory,
    params,
);
```

Parameters: Object (fields below).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `before` | No       | `string` |             |
| `userId` | No       | `string` |             |

Result: [WalletHistoryPage](protocol.md#wallethistorypage).

## data.upload.cancel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DataUploadCancel> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DataUploadCancel> = await client.call(
    Method.DataUploadCancel,
    params,
);
```

Parameters: [DataUploadIdParams](protocol.md#datauploadidparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## data.upload.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DataUploadCreate> = {
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.DataUploadCreate> = await client.call(
    Method.DataUploadCreate,
    params,
);
```

Parameters: [DataUploadCreateParams](protocol.md#datauploadcreateparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `requestId` | Yes      | `string` |             |

Result: [DataUploadTarget](protocol.md#datauploadtarget).

## data.upload.finish

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DataUploadFinish> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DataUploadFinish> = await client.call(
    Method.DataUploadFinish,
    params,
);
```

Parameters: [DataUploadIdParams](protocol.md#datauploadidparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [ConversationDataFile](protocol.md#conversationdatafile).

## data.upload.select

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DataUploadSelect> = {
    choice: {
        kind: 'managed',
    },
    context: {
        ownerSha256: 'YOUR_OWNERSHA256',
        selectionRevision: 'YOUR_SELECTIONREVISION',
        sessionId: 'YOUR_SESSIONID',
    },
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.DataUploadSelect> = await client.call(
    Method.DataUploadSelect,
    params,
);
```

Parameters: [DataUploadSelectParams](protocol.md#datauploadselectparams).

| Field       | Required | Type                                               | Description |
| ----------- | -------- | -------------------------------------------------- | ----------- |
| `choice`    | Yes      | [DataUploadChoice](protocol.md#datauploadchoice)   |             |
| `context`   | Yes      | [DataUploadContext](protocol.md#datauploadcontext) |             |
| `requestId` | Yes      | `string`                                           |             |

Result: [DataUploadSelectionResult](protocol.md#datauploadselectionresult).

## data.upload.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DataUploadStart> = {
    byteLength: 'YOUR_BYTELENGTH',
    context: {
        ownerSha256: 'YOUR_OWNERSHA256',
        selectionRevision: 'YOUR_SELECTIONREVISION',
        sessionId: 'YOUR_SESSIONID',
    },
    filename: 'YOUR_FILENAME',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.DataUploadStart> = await client.call(
    Method.DataUploadStart,
    params,
);
```

Parameters: [DataUploadStartParams](protocol.md#datauploadstartparams).

| Field        | Required | Type                                               | Description                                                                        |
| ------------ | -------- | -------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `byteLength` | Yes      | `string`                                           |                                                                                    |
| `context`    | Yes      | [DataUploadContext](protocol.md#datauploadcontext) |                                                                                    |
| `direct`     | No       | `boolean`                                          | The client can send parts straight to the file store when the gateway offers that. |
| `filename`   | Yes      | `string`                                           |                                                                                    |
| `requestId`  | Yes      | `string`                                           |                                                                                    |

Result: [ConversationDataUpload](protocol.md#conversationdataupload).

## data.upload.target

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DataUploadTarget> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.DataUploadTarget> = await client.call(
    Method.DataUploadTarget,
    params,
);
```

Parameters: [DataUploadTargetParams](protocol.md#datauploadtargetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [DataUploadTarget](protocol.md#datauploadtarget).

## decision.run

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DecisionRun> = {
    input: 'YOUR_INPUT',
};
const result: ResultOf<typeof Method.DecisionRun> = await client.call(Method.DecisionRun, params);
```

Parameters: [DecisionRunParams](protocol.md#decisionrunparams).

| Field                | Required | Type                                                  | Description                                                                                |
| -------------------- | -------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `actions`            | No       | Array of [DecisionAction](protocol.md#decisionaction) | Optional bounded choices. The model must select one of these IDs or abstain.               |
| `allowCustomActions` | No       | `boolean`                                             | Allow proposed actions with ordinary names in addition to the supplied choices.            |
| `brief`              | No       | `boolean`                                             | Request one concise sentence describing the intended next step.                            |
| `explanation`        | No       | `boolean`                                             | Request a short explanation of the choice, without internal reasoning.                     |
| `images`             | No       | Array of [DecisionImage](protocol.md#decisionimage)   | At most three PNG, JPEG or still WebP images, each up to 4096 pixels per side.             |
| `input`              | Yes      | `string`                                              | UTF-8 text, at most 32768 bytes. No separate system prompt or history fields are accepted. |
| `probabilities`      | No       | `boolean`                                             | Request an estimated probability distribution over the supplied actions.                   |

Result: [DecisionRunResult](protocol.md#decisionrunresult).

## design.arrange

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignArrange> = {
    action: 'auto-layout',
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    pageId: 'YOUR_PAGEID',
    selection: [],
};
const result: ResultOf<typeof Method.DesignArrange> = await client.call(
    Method.DesignArrange,
    params,
);
```

Parameters: [DesignArrangeRequest](protocol.md#designarrangerequest).

| Field              | Required | Type                                                       | Description |
| ------------------ | -------- | ---------------------------------------------------------- | ----------- |
| `action`           | Yes      | [DesignSelectionAction](protocol.md#designselectionaction) |             |
| `commandId`        | Yes      | `string`                                                   |             |
| `expectedRevision` | Yes      | `string`                                                   |             |
| `id`               | Yes      | `string`                                                   |             |
| `pageId`           | Yes      | `string`                                                   |             |
| `selection`        | Yes      | Array of `string`                                          |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.asset.cancel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetCancel> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DesignAssetCancel> = await client.call(
    Method.DesignAssetCancel,
    params,
);
```

Parameters: [DesignAssetIdRequest](protocol.md#designassetidrequest).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: `null`.

## design.asset.chunk

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetChunk> = {
    data: 'YOUR_DATA',
    id: 'YOUR_ID',
    offset: 'YOUR_OFFSET',
};
const result: ResultOf<typeof Method.DesignAssetChunk> = await client.call(
    Method.DesignAssetChunk,
    params,
);
```

Parameters: [DesignAssetChunkRequest](protocol.md#designassetchunkrequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `data`   | Yes      | `string` |             |
| `id`     | Yes      | `string` |             |
| `offset` | Yes      | `string` |             |

Result: [DesignAssetPosition](protocol.md#designassetposition).

## design.asset.finish

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetFinish> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DesignAssetFinish> = await client.call(
    Method.DesignAssetFinish,
    params,
);
```

Parameters: [DesignAssetIdRequest](protocol.md#designassetidrequest).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [DesignAsset](protocol.md#designasset).

## design.asset.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetList> = {
    after: null,
    limit: 1,
};
const result: ResultOf<typeof Method.DesignAssetList> = await client.call(
    Method.DesignAssetList,
    params,
);
```

Parameters: [DesignAssetListRequest](protocol.md#designassetlistrequest).

| Field   | Required | Type          | Description |
| ------- | -------- | ------------- | ----------- |
| `after` | Yes      | `null,string` |             |
| `limit` | Yes      | `number`      |             |

Result: [DesignAssetListPage](protocol.md#designassetlistpage).

## design.asset.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetRead> = {
    id: 'YOUR_ID',
    offset: 'YOUR_OFFSET',
};
const result: ResultOf<typeof Method.DesignAssetRead> = await client.call(
    Method.DesignAssetRead,
    params,
);
```

Parameters: [DesignAssetReadRequest](protocol.md#designassetreadrequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `id`     | Yes      | `string` |             |
| `offset` | Yes      | `string` |             |

Result: [DesignAssetSlice](protocol.md#designassetslice).

## design.asset.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetRemove> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DesignAssetRemove> = await client.call(
    Method.DesignAssetRemove,
    params,
);
```

Parameters: [DesignAssetIdRequest](protocol.md#designassetidrequest).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: `null`.

## design.asset.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetStart> = {
    byteLength: 'YOUR_BYTELENGTH',
    id: 'YOUR_ID',
    name: 'YOUR_NAME',
    sha256: 'YOUR_SHA256',
};
const result: ResultOf<typeof Method.DesignAssetStart> = await client.call(
    Method.DesignAssetStart,
    params,
);
```

Parameters: [DesignAssetStartRequest](protocol.md#designassetstartrequest).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `byteLength` | Yes      | `string` |             |
| `id`         | Yes      | `string` |             |
| `name`       | Yes      | `string` |             |
| `sha256`     | Yes      | `string` |             |

Result: [DesignAssetPosition](protocol.md#designassetposition).

## design.asset.thumbnail

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignAssetThumbnail> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DesignAssetThumbnail> = await client.call(
    Method.DesignAssetThumbnail,
    params,
);
```

Parameters: [DesignAssetIdRequest](protocol.md#designassetidrequest).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [DesignAssetThumbnail](protocol.md#designassetthumbnail).

## design.canvas

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignCanvas> = {
    cursor: {
        character: 1,
        record: 1,
    },
    id: 'YOUR_ID',
    includeIds: [],
    limit: 1,
    pageId: null,
    revision: null,
};
const result: ResultOf<typeof Method.DesignCanvas> = await client.call(Method.DesignCanvas, params);
```

Parameters: [DesignViewRequest](protocol.md#designviewrequest).

| Field           | Required | Type                                              | Description                                                                                              |
| --------------- | -------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `cursor`        | Yes      | [DesignCursor](protocol.md#designcursor) / `null` |                                                                                                          |
| `deferComments` | No       | `boolean`                                         | Explicit omission keeps note bodies native; absent or false retains complete legacy records.             |
| `id`            | Yes      | `string`                                          |                                                                                                          |
| `includeIds`    | Yes      | Array of `string`                                 | Additional existing layers and their dependencies; removed identities are ignored during shared refresh. |
| `limit`         | Yes      | `number`                                          |                                                                                                          |
| `pageId`        | Yes      | `null,string`                                     | Null or a removed preferred page selects the document's first page.                                      |
| `revision`      | Yes      | `null,string`                                     |                                                                                                          |

Result: [DesignCanvasPage](protocol.md#designcanvaspage).

## design.canvas.metrics

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignCanvasMetrics> = {
    id: 'YOUR_ID',
    includeIds: [],
    limit: 1,
    offset: 1,
    pageId: null,
    revision: 'YOUR_REVISION',
};
const result: ResultOf<typeof Method.DesignCanvasMetrics> = await client.call(
    Method.DesignCanvasMetrics,
    params,
);
```

Parameters: [DesignCanvasMetricsRequest](protocol.md#designcanvasmetricsrequest).

| Field        | Required | Type              | Description |
| ------------ | -------- | ----------------- | ----------- |
| `id`         | Yes      | `string`          |             |
| `includeIds` | Yes      | Array of `string` |             |
| `limit`      | Yes      | `number`          |             |
| `offset`     | Yes      | `number`          |             |
| `pageId`     | Yes      | `null,string`     |             |
| `revision`   | Yes      | `string`          |             |

Result: [DesignCanvasMetricsPage](protocol.md#designcanvasmetricspage).

## design.changes

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignChanges> = {
    commandId: 'YOUR_COMMANDID',
    cursor: {
        character: 1,
        record: 1,
    },
    id: 'YOUR_ID',
    limit: 1,
};
const result: ResultOf<typeof Method.DesignChanges> = await client.call(
    Method.DesignChanges,
    params,
);
```

Parameters: [DesignChangesRequest](protocol.md#designchangesrequest).

| Field       | Required | Type                                              | Description |
| ----------- | -------- | ------------------------------------------------- | ----------- |
| `commandId` | Yes      | `string`                                          |             |
| `cursor`    | Yes      | [DesignCursor](protocol.md#designcursor) / `null` |             |
| `id`        | Yes      | `string`                                          |             |
| `limit`     | Yes      | `number`                                          |             |

Result: [DesignRecordPage](protocol.md#designrecordpage).

## design.clipboard.copy

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignClipboardCopy> = {
    clipboardId: 'YOUR_CLIPBOARDID',
    pageId: 'YOUR_PAGEID',
    selection: [],
    sourceId: 'YOUR_SOURCEID',
    sourceRevision: 'YOUR_SOURCEREVISION',
};
const result: ResultOf<typeof Method.DesignClipboardCopy> = await client.call(
    Method.DesignClipboardCopy,
    params,
);
```

Parameters: [DesignClipboardCopyRequest](protocol.md#designclipboardcopyrequest).

| Field            | Required | Type              | Description |
| ---------------- | -------- | ----------------- | ----------- |
| `clipboardId`    | Yes      | `string`          |             |
| `pageId`         | Yes      | `string`          |             |
| `selection`      | Yes      | Array of `string` |             |
| `sourceId`       | Yes      | `string`          |             |
| `sourceRevision` | Yes      | `string`          |             |

Result: [DesignClipboardReceipt](protocol.md#designclipboardreceipt).

## design.clipboard.cut

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignClipboardCut> = {
    clipboardId: 'YOUR_CLIPBOARDID',
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    pageId: 'YOUR_PAGEID',
    selection: [],
};
const result: ResultOf<typeof Method.DesignClipboardCut> = await client.call(
    Method.DesignClipboardCut,
    params,
);
```

Parameters: [DesignClipboardCutRequest](protocol.md#designclipboardcutrequest).

| Field              | Required | Type              | Description |
| ------------------ | -------- | ----------------- | ----------- |
| `clipboardId`      | Yes      | `string`          |             |
| `commandId`        | Yes      | `string`          |             |
| `expectedRevision` | Yes      | `string`          |             |
| `id`               | Yes      | `string`          |             |
| `pageId`           | Yes      | `string`          |             |
| `selection`        | Yes      | Array of `string` |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.clipboard.paste

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignClipboardPaste> = {
    clipboardId: 'YOUR_CLIPBOARDID',
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    pageId: 'YOUR_PAGEID',
    parentId: null,
    placement: 'center',
    x: 1,
    y: 1,
};
const result: ResultOf<typeof Method.DesignClipboardPaste> = await client.call(
    Method.DesignClipboardPaste,
    params,
);
```

Parameters: [DesignClipboardPasteRequest](protocol.md#designclipboardpasterequest).

| Field              | Required | Type                                                             | Description |
| ------------------ | -------- | ---------------------------------------------------------------- | ----------- |
| `clipboardId`      | Yes      | `string`                                                         |             |
| `commandId`        | Yes      | `string`                                                         |             |
| `expectedRevision` | Yes      | `string`                                                         |             |
| `id`               | Yes      | `string`                                                         |             |
| `pageId`           | Yes      | `string`                                                         |             |
| `parentId`         | Yes      | `null,string`                                                    |             |
| `placement`        | Yes      | [DesignClipboardPlacement](protocol.md#designclipboardplacement) |             |
| `x`                | Yes      | `number`                                                         |             |
| `y`                | Yes      | `number`                                                         |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.colors

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignColors> = {
    id: 'YOUR_ID',
    limit: 1,
    offset: 1,
    pageId: 'YOUR_PAGEID',
    revision: 'YOUR_REVISION',
    selection: [],
};
const result: ResultOf<typeof Method.DesignColors> = await client.call(Method.DesignColors, params);
```

Parameters: [DesignColorReadRequest](protocol.md#designcolorreadrequest).

| Field       | Required | Type              | Description |
| ----------- | -------- | ----------------- | ----------- |
| `id`        | Yes      | `string`          |             |
| `limit`     | Yes      | `number`          |             |
| `offset`    | Yes      | `number`          |             |
| `pageId`    | Yes      | `string`          |             |
| `revision`  | Yes      | `string`          |             |
| `selection` | Yes      | Array of `string` |             |

Result: [DesignColorReadPage](protocol.md#designcolorreadpage).

## design.comment.text

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignCommentText> = {
    commentId: 'YOUR_COMMENTID',
    id: 'YOUR_ID',
    limit: 1,
    offset: 1,
    pageId: null,
    revision: 'YOUR_REVISION',
};
const result: ResultOf<typeof Method.DesignCommentText> = await client.call(
    Method.DesignCommentText,
    params,
);
```

Parameters: [DesignCommentTextRequest](protocol.md#designcommenttextrequest).

| Field       | Required | Type          | Description |
| ----------- | -------- | ------------- | ----------- |
| `commentId` | Yes      | `string`      |             |
| `id`        | Yes      | `string`      |             |
| `limit`     | Yes      | `number`      |             |
| `offset`    | Yes      | `number`      |             |
| `pageId`    | Yes      | `null,string` |             |
| `revision`  | Yes      | `string`      |             |

Result: [DesignCommentTextPage](protocol.md#designcommenttextpage).

## design.comments

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignComments> = {
    id: 'YOUR_ID',
    limit: 1,
    offset: 1,
    pageId: null,
    resolved: null,
    revision: 'YOUR_REVISION',
};
const result: ResultOf<typeof Method.DesignComments> = await client.call(
    Method.DesignComments,
    params,
);
```

Parameters: [DesignCommentsRequest](protocol.md#designcommentsrequest).

| Field      | Required | Type           | Description |
| ---------- | -------- | -------------- | ----------- |
| `id`       | Yes      | `string`       |             |
| `limit`    | Yes      | `number`       |             |
| `offset`   | Yes      | `number`       |             |
| `pageId`   | Yes      | `null,string`  |             |
| `resolved` | Yes      | `null,boolean` |             |
| `revision` | Yes      | `string`       |             |

Result: [DesignCommentsPage](protocol.md#designcommentspage).

## design.component

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignComponent> = {
    command: {
        action: 'create',
        selection: [],
    },
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    pageId: 'YOUR_PAGEID',
};
const result: ResultOf<typeof Method.DesignComponent> = await client.call(
    Method.DesignComponent,
    params,
);
```

Parameters: [DesignComponentRequest](protocol.md#designcomponentrequest).

| Field              | Required | Type                                                         | Description |
| ------------------ | -------- | ------------------------------------------------------------ | ----------- |
| `command`          | Yes      | [DesignComponentCommand](protocol.md#designcomponentcommand) |             |
| `commandId`        | Yes      | `string`                                                     |             |
| `expectedRevision` | Yes      | `string`                                                     |             |
| `id`               | Yes      | `string`                                                     |             |
| `pageId`           | Yes      | `string`                                                     |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignCreate> = {
    commandId: 'YOUR_COMMANDID',
    id: 'YOUR_ID',
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.DesignCreate> = await client.call(Method.DesignCreate, params);
```

Parameters: [DesignCreateRequest](protocol.md#designcreaterequest).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `commandId` | Yes      | `string` |             |
| `id`        | Yes      | `string` |             |
| `name`      | Yes      | `string` |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignDelete> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DesignDelete> = await client.call(Method.DesignDelete, params);
```

Parameters: [DesignDeleteRequest](protocol.md#designdeleterequest).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `commandId`        | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `id`               | Yes      | `string` |             |

Result: [DesignDeleteReceipt](protocol.md#designdeletereceipt).

## design.duplicate

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignDuplicate> = {
    commandId: 'YOUR_COMMANDID',
    id: 'YOUR_ID',
    name: 'YOUR_NAME',
    sourceId: 'YOUR_SOURCEID',
    sourceRevision: 'YOUR_SOURCEREVISION',
};
const result: ResultOf<typeof Method.DesignDuplicate> = await client.call(
    Method.DesignDuplicate,
    params,
);
```

Parameters: [DesignDuplicateRequest](protocol.md#designduplicaterequest).

| Field            | Required | Type     | Description |
| ---------------- | -------- | -------- | ----------- |
| `commandId`      | Yes      | `string` |             |
| `id`             | Yes      | `string` |             |
| `name`           | Yes      | `string` |             |
| `sourceId`       | Yes      | `string` |             |
| `sourceRevision` | Yes      | `string` |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.events

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignEvents> = {
    afterRevision: 'YOUR_AFTERREVISION',
    id: 'YOUR_ID',
    limit: 1,
};
const result: ResultOf<typeof Method.DesignEvents> = await client.call(Method.DesignEvents, params);
```

Parameters: [DesignEventsRequest](protocol.md#designeventsrequest).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `afterRevision` | Yes      | `string` |             |
| `id`            | Yes      | `string` |             |
| `limit`         | Yes      | `number` |             |

Result: [DesignEventsPage](protocol.md#designeventspage).

## design.font.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignFontList> = {
    after: null,
    limit: 1,
};
const result: ResultOf<typeof Method.DesignFontList> = await client.call(
    Method.DesignFontList,
    params,
);
```

Parameters: [DesignFontListRequest](protocol.md#designfontlistrequest).

| Field   | Required | Type          | Description |
| ------- | -------- | ------------- | ----------- |
| `after` | Yes      | `null,string` |             |
| `limit` | Yes      | `number`      |             |

Result: [DesignFontListPage](protocol.md#designfontlistpage).

## design.font.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignFontRead> = {
    id: 'YOUR_ID',
    offset: 'YOUR_OFFSET',
};
const result: ResultOf<typeof Method.DesignFontRead> = await client.call(
    Method.DesignFontRead,
    params,
);
```

Parameters: [DesignFontReadRequest](protocol.md#designfontreadrequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `id`     | Yes      | `string` |             |
| `offset` | Yes      | `string` |             |

Result: [DesignFontSlice](protocol.md#designfontslice).

## design.import

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignImport> = {
    commandId: 'YOUR_COMMANDID',
    document: {
        comments: [],
        format: 1,
        id: 'YOUR_ID',
        interactions: [],
        name: 'YOUR_NAME',
        nodes: [],
        pages: [],
        revision: 'YOUR_REVISION',
        tokens: [],
    },
    id: 'YOUR_ID',
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.DesignImport> = await client.call(Method.DesignImport, params);
```

Parameters: [DesignImportRequest](protocol.md#designimportrequest).

| Field       | Required | Type                                         | Description |
| ----------- | -------- | -------------------------------------------- | ----------- |
| `commandId` | Yes      | `string`                                     |             |
| `document`  | Yes      | [DesignDocument](protocol.md#designdocument) |             |
| `id`        | Yes      | `string`                                     |             |
| `name`      | Yes      | `string`                                     |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.layout

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignLayout> = {
    id: 'YOUR_ID',
    limit: 1,
    offset: 1,
    pageId: 'YOUR_PAGEID',
    revision: 'YOUR_REVISION',
};
const result: ResultOf<typeof Method.DesignLayout> = await client.call(Method.DesignLayout, params);
```

Parameters: [DesignLayoutRequest](protocol.md#designlayoutrequest).

| Field      | Required | Type     | Description |
| ---------- | -------- | -------- | ----------- |
| `id`       | Yes      | `string` |             |
| `limit`    | Yes      | `number` |             |
| `offset`   | Yes      | `number` |             |
| `pageId`   | Yes      | `string` |             |
| `revision` | Yes      | `string` |             |

Result: [DesignLayoutPage](protocol.md#designlayoutpage).

## design.layout.preview

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignLayoutPreview> = {
    action: 'canvas',
    key: null,
    operation: {
        op: 'layout',
        id: 'YOUR_FRAME_ID',
        pageId: 'YOUR_PAGE_ID',
        changes: {
            gap: 24,
        },
    },
    params: {
        id: 'YOUR_DESIGN_ID',
        revision: 'YOUR_SAVED_REVISION',
        pageId: 'YOUR_PAGE_ID',
        includeIds: [],
        cursor: null,
        limit: 128,
    },
};
const result: ResultOf<typeof Method.DesignLayoutPreview> = await client.call(
    Method.DesignLayoutPreview,
    params,
);
```

Requires an advertised read capability, a current saved revision and a matching page. Start with `action: "canvas"`, `key: null` and `cursor: null`. Reuse the returned key with the same canonical operation for canvas continuations, metrics and visible glyph windows. Previews do not save a revision or hydrate deferred source text.

Parameters: [DesignLayoutPreviewRequest](protocol.md#designlayoutpreviewrequest).

Type: [DesignLayoutPreviewCanvasRequest](protocol.md#designlayoutpreviewcanvasrequest) / [DesignLayoutPreviewMetricsRequest](protocol.md#designlayoutpreviewmetricsrequest) / [DesignLayoutPreviewTextRequest](protocol.md#designlayoutpreviewtextrequest).

Result: [DesignLayoutPreviewResult](protocol.md#designlayoutpreviewresult).

## design.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignList> = {
    after: null,
    limit: 1,
};
const result: ResultOf<typeof Method.DesignList> = await client.call(Method.DesignList, params);
```

Parameters: [DesignListRequest](protocol.md#designlistrequest).

| Field   | Required | Type          | Description                                                                           |
| ------- | -------- | ------------- | ------------------------------------------------------------------------------------- |
| `after` | Yes      | `null,string` |                                                                                       |
| `limit` | Yes      | `number`      |                                                                                       |
| `query` | No       | `string`      | Optional literal, case-insensitive title search across this owner's complete library. |

Result: [DesignListPage](protocol.md#designlistpage).

## design.pattern.tile

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignPatternTile> = {
    density: 1,
    id: 'YOUR_ID',
    maxDimension: 1,
    offset: 'YOUR_OFFSET',
    patternId: 'YOUR_PATTERNID',
    revision: 'YOUR_REVISION',
};
const result: ResultOf<typeof Method.DesignPatternTile> = await client.call(
    Method.DesignPatternTile,
    params,
);
```

Parameters: [DesignPatternTileRequest](protocol.md#designpatterntilerequest).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `density`      | Yes      | `number` |             |
| `id`           | Yes      | `string` |             |
| `maxDimension` | Yes      | `number` |             |
| `offset`       | Yes      | `string` |             |
| `patternId`    | Yes      | `string` |             |
| `revision`     | Yes      | `string` |             |

Result: [DesignPatternTileSlice](protocol.md#designpatterntileslice).

## design.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignRead> = {
    cursor: {
        character: 1,
        record: 1,
    },
    id: 'YOUR_ID',
    limit: 1,
    revision: null,
};
const result: ResultOf<typeof Method.DesignRead> = await client.call(Method.DesignRead, params);
```

Parameters: [DesignReadRequest](protocol.md#designreadrequest).

| Field      | Required | Type                                              | Description |
| ---------- | -------- | ------------------------------------------------- | ----------- |
| `cursor`   | Yes      | [DesignCursor](protocol.md#designcursor) / `null` |             |
| `id`       | Yes      | `string`                                          |             |
| `limit`    | Yes      | `number`                                          |             |
| `revision` | Yes      | `null,string`                                     |             |

Result: [DesignRecordPage](protocol.md#designrecordpage).

## design.save

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignSave> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    operations: [],
};
const result: ResultOf<typeof Method.DesignSave> = await client.call(Method.DesignSave, params);
```

Parameters: [DesignSaveRequest](protocol.md#designsaverequest).

| Field              | Required | Type                                                    | Description |
| ------------------ | -------- | ------------------------------------------------------- | ----------- |
| `commandId`        | Yes      | `string`                                                |             |
| `expectedRevision` | Yes      | `string`                                                |             |
| `id`               | Yes      | `string`                                                |             |
| `operations`       | Yes      | Array of [DesignOperation](protocol.md#designoperation) |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.svg.import

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignSvgImport> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    index: null,
    name: 'YOUR_NAME',
    pageId: 'YOUR_PAGEID',
    parentId: null,
    source: 'YOUR_SOURCE',
    x: 1,
    y: 1,
};
const result: ResultOf<typeof Method.DesignSvgImport> = await client.call(
    Method.DesignSvgImport,
    params,
);
```

Parameters: [DesignSvgImportRequest](protocol.md#designsvgimportrequest).

| Field              | Required | Type          | Description |
| ------------------ | -------- | ------------- | ----------- |
| `commandId`        | Yes      | `string`      |             |
| `expectedRevision` | Yes      | `string`      |             |
| `id`               | Yes      | `string`      |             |
| `index`            | Yes      | `null,number` |             |
| `name`             | Yes      | `string`      |             |
| `pageId`           | Yes      | `string`      |             |
| `parentId`         | Yes      | `null,string` |             |
| `source`           | Yes      | `string`      |             |
| `x`                | Yes      | `number`      |             |
| `y`                | Yes      | `number`      |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.text.window

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignTextWindow> = {
    cursor: {
        glyphIndex: null,
        lineIndex: 1,
        segmentIndex: 1,
    },
    id: 'YOUR_ID',
    limit: 1,
    occurrenceId: 'YOUR_OCCURRENCEID',
    pageId: 'YOUR_PAGEID',
    revision: 'YOUR_REVISION',
    window: {
        height: 1,
        width: 1,
        x: 1,
        y: 1,
    },
};
const result: ResultOf<typeof Method.DesignTextWindow> = await client.call(
    Method.DesignTextWindow,
    params,
);
```

Parameters: [DesignTextWindowRequest](protocol.md#designtextwindowrequest).

| Field           | Required | Type                                                                  | Description |
| --------------- | -------- | --------------------------------------------------------------------- | ----------- |
| `cursor`        | Yes      | [DesignTextWindowCursor](protocol.md#designtextwindowcursor) / `null` |             |
| `id`            | Yes      | `string`                                                              |             |
| `limit`         | Yes      | `number`                                                              |             |
| `occurrenceId`  | Yes      | `string`                                                              |             |
| `pageId`        | Yes      | `string`                                                              |             |
| `paintClipping` | No       | `boolean`                                                             |             |
| `revision`      | Yes      | `string`                                                              |             |
| `window`        | Yes      | [DesignGlyphBounds](protocol.md#designglyphbounds)                    |             |

Result: [DesignTextWindowPage](protocol.md#designtextwindowpage).

## design.transfer

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignTransfer> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    pageId: 'YOUR_PAGEID',
    parentId: null,
    selection: [],
    sourceId: 'YOUR_SOURCEID',
    sourcePageId: 'YOUR_SOURCEPAGEID',
    sourceRevision: 'YOUR_SOURCEREVISION',
    x: 1,
    y: 1,
};
const result: ResultOf<typeof Method.DesignTransfer> = await client.call(
    Method.DesignTransfer,
    params,
);
```

Parameters: [DesignTransferRequest](protocol.md#designtransferrequest).

| Field              | Required | Type              | Description |
| ------------------ | -------- | ----------------- | ----------- |
| `commandId`        | Yes      | `string`          |             |
| `expectedRevision` | Yes      | `string`          |             |
| `id`               | Yes      | `string`          |             |
| `pageId`           | Yes      | `string`          |             |
| `parentId`         | Yes      | `null,string`     |             |
| `selection`        | Yes      | Array of `string` |             |
| `sourceId`         | Yes      | `string`          |             |
| `sourcePageId`     | Yes      | `string`          |             |
| `sourceRevision`   | Yes      | `string`          |             |
| `x`                | Yes      | `number`          |             |
| `y`                | Yes      | `number`          |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.undo

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignUndo> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    id: 'YOUR_ID',
    targetCommandId: 'YOUR_TARGETCOMMANDID',
};
const result: ResultOf<typeof Method.DesignUndo> = await client.call(Method.DesignUndo, params);
```

Parameters: [DesignUndoRequest](protocol.md#designundorequest).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `commandId`        | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `id`               | Yes      | `string` |             |
| `targetCommandId`  | Yes      | `string` |             |

Result: [DesignReceipt](protocol.md#designreceipt).

## design.view

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DesignView> = {
    cursor: {
        character: 1,
        record: 1,
    },
    id: 'YOUR_ID',
    includeIds: [],
    limit: 1,
    pageId: null,
    revision: null,
};
const result: ResultOf<typeof Method.DesignView> = await client.call(Method.DesignView, params);
```

Parameters: [DesignViewRequest](protocol.md#designviewrequest).

| Field           | Required | Type                                              | Description                                                                                              |
| --------------- | -------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `cursor`        | Yes      | [DesignCursor](protocol.md#designcursor) / `null` |                                                                                                          |
| `deferComments` | No       | `boolean`                                         | Explicit omission keeps note bodies native; absent or false retains complete legacy records.             |
| `id`            | Yes      | `string`                                          |                                                                                                          |
| `includeIds`    | Yes      | Array of `string`                                 | Additional existing layers and their dependencies; removed identities are ignored during shared refresh. |
| `limit`         | Yes      | `number`                                          |                                                                                                          |
| `pageId`        | Yes      | `null,string`                                     | Null or a removed preferred page selects the document's first page.                                      |
| `revision`      | Yes      | `null,string`                                     |                                                                                                          |

Result: [DesignViewPage](protocol.md#designviewpage).

## devices.approve

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DevicesApprove> = {
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.DevicesApprove> = await client.call(
    Method.DevicesApprove,
    params,
);
```

Parameters: [DeviceApproveParams](protocol.md#deviceapproveparams).

| Field       | Required | Type                                | Description                                                                                   |
| ----------- | -------- | ----------------------------------- | --------------------------------------------------------------------------------------------- |
| `requestId` | Yes      | `string`                            |                                                                                               |
| `scopes`    | No       | Array of [Scope](protocol.md#scope) | Absent grants exactly what the device requested. A list here REPLACES that, and may widen it. |

Result: [DeviceApproveResult](protocol.md#deviceapproveresult).

## devices.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DevicesList> = {};
const result: ResultOf<typeof Method.DevicesList> = await client.call(Method.DevicesList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [DeviceListResult](protocol.md#devicelistresult).

## devices.reject

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DevicesReject> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.DevicesReject> = await client.call(
    Method.DevicesReject,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## devices.revoke

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.DevicesRevoke> = {
    deviceId: 'YOUR_DEVICEID',
};
const result: ResultOf<typeof Method.DevicesRevoke> = await client.call(
    Method.DevicesRevoke,
    params,
);
```

Parameters: [DeviceRefParams](protocol.md#devicerefparams).

| Field      | Required | Type     | Description |
| ---------- | -------- | -------- | ----------- |
| `deviceId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## environment.admin.fleet

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminFleet> = {
    after: null,
    providerId: null,
    siteId: null,
};
const result: ResultOf<typeof Method.EnvironmentAdminFleet> = await client.call(
    Method.EnvironmentAdminFleet,
    params,
);
```

Parameters: [VmFleetRequest](protocol.md#vmfleetrequest).

| Field        | Required | Type          | Description |
| ------------ | -------- | ------------- | ----------- |
| `after`      | Yes      | `null,string` |             |
| `providerId` | Yes      | `null,string` |             |
| `siteId`     | Yes      | `null,string` |             |

Result: [VmFleetPage](protocol.md#vmfleetpage).

## environment.admin.hostProvisioning

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminHostProvisioning> = {
    enabled: false,
    nodeId: 'YOUR_NODEID',
    providerId: 'YOUR_PROVIDERID',
    requestId: 'YOUR_REQUESTID',
    siteId: 'YOUR_SITEID',
};
const result: ResultOf<typeof Method.EnvironmentAdminHostProvisioning> = await client.call(
    Method.EnvironmentAdminHostProvisioning,
    params,
);
```

Parameters: [VmHostProvisioningRequest](protocol.md#vmhostprovisioningrequest).

| Field        | Required | Type      | Description |
| ------------ | -------- | --------- | ----------- |
| `enabled`    | Yes      | `boolean` |             |
| `nodeId`     | Yes      | `string`  |             |
| `providerId` | Yes      | `string`  |             |
| `requestId`  | Yes      | `string`  |             |
| `siteId`     | Yes      | `string`  |             |

Result: [VmHostProvisioningResult](protocol.md#vmhostprovisioningresult).

## environment.admin.inspect

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminInspect> = {
    userId: 'YOUR_USERID',
};
const result: ResultOf<typeof Method.EnvironmentAdminInspect> = await client.call(
    Method.EnvironmentAdminInspect,
    params,
);
```

Parameters: [VmAdministrationInspect](protocol.md#vmadministrationinspect).

| Field                 | Required | Type      | Description                                                                            |
| --------------------- | -------- | --------- | -------------------------------------------------------------------------------------- |
| `includeAvailability` | No       | `boolean` | Requests current regional capacity for both explicit and automatic storage.            |
| `includeResize`       | No       | `boolean` | Requests resize choices while older clients retain their original status shape.        |
| `includeSizing`       | No       | `boolean` | Requests availability plus the VM's custom sizing and custom resize limits.            |
| `includeStorage`      | No       | `boolean` | Opt into storage metadata while older administration clients keep their original view. |
| `userId`              | Yes      | `string`  |                                                                                        |

Result: [VmAdministrationView](protocol.md#vmadministrationview).

## environment.admin.mutate

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminMutate> = {
    action: 'delete',
    environmentId: 'YOUR_ENVIRONMENTID',
    generation: 'YOUR_GENERATION',
    requestId: 'YOUR_REQUESTID',
    userId: 'YOUR_USERID',
};
const result: ResultOf<typeof Method.EnvironmentAdminMutate> = await client.call(
    Method.EnvironmentAdminMutate,
    params,
);
```

Parameters: [VmAdministrationChange](protocol.md#vmadministrationchange).

Type: [VmAdministrationMutation](protocol.md#vmadministrationmutation) / [VmAdministrationProvision](protocol.md#vmadministrationprovision).

Result: [VmAdministrationView](protocol.md#vmadministrationview).

## environment.admin.network

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminNetwork> = {
    cursor: null,
};
const result: ResultOf<typeof Method.EnvironmentAdminNetwork> = await client.call(
    Method.EnvironmentAdminNetwork,
    params,
);
```

Parameters: [VmUsageNetworkRequest](protocol.md#vmusagenetworkrequest).

| Field    | Required | Type          | Description |
| -------- | -------- | ------------- | ----------- |
| `cursor` | Yes      | `null,string` |             |

Result: [VmUsageNetworkSnapshot](protocol.md#vmusagenetworksnapshot).

## environment.admin.operation

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminOperation> = {
    operationId: 'YOUR_OPERATIONID',
    userId: 'YOUR_USERID',
};
const result: ResultOf<typeof Method.EnvironmentAdminOperation> = await client.call(
    Method.EnvironmentAdminOperation,
    params,
);
```

Parameters: [VmAdministrationOperationLookup](protocol.md#vmadministrationoperationlookup).

| Field         | Required | Type     | Description |
| ------------- | -------- | -------- | ----------- |
| `operationId` | Yes      | `string` |             |
| `userId`      | Yes      | `string` |             |

Result: [VmAdministrationOperationReceipt](protocol.md#vmadministrationoperationreceipt).

## environment.admin.usage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentAdminUsage> = {
    userId: 'YOUR_USERID',
};
const result: ResultOf<typeof Method.EnvironmentAdminUsage> = await client.call(
    Method.EnvironmentAdminUsage,
    params,
);
```

Parameters: [VmUsageAdministrativeRequest](protocol.md#vmusageadministrativerequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `userId` | Yes      | `string` |             |

Result: [VmUsageSnapshot](protocol.md#vmusagesnapshot).

## environment.prepare

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentPrepare> = {};
const result: ResultOf<typeof Method.EnvironmentPrepare> = await client.call(
    Method.EnvironmentPrepare,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [EnvironmentPreparationPage](protocol.md#environmentpreparationpage).

## environment.status

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentStatus> = {
    cursor: 'YOUR_CURSOR',
    operationId: 'YOUR_OPERATIONID',
};
const result: ResultOf<typeof Method.EnvironmentStatus> = await client.call(
    Method.EnvironmentStatus,
    params,
);
```

Parameters: [EnvironmentPreparationQuery](protocol.md#environmentpreparationquery).

| Field         | Required | Type     | Description |
| ------------- | -------- | -------- | ----------- |
| `cursor`      | Yes      | `string` |             |
| `operationId` | Yes      | `string` |             |

Result: [EnvironmentPreparationPage](protocol.md#environmentpreparationpage).

## environment.usage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentUsage> = {};
const result: ResultOf<typeof Method.EnvironmentUsage> = await client.call(
    Method.EnvironmentUsage,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [VmUsageSnapshot](protocol.md#vmusagesnapshot).

## environment.visit

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentVisit> = {};
const result: ResultOf<typeof Method.EnvironmentVisit> = await client.call(
    Method.EnvironmentVisit,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [EnvironmentVisitResult](protocol.md#environmentvisitresult).

## environments.attach

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentsAttach> = {
    name: 'YOUR_NAME',
    platform: 'linux',
    root: 'YOUR_ROOT',
};
const result: ResultOf<typeof Method.EnvironmentsAttach> = await client.call(
    Method.EnvironmentsAttach,
    params,
);
```

Parameters: [AttachEnvironmentParams](protocol.md#attachenvironmentparams).

| Field                 | Required | Type                                                                    | Description                                                                                     |
| --------------------- | -------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `description`         | No       | `string`                                                                | What the environment is for and what it has installed, shown to the model.                      |
| `excelText`           | No       | `true`                                                                  | Scoped owner can extract bounded text from an authorized legacy Excel workbook.                 |
| `excluded`            | No       | Array of `string`                                                       | Absolute, normalized paths inside the roots that the file tools must never use, such as a       |
| `key`                 | No       | `string`                                                                | A stable key the client chooses for this environment. Attaching again with the same key by      |
| `mcpServers`          | No       | Array of `string`                                                       | Private, distinct MCP server names available through this owner. Send only with                 |
| `name`                | Yes      | `string`                                                                | User-facing name, such as "CI container".                                                       |
| `pdfPage`             | No       | `true`                                                                  | Owner can render a bounded physical PDF page from its authorized workspace.                     |
| `pdfText`             | No       | `true`                                                                  | Owner can extract bounded PDF text from an authorized workspace file in isolation.              |
| `platform`            | Yes      | [AttachedEnvironmentPlatform](protocol.md#attachedenvironmentplatform)  |                                                                                                 |
| `replicaOf`           | No       | `string`                                                                | Set when attaching a replica: the id of the environment it was replicated from, attached on     |
| `replicaReservations` | No       | `true`                                                                  | May retain a single-use sibling snapshot. Requires replication and attachedReplicaReservations. |
| `replication`         | No       | `"filesystem-v1"`                                                       | The host can answer `replicate`, `promote` and `discard` for this environment under this        |
| `robloxStudio`        | No       | `true`                                                                  | Linux owner offers Nexa's preinstalled Roblox editor at                                         |
| `root`                | Yes      | `string`                                                                | Absolute path of the working directory tools start in.                                          |
| `roots`               | No       | Array of [AttachedEnvironmentRoot](protocol.md#attachedenvironmentroot) | Every directory the agent's file tools may use, when it is more than `root` alone. `root`       |
| `verification`        | No       | `"process-tree-v1"`                                                     | Private responder capability. Send only when the gateway advertises scoped execution.           |

Result: [AttachedEnvironment](protocol.md#attachedenvironment).

## environments.detach

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentsDetach> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.EnvironmentsDetach> = await client.call(
    Method.EnvironmentsDetach,
    params,
);
```

Parameters: [AttachedEnvironmentParams](protocol.md#attachedenvironmentparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [AttachedEnvironmentRespondResult](protocol.md#attachedenvironmentrespondresult).

## environments.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentsList> = {};
const result: ResultOf<typeof Method.EnvironmentsList> = await client.call(
    Method.EnvironmentsList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [AttachedEnvironmentsPage](protocol.md#attachedenvironmentspage).

## environments.respond

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.EnvironmentsRespond> = {
    requestId: 'YOUR_REQUESTID',
    result: {
        kind: 'mcp-result',
        result: {},
    },
};
const result: ResultOf<typeof Method.EnvironmentsRespond> = await client.call(
    Method.EnvironmentsRespond,
    params,
);
```

Parameters: [AttachedEnvironmentRespondParams](protocol.md#attachedenvironmentrespondparams).

| Field       | Required | Type                                                               | Description |
| ----------- | -------- | ------------------------------------------------------------------ | ----------- |
| `requestId` | Yes      | `string`                                                           |             |
| `result`    | Yes      | [AttachedEnvironmentResult](protocol.md#attachedenvironmentresult) |             |

Result: [AttachedEnvironmentRespondResult](protocol.md#attachedenvironmentrespondresult).

## health

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.Health> = {};
const result: ResultOf<typeof Method.Health> = await client.call(Method.Health, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [HealthResult](protocol.md#healthresult).

## jobs.add

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.JobsAdd> = {
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.JobsAdd> = await client.call(Method.JobsAdd, params);
```

Parameters: [JobAddParams](protocol.md#jobaddparams).

| Field             | Required | Type      | Description                                                                    |
| ----------------- | -------- | --------- | ------------------------------------------------------------------------------ |
| `agentId`         | No       | `string`  |                                                                                |
| `at`              | No       | `number`  |                                                                                |
| `command`         | No       | `string`  | A shell command to run.                                                        |
| `cron`            | No       | `string`  | A cron expression. Exactly one of `cron`, `intervalMs` and `at` must be given. |
| `deliverTo`       | No       | `string`  | Where the answer goes, as `channel:conversation` — `telegram:12345`.           |
| `enabled`         | No       | `boolean` |                                                                                |
| `intervalMs`      | No       | `number`  |                                                                                |
| `name`            | Yes      | `string`  |                                                                                |
| `prompt`          | No       | `string`  | An agent turn to run. Exactly one of `prompt` and `command` must be given.     |
| `silentWhenEmpty` | No       | `boolean` | Say nothing when the turn produced nothing. A quiet night should be quiet.     |
| `timezone`        | No       | `string`  |                                                                                |

Result: [IdParams](protocol.md#idparams).

## jobs.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.JobsList> = {};
const result: ResultOf<typeof Method.JobsList> = await client.call(Method.JobsList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [Job](protocol.md#job).

## jobs.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.JobsRemove> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.JobsRemove> = await client.call(Method.JobsRemove, params);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## logs.tail

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LogsTail> = {};
const result: ResultOf<typeof Method.LogsTail> = await client.call(Method.LogsTail, params);
```

Parameters: [LogTailParams](protocol.md#logtailparams).

| Field   | Required | Type                             | Description                                                                     |
| ------- | -------- | -------------------------------- | ------------------------------------------------------------------------------- |
| `level` | No       | [LogLevel](protocol.md#loglevel) | Only lines at or above this level.                                              |
| `limit` | No       | `number`                         | How many lines back to read. Absent reads everything the buffer still holds.    |
| `scope` | No       | `string`                         | Only lines from this subsystem, e.g. `gateway`.                                 |
| `since` | No       | `number`                         | Only lines newer than this timestamp, so a poller does not re-read what it has. |

Result: Array of [LogRecord](protocol.md#logrecord).

## luau.editor.close

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorClose> = {
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.LuauEditorClose> = await client.call(
    Method.LuauEditorClose,
    params,
);
```

Parameters: [LuauEditorHandle](protocol.md#luaueditorhandle).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `handle` | Yes      | `string` |             |
| `id`     | Yes      | `string` |             |

Result: [LuauEditorAck](protocol.md#luaueditorack).

## luau.editor.commit

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorCommit> = {
    definitions: [],
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
    paths: [],
    revision: 1,
};
const result: ResultOf<typeof Method.LuauEditorCommit> = await client.call(
    Method.LuauEditorCommit,
    params,
);
```

Parameters: [LuauEditorCommit](protocol.md#luaueditorcommit).

| Field         | Required | Type              | Description |
| ------------- | -------- | ----------------- | ----------- |
| `definitions` | Yes      | Array of `string` |             |
| `handle`      | Yes      | `string`          |             |
| `id`          | Yes      | `string`          |             |
| `paths`       | Yes      | Array of `string` |             |
| `revision`    | Yes      | `number`          |             |

Result: [LuauEditorReport](protocol.md#luaueditorreport).

## luau.editor.completion

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorCompletion> = {
    character: 1,
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
    line: 1,
    name: 'YOUR_NAME',
    revision: 1,
};
const result: ResultOf<typeof Method.LuauEditorCompletion> = await client.call(
    Method.LuauEditorCompletion,
    params,
);
```

Parameters: [LuauEditorQuery](protocol.md#luaueditorquery).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `character` | Yes      | `number` |             |
| `handle`    | Yes      | `string` |             |
| `id`        | Yes      | `string` |             |
| `line`      | Yes      | `number` |             |
| `name`      | Yes      | `string` |             |
| `revision`  | Yes      | `number` |             |

Result: [LuauEditorCompletion](protocol.md#luaueditorcompletion).

## luau.editor.definition

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorDefinition> = {
    character: 1,
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
    line: 1,
    name: 'YOUR_NAME',
    revision: 1,
};
const result: ResultOf<typeof Method.LuauEditorDefinition> = await client.call(
    Method.LuauEditorDefinition,
    params,
);
```

Parameters: [LuauEditorQuery](protocol.md#luaueditorquery).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `character` | Yes      | `number` |             |
| `handle`    | Yes      | `string` |             |
| `id`        | Yes      | `string` |             |
| `line`      | Yes      | `number` |             |
| `name`      | Yes      | `string` |             |
| `revision`  | Yes      | `number` |             |

Result: [LuauEditorDefinition](protocol.md#luaueditordefinition).

## luau.editor.hover

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorHover> = {
    character: 1,
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
    line: 1,
    name: 'YOUR_NAME',
    revision: 1,
};
const result: ResultOf<typeof Method.LuauEditorHover> = await client.call(
    Method.LuauEditorHover,
    params,
);
```

Parameters: [LuauEditorQuery](protocol.md#luaueditorquery).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `character` | Yes      | `number` |             |
| `handle`    | Yes      | `string` |             |
| `id`        | Yes      | `string` |             |
| `line`      | Yes      | `number` |             |
| `name`      | Yes      | `string` |             |
| `revision`  | Yes      | `number` |             |

Result: [LuauEditorHover](protocol.md#luaueditorhover).

## luau.editor.stage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorStage> = {
    complete: false,
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
    name: 'YOUR_NAME',
    offset: 1,
    revision: 1,
    source: 'YOUR_SOURCE',
};
const result: ResultOf<typeof Method.LuauEditorStage> = await client.call(
    Method.LuauEditorStage,
    params,
);
```

Parameters: [LuauEditorSourcePart](protocol.md#luaueditorsourcepart).

| Field      | Required | Type      | Description |
| ---------- | -------- | --------- | ----------- |
| `complete` | Yes      | `boolean` |             |
| `handle`   | Yes      | `string`  |             |
| `id`       | Yes      | `string`  |             |
| `name`     | Yes      | `string`  |             |
| `offset`   | Yes      | `number`  |             |
| `revision` | Yes      | `number`  |             |
| `source`   | Yes      | `string`  |             |

Result: [LuauEditorAck](protocol.md#luaueditorack).

## luau.editor.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.LuauEditorStart> = {
    handle: 'YOUR_HANDLE',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.LuauEditorStart> = await client.call(
    Method.LuauEditorStart,
    params,
);
```

Parameters: [LuauEditorHandle](protocol.md#luaueditorhandle).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `handle` | Yes      | `string` |             |
| `id`     | Yes      | `string` |             |

Result: [LuauEditorAck](protocol.md#luaueditorack).

## maestro.linkedComputers.noticed

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MaestroLinkedComputersNoticed> = {};
const result: ResultOf<typeof Method.MaestroLinkedComputersNoticed> = await client.call(
    Method.MaestroLinkedComputersNoticed,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [MaestroLinkedComputersNoticed](protocol.md#maestrolinkedcomputersnoticed).

## maestro.models.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MaestroModelsList> = {};
const result: ResultOf<typeof Method.MaestroModelsList> = await client.call(
    Method.MaestroModelsList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [MaestroModelsPage](protocol.md#maestromodelspage).

## maestro.policy.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MaestroPolicyGet> = {};
const result: ResultOf<typeof Method.MaestroPolicyGet> = await client.call(
    Method.MaestroPolicyGet,
    params,
);
```

Parameters: [MaestroPolicyReadParams](protocol.md#maestropolicyreadparams).

| Field                  | Required | Type   | Description |
| ---------------------- | -------- | ------ | ----------- |
| `automaticEnvironment` | No       | `true` |             |
| `nuanceResearch`       | No       | `true` |             |
| `planOnly`             | No       | `true` |             |
| `qualityScenes`        | No       | `true` |             |

Result: [MaestroPolicyView](protocol.md#maestropolicyview).

## maestro.policy.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MaestroPolicySet> = {
    policy: {
        environments: {
            disabled: [],
        },
        goal: 'balanced',
        limits: {
            agents: {
                enabled: false,
                maxCount: null,
                maxDepth: null,
            },
            ceiling: {
                enabled: false,
                tier: 'base',
            },
            data: {
                enabled: false,
                fileProviders: [],
            },
            refusals: 'ask',
            spending: {
                enabled: false,
                monthMicros: null,
                taskMicros: null,
            },
        },
        models: {
            baseModel: {
                model: 'YOUR_MODEL',
                provider: 'YOUR_PROVIDER',
            },
            disabledModels: [],
            disabledProviders: [],
            leadModel: {
                model: 'YOUR_MODEL',
                provider: 'YOUR_PROVIDER',
            },
        },
        roles: {
            build: false,
            fix: false,
            plan: false,
            review: false,
        },
        width: null,
    },
    revision: 1,
};
const result: ResultOf<typeof Method.MaestroPolicySet> = await client.call(
    Method.MaestroPolicySet,
    params,
);
```

Parameters: [MaestroPolicySetParams](protocol.md#maestropolicysetparams).

| Field      | Required | Type                                       | Description                     |
| ---------- | -------- | ------------------------------------------ | ------------------------------- |
| `policy`   | Yes      | [MaestroPolicy](protocol.md#maestropolicy) |                                 |
| `revision` | Yes      | `integer`                                  | The revision the caller edited. |

Result: [MaestroPolicyView](protocol.md#maestropolicyview).

## media.acknowledge

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MediaAcknowledge> = {
    id: 'YOUR_ID',
    received: false,
};
const result: ResultOf<typeof Method.MediaAcknowledge> = await client.call(
    Method.MediaAcknowledge,
    params,
);
```

Parameters: [MediaAcknowledgeParams](protocol.md#mediaacknowledgeparams).

| Field      | Required | Type      | Description |
| ---------- | -------- | --------- | ----------- |
| `id`       | Yes      | `string`  |             |
| `received` | Yes      | `boolean` |             |

Result: [OkResult](protocol.md#okresult).

## meet.admit

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetAdmit> = {
    meetingId: 'YOUR_MEETINGID',
    participantIds: [],
};
const result: ResultOf<typeof Method.MeetAdmit> = await client.call(Method.MeetAdmit, params);
```

Parameters: [MeetWaitingParams](protocol.md#meetwaitingparams).

| Field            | Required | Type              | Description |
| ---------------- | -------- | ----------------- | ----------- |
| `meetingId`      | Yes      | `string`          |             |
| `participantIds` | Yes      | Array of `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.chat.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetChatRead> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetChatRead> = await client.call(Method.MeetChatRead, params);
```

Parameters: [MeetPageParams](protocol.md#meetpageparams).

| Field       | Required | Type      | Description                  |
| ----------- | -------- | --------- | ---------------------------- |
| `before`    | No       | `integer` | Only what has a lower `seq`. |
| `limit`     | No       | `integer` |                              |
| `meetingId` | Yes      | `string`  |                              |

Result: [MeetChatPage](protocol.md#meetchatpage).

## meet.chat.send

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetChatSend> = {
    clientId: 'YOUR_CLIENTID',
    meetingId: 'YOUR_MEETINGID',
    text: 'YOUR_TEXT',
};
const result: ResultOf<typeof Method.MeetChatSend> = await client.call(Method.MeetChatSend, params);
```

Parameters: [MeetChatSendParams](protocol.md#meetchatsendparams).

| Field       | Required | Type     | Description                                                                                  |
| ----------- | -------- | -------- | -------------------------------------------------------------------------------------------- |
| `clientId`  | Yes      | `string` | Made by the client. Sending the same one again changes nothing and returns the same message. |
| `meetingId` | Yes      | `string` |                                                                                              |
| `text`      | Yes      | `string` |                                                                                              |

Result: [MeetMessage](protocol.md#meetmessage).

## meet.clean

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetClean> = {
    cleaning: {
        noise: false,
        others: false,
    },
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetClean> = await client.call(Method.MeetClean, params);
```

Parameters: [MeetCleanParams](protocol.md#meetcleanparams).

| Field       | Required | Type                                       | Description |
| ----------- | -------- | ------------------------------------------ | ----------- |
| `cleaning`  | Yes      | [VoiceCleaning](protocol.md#voicecleaning) |             |
| `meetingId` | Yes      | `string`                                   |             |

Result: [MeetCleaned](protocol.md#meetcleaned).

## meet.clock

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetClock> = {};
const result: ResultOf<typeof Method.MeetClock> = await client.call(Method.MeetClock, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [MeetClockResult](protocol.md#meetclockresult).

## meet.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetCreate> = {
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.MeetCreate> = await client.call(Method.MeetCreate, params);
```

Parameters: [MeetCreateParams](protocol.md#meetcreateparams).

| Field      | Required | Type                                                   | Description |
| ---------- | -------- | ------------------------------------------------------ | ----------- |
| `name`     | Yes      | `string`                                               |             |
| `settings` | No       | [PartialMeetSettings](protocol.md#partialmeetsettings) |             |

Result: [MeetView](protocol.md#meetview).

## meet.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetDelete> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetDelete> = await client.call(Method.MeetDelete, params);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.end

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetEnd> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetEnd> = await client.call(Method.MeetEnd, params);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetGet> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetGet> = await client.call(Method.MeetGet, params);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [MeetView](protocol.md#meetview).

## meet.hand

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetHand> = {
    meetingId: 'YOUR_MEETINGID',
    raised: false,
};
const result: ResultOf<typeof Method.MeetHand> = await client.call(Method.MeetHand, params);
```

Parameters: [MeetHandParams](protocol.md#meethandparams).

| Field           | Required | Type      | Description |
| --------------- | -------- | --------- | ----------- |
| `meetingId`     | Yes      | `string`  |             |
| `participantId` | No       | `string`  |             |
| `raised`        | Yes      | `boolean` |             |

Result: [OkResult](protocol.md#okresult).

## meet.invite.renew

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetInviteRenew> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetInviteRenew> = await client.call(
    Method.MeetInviteRenew,
    params,
);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [MeetInviteResult](protocol.md#meetinviteresult).

## meet.invite.revoke

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetInviteRevoke> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetInviteRevoke> = await client.call(
    Method.MeetInviteRevoke,
    params,
);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.join

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetJoin> = {};
const result: ResultOf<typeof Method.MeetJoin> = await client.call(Method.MeetJoin, params);
```

Parameters: [MeetJoinParams](protocol.md#meetjoinparams).

| Field       | Required | Type                                                  | Description                                       |
| ----------- | -------- | ----------------------------------------------------- | ------------------------------------------------- |
| `decodes`   | No       | Array of [MeetVideoCodec](protocol.md#meetvideocodec) | For {@link MeetParticipant.decodes}.              |
| `invite`    | No       | `string`                                              |                                                   |
| `meetingId` | No       | `string`                                              |                                                   |
| `name`      | No       | `string`                                              | The name to show. The account's name when absent. |

Result: [MeetJoinResult](protocol.md#meetjoinresult).

## meet.leave

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetLeave> = {
    meetingId: 'YOUR_MEETINGID',
    seat: 'YOUR_SEAT',
};
const result: ResultOf<typeof Method.MeetLeave> = await client.call(Method.MeetLeave, params);
```

Parameters: [MeetLeaveParams](protocol.md#meetleaveparams).

| Field       | Required | Type     | Description                                                                            |
| ----------- | -------- | -------- | -------------------------------------------------------------------------------------- |
| `meetingId` | Yes      | `string` |                                                                                        |
| `seat`      | Yes      | `string` | The seat that `meet.join` gave to this window. It also counts after a lost connection. |

Result: [OkResult](protocol.md#okresult).

## meet.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetList> = {};
const result: ResultOf<typeof Method.MeetList> = await client.call(Method.MeetList, params);
```

Parameters: [MeetListParams](protocol.md#meetlistparams).

| Field   | Required | Type      | Description                    |
| ------- | -------- | --------- | ------------------------------ |
| `after` | No       | `string`  | The `next` of the page before. |
| `limit` | No       | `integer` |                                |

Result: [MeetListResult](protocol.md#meetlistresult).

## meet.nexa.clear

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetNexaClear> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetNexaClear> = await client.call(
    Method.MeetNexaClear,
    params,
);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.nexa.hush

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetNexaHush> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetNexaHush> = await client.call(Method.MeetNexaHush, params);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.nexa.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetNexaRemove> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetNexaRemove> = await client.call(
    Method.MeetNexaRemove,
    params,
);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.nexa.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetNexaSet> = {
    meetingId: 'YOUR_MEETINGID',
    mode: 'called',
};
const result: ResultOf<typeof Method.MeetNexaSet> = await client.call(Method.MeetNexaSet, params);
```

Parameters: [MeetNexaParams](protocol.md#meetnexaparams).

| Field       | Required | Type                                     | Description |
| ----------- | -------- | ---------------------------------------- | ----------- |
| `meetingId` | Yes      | `string`                                 |             |
| `mode`      | Yes      | [MeetNexaMode](protocol.md#meetnexamode) |             |

Result: [OkResult](protocol.md#okresult).

## meet.nexa.show

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetNexaShow> = {
    conversationId: 'YOUR_CONVERSATIONID',
    file: 'YOUR_FILE',
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetNexaShow> = await client.call(Method.MeetNexaShow, params);
```

Parameters: [MeetShowParams](protocol.md#meetshowparams).

| Field            | Required | Type     | Description                   |
| ---------------- | -------- | -------- | ----------------------------- |
| `conversationId` | Yes      | `string` |                               |
| `file`           | Yes      | `string` | The id of the delivered file. |
| `meetingId`      | Yes      | `string` |                               |

Result: [OkResult](protocol.md#okresult).

## meet.nexa.tile

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetNexaTile> = {
    id: 'YOUR_ID',
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetNexaTile> = await client.call(Method.MeetNexaTile, params);
```

Parameters: [MeetTileParams](protocol.md#meettileparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `id`        | Yes      | `string` |             |
| `meetingId` | Yes      | `string` |             |

Result: [MeetTileFile](protocol.md#meettilefile).

## meet.player.add

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerAdd> = {
    meetingId: 'YOUR_MEETINGID',
    source: {
        kind: 'youtube',
        videoId: 'YOUR_VIDEOID',
    },
};
const result: ResultOf<typeof Method.MeetPlayerAdd> = await client.call(
    Method.MeetPlayerAdd,
    params,
);
```

Parameters: [MeetPlayerAddParams](protocol.md#meetplayeraddparams).

| Field       | Required | Type                                         | Description |
| ----------- | -------- | -------------------------------------------- | ----------- |
| `meetingId` | Yes      | `string`                                     |             |
| `source`    | Yes      | [MeetPlaySource](protocol.md#meetplaysource) |             |

Result: [MeetPlayerAdded](protocol.md#meetplayeradded).

## meet.player.go

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerGo> = {
    from: 'YOUR_FROM',
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetPlayerGo> = await client.call(Method.MeetPlayerGo, params);
```

Parameters: [MeetPlayerGoParams](protocol.md#meetplayergoparams).

| Field       | Required | Type     | Description                                                                 |
| ----------- | -------- | -------- | --------------------------------------------------------------------------- |
| `from`      | Yes      | `string` | The track that the caller sees playing, so that two people do not skip two. |
| `meetingId` | Yes      | `string` |                                                                             |
| `to`        | No       | `string` | Where to go. The next track when absent, and the end when there is none.    |

Result: [OkResult](protocol.md#okresult).

## meet.player.move

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerMove> = {
    meetingId: 'YOUR_MEETINGID',
    trackId: 'YOUR_TRACKID',
};
const result: ResultOf<typeof Method.MeetPlayerMove> = await client.call(
    Method.MeetPlayerMove,
    params,
);
```

Parameters: [MeetPlayerMoveParams](protocol.md#meetplayermoveparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `before`    | No       | `string` |             |
| `meetingId` | Yes      | `string` |             |
| `trackId`   | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.player.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerRemove> = {
    meetingId: 'YOUR_MEETINGID',
    trackId: 'YOUR_TRACKID',
};
const result: ResultOf<typeof Method.MeetPlayerRemove> = await client.call(
    Method.MeetPlayerRemove,
    params,
);
```

Parameters: [MeetPlayerTrackParams](protocol.md#meetplayertrackparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |
| `trackId`   | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.player.report

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerReport> = {
    at: 1,
    meetingId: 'YOUR_MEETINGID',
    outcome: 'failed',
    trackId: 'YOUR_TRACKID',
};
const result: ResultOf<typeof Method.MeetPlayerReport> = await client.call(
    Method.MeetPlayerReport,
    params,
);
```

Parameters: [MeetPlayerReportParams](protocol.md#meetplayerreportparams).

| Field       | Required | Type                      | Description                                      |
| ----------- | -------- | ------------------------- | ------------------------------------------------ |
| `at`        | Yes      | `integer`                 | The `at` of the player that the report is about. |
| `meetingId` | Yes      | `string`                  |                                                  |
| `outcome`   | Yes      | `"failed"` / `"finished"` |                                                  |
| `trackId`   | Yes      | `string`                  |                                                  |

Result: [OkResult](protocol.md#okresult).

## meet.player.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerSet> = {
    meetingId: 'YOUR_MEETINGID',
    trackId: 'YOUR_TRACKID',
};
const result: ResultOf<typeof Method.MeetPlayerSet> = await client.call(
    Method.MeetPlayerSet,
    params,
);
```

Parameters: [MeetPlayerSetParams](protocol.md#meetplayersetparams).

| Field       | Required | Type      | Description                                                   |
| ----------- | -------- | --------- | ------------------------------------------------------------- |
| `meetingId` | Yes      | `string`  |                                                               |
| `playing`   | No       | `boolean` |                                                               |
| `position`  | No       | `number`  | Seconds into the track. Without it, the place stays as it is. |
| `trackId`   | Yes      | `string`  | The track that the caller sees playing.                       |

Result: [OkResult](protocol.md#okresult).

## meet.player.stop

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPlayerStop> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetPlayerStop> = await client.call(
    Method.MeetPlayerStop,
    params,
);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.preview

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetPreview> = {};
const result: ResultOf<typeof Method.MeetPreview> = await client.call(Method.MeetPreview, params);
```

Parameters: [MeetPreviewParams](protocol.md#meetpreviewparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `invite`    | No       | `string` |             |
| `meetingId` | No       | `string` |             |

Result: [MeetPreview](protocol.md#meetpreview).

## meet.refuse

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetRefuse> = {
    meetingId: 'YOUR_MEETINGID',
    participantIds: [],
};
const result: ResultOf<typeof Method.MeetRefuse> = await client.call(Method.MeetRefuse, params);
```

Parameters: [MeetWaitingParams](protocol.md#meetwaitingparams).

| Field            | Required | Type              | Description |
| ---------------- | -------- | ----------------- | ----------- |
| `meetingId`      | Yes      | `string`          |             |
| `participantIds` | Yes      | Array of `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetRemove> = {
    meetingId: 'YOUR_MEETINGID',
    participantId: 'YOUR_PARTICIPANTID',
};
const result: ResultOf<typeof Method.MeetRemove> = await client.call(Method.MeetRemove, params);
```

Parameters: [MeetParticipantParams](protocol.md#meetparticipantparams).

| Field           | Required | Type     | Description |
| --------------- | -------- | -------- | ----------- |
| `meetingId`     | Yes      | `string` |             |
| `participantId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.resume

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetResume> = {
    meetingId: 'YOUR_MEETINGID',
    seat: 'YOUR_SEAT',
};
const result: ResultOf<typeof Method.MeetResume> = await client.call(Method.MeetResume, params);
```

Parameters: [MeetResumeParams](protocol.md#meetresumeparams).

| Field       | Required | Type                                                  | Description                                                           |
| ----------- | -------- | ----------------------------------------------------- | --------------------------------------------------------------------- |
| `decodes`   | No       | Array of [MeetVideoCodec](protocol.md#meetvideocodec) | As in {@link MeetJoinParams}. What was told before stays when absent. |
| `meetingId` | Yes      | `string`                                              |                                                                       |
| `seat`      | Yes      | `string`                                              |                                                                       |

Result: [MeetJoinResult](protocol.md#meetjoinresult).

## meet.silence

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetSilence> = {
    meetingId: 'YOUR_MEETINGID',
    participantId: 'YOUR_PARTICIPANTID',
    source: 'camera',
};
const result: ResultOf<typeof Method.MeetSilence> = await client.call(Method.MeetSilence, params);
```

Parameters: [MeetSilenceParams](protocol.md#meetsilenceparams).

| Field           | Required | Type                                 | Description |
| --------------- | -------- | ------------------------------------ | ----------- |
| `block`         | No       | `boolean`                            |             |
| `meetingId`     | Yes      | `string`                             |             |
| `participantId` | Yes      | `string`                             |             |
| `source`        | Yes      | [MeetSource](protocol.md#meetsource) |             |

Result: [OkResult](protocol.md#okresult).

## meet.transcript.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetTranscriptDelete> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetTranscriptDelete> = await client.call(
    Method.MeetTranscriptDelete,
    params,
);
```

Parameters: [MeetParams](protocol.md#meetparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `meetingId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## meet.transcript.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetTranscriptRead> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetTranscriptRead> = await client.call(
    Method.MeetTranscriptRead,
    params,
);
```

Parameters: [MeetPageParams](protocol.md#meetpageparams).

| Field       | Required | Type      | Description                  |
| ----------- | -------- | --------- | ---------------------------- |
| `before`    | No       | `integer` | Only what has a lower `seq`. |
| `limit`     | No       | `integer` |                              |
| `meetingId` | Yes      | `string`  |                              |

Result: [MeetTranscriptPage](protocol.md#meettranscriptpage).

## meet.unblock

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetUnblock> = {
    meetingId: 'YOUR_MEETINGID',
    participantId: 'YOUR_PARTICIPANTID',
    source: 'camera',
};
const result: ResultOf<typeof Method.MeetUnblock> = await client.call(Method.MeetUnblock, params);
```

Parameters: [MeetUnblockParams](protocol.md#meetunblockparams).

| Field           | Required | Type                                 | Description |
| --------------- | -------- | ------------------------------------ | ----------- |
| `meetingId`     | Yes      | `string`                             |             |
| `participantId` | Yes      | `string`                             |             |
| `source`        | Yes      | [MeetSource](protocol.md#meetsource) |             |

Result: [OkResult](protocol.md#okresult).

## meet.update

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.MeetUpdate> = {
    meetingId: 'YOUR_MEETINGID',
};
const result: ResultOf<typeof Method.MeetUpdate> = await client.call(Method.MeetUpdate, params);
```

Parameters: [MeetUpdateParams](protocol.md#meetupdateparams).

| Field       | Required | Type                                                   | Description |
| ----------- | -------- | ------------------------------------------------------ | ----------- |
| `meetingId` | Yes      | `string`                                               |             |
| `name`      | No       | `string`                                               |             |
| `settings`  | No       | [PartialMeetSettings](protocol.md#partialmeetsettings) |             |

Result: [OkResult](protocol.md#okresult).

## processes.input

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ProcessesInput> = {
    data: 'YOUR_DATA',
    processId: 'YOUR_PROCESSID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ProcessesInput> = await client.call(
    Method.ProcessesInput,
    params,
);
```

Parameters: [ProcessInput](protocol.md#processinput).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `data`      | Yes      | `string` |             |
| `processId` | Yes      | `string` |             |
| `sessionId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## processes.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ProcessesList> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ProcessesList> = await client.call(
    Method.ProcessesList,
    params,
);
```

Parameters: [SessionRef](protocol.md#sessionref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: Array of [BackgroundProcess](protocol.md#backgroundprocess).

## processes.log

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ProcessesLog> = {
    processId: 'YOUR_PROCESSID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ProcessesLog> = await client.call(Method.ProcessesLog, params);
```

Parameters: [ProcessLogRef](protocol.md#processlogref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `offset`    | No       | `string` |             |
| `processId` | Yes      | `string` |             |
| `sessionId` | Yes      | `string` |             |

Result: [BackgroundProcessLog](protocol.md#backgroundprocesslog).

## processes.resize

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ProcessesResize> = {
    cols: 1,
    processId: 'YOUR_PROCESSID',
    rows: 1,
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ProcessesResize> = await client.call(
    Method.ProcessesResize,
    params,
);
```

Parameters: [ProcessResize](protocol.md#processresize).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `cols`      | Yes      | `number` |             |
| `processId` | Yes      | `string` |             |
| `rows`      | Yes      | `number` |             |
| `sessionId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## processes.stop

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ProcessesStop> = {
    processId: 'YOUR_PROCESSID',
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.ProcessesStop> = await client.call(
    Method.ProcessesStop,
    params,
);
```

Parameters: [BackgroundProcessRef](protocol.md#backgroundprocessref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `processId` | Yes      | `string` |             |
| `sessionId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## redteam.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RedteamGet> = {
    effortId: 'YOUR_EFFORTID',
    findingCursor: null,
    revision: null,
    taskCursor: null,
};
const result: ResultOf<typeof Method.RedteamGet> = await client.call(Method.RedteamGet, params);
```

Parameters: [RedTeamGetRequest](protocol.md#redteamgetrequest).

| Field           | Required | Type          | Description |
| --------------- | -------- | ------------- | ----------- |
| `effortId`      | Yes      | `string`      |             |
| `findingCursor` | Yes      | `null,string` |             |
| `revision`      | Yes      | `null,string` |             |
| `taskCursor`    | Yes      | `null,string` |             |

Result: [RedTeamSnapshot](protocol.md#redteamsnapshot).

## redteam.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RedteamList> = {
    afterEffortId: null,
    limit: 1,
};
const result: ResultOf<typeof Method.RedteamList> = await client.call(Method.RedteamList, params);
```

Parameters: [RedTeamListRequest](protocol.md#redteamlistrequest).

| Field           | Required | Type          | Description |
| --------------- | -------- | ------------- | ----------- |
| `afterEffortId` | Yes      | `null,string` |             |
| `limit`         | Yes      | `number`      |             |

Result: [RedTeamListPage](protocol.md#redteamlistpage).

## redteam.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RedteamStart> = {
    effortId: 'YOUR_EFFORTID',
    rules: 'YOUR_RULES',
    source: {
        fileIds: [],
        kind: 'files',
    },
    title: 'YOUR_TITLE',
};
const result: ResultOf<typeof Method.RedteamStart> = await client.call(Method.RedteamStart, params);
```

Parameters: [RedTeamStartRequest](protocol.md#redteamstartrequest).

| Field         | Required | Type                                       | Description |
| ------------- | -------- | ------------------------------------------ | ----------- |
| `effortId`    | Yes      | `string`                                   |             |
| `parallelism` | No       | `number`                                   |             |
| `rules`       | Yes      | `string`                                   |             |
| `source`      | Yes      | [RedTeamSource](protocol.md#redteamsource) |             |
| `title`       | Yes      | `string`                                   |             |

Result: [RedTeamEffort](protocol.md#redteameffort).

## redteam.stop

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RedteamStop> = {
    effortId: 'YOUR_EFFORTID',
};
const result: ResultOf<typeof Method.RedteamStop> = await client.call(Method.RedteamStop, params);
```

Parameters: [RedTeamEffortRequest](protocol.md#redteameffortrequest).

| Field      | Required | Type     | Description |
| ---------- | -------- | -------- | ----------- |
| `effortId` | Yes      | `string` |             |

Result: [RedTeamEffort](protocol.md#redteameffort).

## redteam.update

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RedteamUpdate> = {
    effortId: 'YOUR_EFFORTID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
};
const result: ResultOf<typeof Method.RedteamUpdate> = await client.call(
    Method.RedteamUpdate,
    params,
);
```

Parameters: [RedTeamUpdateRequest](protocol.md#redteamupdaterequest).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `effortId`         | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `parallelism`      | No       | `number` |             |
| `rules`            | No       | `string` |             |

Result: [RedTeamEffort](protocol.md#redteameffort).

## reverse.browser

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowser> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseBrowser> = await client.call(
    Method.ReverseBrowser,
    params,
);
```

Parameters: [ReverseBrowserQuery](protocol.md#reversebrowserquery).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `cursor`     | No       | `string` |             |
| `evidenceId` | Yes      | `string` |             |
| `id`         | Yes      | `string` |             |
| `runId`      | Yes      | `string` |             |

Result: [ReverseBrowserPage](protocol.md#reversebrowserpage).

## reverse.browser.modules

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserModules> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
    view: 'candidates',
};
const result: ResultOf<typeof Method.ReverseBrowserModules> = await client.call(
    Method.ReverseBrowserModules,
    params,
);
```

Parameters: [BrowserModuleQuery](protocol.md#browsermodulequery).

| Field        | Required | Type                                                 | Description |
| ------------ | -------- | ---------------------------------------------------- | ----------- |
| `cursor`     | No       | `string`                                             |             |
| `evidenceId` | Yes      | `string`                                             |             |
| `field`      | No       | [BrowserModuleField](protocol.md#browsermodulefield) |             |
| `id`         | Yes      | `string`                                             |             |
| `runId`      | Yes      | `string`                                             |             |
| `selector`   | No       | `string`                                             |             |
| `view`       | Yes      | [BrowserModuleView](protocol.md#browsermoduleview)   |             |

Result: [BrowserModulePage](protocol.md#browsermodulepage).

## reverse.browser.screenshot

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserScreenshot> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
    view: 'image',
};
const result: ResultOf<typeof Method.ReverseBrowserScreenshot> = await client.call(
    Method.ReverseBrowserScreenshot,
    params,
);
```

Parameters: [BrowserScreenshotQuery](protocol.md#browserscreenshotquery).

| Field        | Required | Type                                                       | Description |
| ------------ | -------- | ---------------------------------------------------------- | ----------- |
| `cursor`     | No       | `string`                                                   |             |
| `evidenceId` | Yes      | `string`                                                   |             |
| `id`         | Yes      | `string`                                                   |             |
| `runId`      | Yes      | `string`                                                   |             |
| `view`       | Yes      | [BrowserScreenshotView](protocol.md#browserscreenshotview) |             |

Result: [BrowserScreenshotPage](protocol.md#browserscreenshotpage).

## reverse.browser.sources

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserSources> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
    view: 'resources',
};
const result: ResultOf<typeof Method.ReverseBrowserSources> = await client.call(
    Method.ReverseBrowserSources,
    params,
);
```

Parameters: [BrowserSourcesQuery](protocol.md#browsersourcesquery).

| Field        | Required | Type                                                 | Description |
| ------------ | -------- | ---------------------------------------------------- | ----------- |
| `cursor`     | No       | `string`                                             |             |
| `evidenceId` | Yes      | `string`                                             |             |
| `id`         | Yes      | `string`                                             |             |
| `runId`      | Yes      | `string`                                             |             |
| `selector`   | No       | `string`                                             |             |
| `view`       | Yes      | [BrowserSourcesView](protocol.md#browsersourcesview) |             |

Result: [BrowserSourcesPage](protocol.md#browsersourcespage).

## reverse.browser.storage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserStorage> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseBrowserStorage> = await client.call(
    Method.ReverseBrowserStorage,
    params,
);
```

Parameters: [BrowserStorageQuery](protocol.md#browserstoragequery).

| Field        | Required | Type                                                   | Description |
| ------------ | -------- | ------------------------------------------------------ | ----------- |
| `cursor`     | No       | `string`                                               |             |
| `evidenceId` | Yes      | `string`                                               |             |
| `group`      | No       | [BrowserStorageGroup](protocol.md#browserstoragegroup) |             |
| `id`         | Yes      | `string`                                               |             |
| `runId`      | Yes      | `string`                                               |             |

Result: [BrowserStoragePage](protocol.md#browserstoragepage).

## reverse.browser.storage.comparison

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserStorageComparison> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseBrowserStorageComparison> = await client.call(
    Method.ReverseBrowserStorageComparison,
    params,
);
```

Parameters: [BrowserStorageComparisonQuery](protocol.md#browserstoragecomparisonquery).

| Field        | Required | Type                                                   | Description |
| ------------ | -------- | ------------------------------------------------------ | ----------- |
| `cursor`     | No       | `string`                                               |             |
| `evidenceId` | Yes      | `string`                                               |             |
| `group`      | No       | [BrowserStorageGroup](protocol.md#browserstoragegroup) |             |
| `id`         | Yes      | `string`                                               |             |
| `runId`      | Yes      | `string`                                               |             |

Result: [BrowserStorageComparisonPage](protocol.md#browserstoragecomparisonpage).

## reverse.browser.structure

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserStructure> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
    view: 'accessibility',
};
const result: ResultOf<typeof Method.ReverseBrowserStructure> = await client.call(
    Method.ReverseBrowserStructure,
    params,
);
```

Parameters: [BrowserStructureQuery](protocol.md#browserstructurequery).

| Field        | Required | Type                                                     | Description |
| ------------ | -------- | -------------------------------------------------------- | ----------- |
| `cursor`     | No       | `string`                                                 |             |
| `evidenceId` | Yes      | `string`                                                 |             |
| `id`         | Yes      | `string`                                                 |             |
| `runId`      | Yes      | `string`                                                 |             |
| `selector`   | No       | `string`                                                 |             |
| `view`       | Yes      | [BrowserStructureView](protocol.md#browserstructureview) |             |

Result: [BrowserStructurePage](protocol.md#browserstructurepage).

## reverse.browser.webmcp

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseBrowserWebmcp> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseBrowserWebmcp> = await client.call(
    Method.ReverseBrowserWebmcp,
    params,
);
```

Parameters: [BrowserWebMcpQuery](protocol.md#browserwebmcpquery).

| Field        | Required | Type                                               | Description |
| ------------ | -------- | -------------------------------------------------- | ----------- |
| `cursor`     | No       | `string`                                           |             |
| `evidenceId` | Yes      | `string`                                           |             |
| `id`         | Yes      | `string`                                           |             |
| `runId`      | Yes      | `string`                                           |             |
| `selector`   | No       | `string`                                           |             |
| `view`       | No       | [BrowserWebMcpView](protocol.md#browserwebmcpview) |             |

Result: [BrowserWebMcpPage](protocol.md#browserwebmcppage).

## reverse.catalog

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseCatalog> = {
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseCatalog> = await client.call(
    Method.ReverseCatalog,
    params,
);
```

Parameters: [ReverseCatalogQuery](protocol.md#reversecatalogquery).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `cursor` | No       | `string` |             |
| `id`     | Yes      | `string` |             |
| `runId`  | Yes      | `string` |             |

Result: [ReverseCatalogPage](protocol.md#reversecatalogpage).

## reverse.evidence

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseEvidence> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseEvidence> = await client.call(
    Method.ReverseEvidence,
    params,
);
```

Parameters: [ReverseEvidenceQuery](protocol.md#reverseevidencequery).

| Field            | Required | Type                                                                       | Description                                                      |
| ---------------- | -------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `cursor`         | No       | `string`                                                                   |                                                                  |
| `evidenceId`     | Yes      | `string`                                                                   |                                                                  |
| `id`             | Yes      | `string`                                                                   |                                                                  |
| `representation` | No       | [ReverseEvidenceRepresentation](protocol.md#reverseevidencerepresentation) | Code is extracted at capture time; original remains the default. |
| `runId`          | Yes      | `string`                                                                   |                                                                  |

Result: [ReverseEvidencePage](protocol.md#reverseevidencepage).

## reverse.functions

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseFunctions> = {
    engine: 'ghidra',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseFunctions> = await client.call(
    Method.ReverseFunctions,
    params,
);
```

Parameters: [ReverseFunctionsQuery](protocol.md#reversefunctionsquery).

| Field    | Required | Type                                       | Description                                                                  |
| -------- | -------- | ------------------------------------------ | ---------------------------------------------------------------------------- |
| `cursor` | No       | `string`                                   |                                                                              |
| `engine` | Yes      | [ReverseEngine](protocol.md#reverseengine) |                                                                              |
| `filter` | No       | `string`                                   | Literal case-insensitive name or address prefix, never a regular expression. |
| `id`     | Yes      | `string`                                   |                                                                              |
| `runId`  | Yes      | `string`                                   |                                                                              |

Result: [ReverseFunctionsPage](protocol.md#reversefunctionspage).

## reverse.graph

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseGraph> = {
    evidenceId: 'YOUR_EVIDENCEID',
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseGraph> = await client.call(Method.ReverseGraph, params);
```

Parameters: [ReverseGraphQuery](protocol.md#reversegraphquery).

| Field        | Required | Type     | Description                                                                            |
| ------------ | -------- | -------- | -------------------------------------------------------------------------------------- |
| `blockId`    | No       | `string` | When present, cursor addresses instructions in this block rather than captured blocks. |
| `cursor`     | No       | `string` |                                                                                        |
| `evidenceId` | Yes      | `string` |                                                                                        |
| `id`         | Yes      | `string` |                                                                                        |
| `runId`      | Yes      | `string` |                                                                                        |

Result: [ReverseGraphPage](protocol.md#reversegraphpage).

## reverse.inspect

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseInspect> = {
    engine: 'ghidra',
    id: 'YOUR_ID',
    operation: 'decompile',
    runId: 'YOUR_RUNID',
    selector: 'YOUR_SELECTOR',
};
const result: ResultOf<typeof Method.ReverseInspect> = await client.call(
    Method.ReverseInspect,
    params,
);
```

Parameters: [ReverseInspectQuery](protocol.md#reverseinspectquery).

| Field       | Required | Type                                               | Description                                                                  |
| ----------- | -------- | -------------------------------------------------- | ---------------------------------------------------------------------------- |
| `cursor`    | No       | `string`                                           |                                                                              |
| `engine`    | Yes      | [ReverseEngine](protocol.md#reverseengine)         |                                                                              |
| `filter`    | No       | `string`                                           | Literal case-insensitive name or address prefix, never a regular expression. |
| `id`        | Yes      | `string`                                           |                                                                              |
| `offset`    | No       | `number`                                           |                                                                              |
| `operation` | Yes      | [ReverseInspection](protocol.md#reverseinspection) |                                                                              |
| `runId`     | Yes      | `string`                                           |                                                                              |
| `selector`  | Yes      | `string`                                           |                                                                              |

Result: [ReverseInspectResult](protocol.md#reverseinspectresult).

## reverse.network

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseNetwork> = {
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.ReverseNetwork> = await client.call(
    Method.ReverseNetwork,
    params,
);
```

Parameters: [ReverseNetworkDirectoryQuery](protocol.md#reversenetworkdirectoryquery).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `cursor` | No       | `string` |             |
| `filter` | No       | `string` |             |
| `id`     | Yes      | `string` |             |
| `method` | No       | `string` |             |
| `runId`  | Yes      | `string` |             |
| `status` | No       | `number` |             |

Result: [ReverseNetworkDirectoryPage](protocol.md#reversenetworkdirectorypage).

## reverse.network.detail

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.ReverseNetworkDetail> = {
    id: 'YOUR_ID',
    runId: 'YOUR_RUNID',
    selector: 'YOUR_SELECTOR',
    view: 'query',
};
const result: ResultOf<typeof Method.ReverseNetworkDetail> = await client.call(
    Method.ReverseNetworkDetail,
    params,
);
```

Parameters: [ReverseNetworkDetailQuery](protocol.md#reversenetworkdetailquery).

| Field      | Required | Type                                               | Description |
| ---------- | -------- | -------------------------------------------------- | ----------- |
| `cursor`   | No       | `string`                                           |             |
| `id`       | Yes      | `string`                                           |             |
| `runId`    | Yes      | `string`                                           |             |
| `selector` | Yes      | `string`                                           |             |
| `view`     | Yes      | [NetworkDetailView](protocol.md#networkdetailview) |             |

Result: [ReverseNetworkDetailPage](protocol.md#reversenetworkdetailpage).

## roblox.credentials.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxCredentialsRemove> = {};
const result: ResultOf<typeof Method.RobloxCredentialsRemove> = await client.call(
    Method.RobloxCredentialsRemove,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [RobloxCredentialStatus](protocol.md#robloxcredentialstatus).

## roblox.credentials.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxCredentialsSet> = {
    apiKey: 'YOUR_APIKEY',
};
const result: ResultOf<typeof Method.RobloxCredentialsSet> = await client.call(
    Method.RobloxCredentialsSet,
    params,
);
```

Parameters: [RobloxCredentialSetParams](protocol.md#robloxcredentialsetparams).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `apiKey` | Yes      | `string` |             |

Result: [RobloxCredentialStatus](protocol.md#robloxcredentialstatus).

## roblox.credentials.status

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxCredentialsStatus> = {};
const result: ResultOf<typeof Method.RobloxCredentialsStatus> = await client.call(
    Method.RobloxCredentialsStatus,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [RobloxCredentialStatus](protocol.md#robloxcredentialstatus).

## roblox.preview.asset

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxPreviewAsset> = {
    assetId: 'YOUR_ASSETID',
};
const result: ResultOf<typeof Method.RobloxPreviewAsset> = await client.call(
    Method.RobloxPreviewAsset,
    params,
);
```

Parameters: [RobloxPreviewAssetParams](protocol.md#robloxpreviewassetparams).

| Field     | Required | Type     | Description                               |
| --------- | -------- | -------- | ----------------------------------------- |
| `assetId` | Yes      | `string` | Positive int64 in canonical decimal form. |

Result: [RobloxPreviewAssetResult](protocol.md#robloxpreviewassetresult).

## roblox.preview.fault

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxPreviewFault> = {
    browser: 'YOUR_BROWSER',
    file: 'YOUR_FILE',
    from: 'YOUR_FROM',
    kind: 'ended',
    stack: 'YOUR_STACK',
    state: 'YOUR_STATE',
    text: 'YOUR_TEXT',
};
const result: ResultOf<typeof Method.RobloxPreviewFault> = await client.call(
    Method.RobloxPreviewFault,
    params,
);
```

Parameters: [RobloxPreviewFaultParams](protocol.md#robloxpreviewfaultparams).

| Field            | Required | Type                                                         | Description                                                                                |
| ---------------- | -------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `browser`        | Yes      | `string`                                                     | Name and version as the browser tells them.                                                |
| `file`           | Yes      | `string`                                                     | The file's name with line and column. Empty where the browser does not tell it.            |
| `from`           | Yes      | `string`                                                     | The part of the player that heard it, such as its page or the scripts' worker.             |
| `graphics`       | No       | `string`                                                     | `webgpu` or `webgl2`, once the player told it.                                             |
| `kind`           | Yes      | [RobloxPreviewFaultKind](protocol.md#robloxpreviewfaultkind) |                                                                                            |
| `layout`         | No       | `string`                                                     | Whether the player drew in a `worker` or in its `page`, once it told it.                   |
| `placeMebibytes` | No       | `integer`                                                    | Size of the opened file in MiB, rounded up so that it does not tell one file from another. |
| `stack`          | Yes      | `string`                                                     |                                                                                            |
| `state`          | Yes      | `string`                                                     | What the player was doing, such as `Playing`.                                              |
| `text`           | Yes      | `string`                                                     |                                                                                            |

Result: [RobloxPreviewFaultResult](protocol.md#robloxpreviewfaultresult).

## roblox.preview.import

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxPreviewImport> = {
    assetId: 'YOUR_ASSETID',
};
const result: ResultOf<typeof Method.RobloxPreviewImport> = await client.call(
    Method.RobloxPreviewImport,
    params,
);
```

Parameters: [RobloxPreviewAssetParams](protocol.md#robloxpreviewassetparams).

| Field     | Required | Type     | Description                               |
| --------- | -------- | -------- | ----------------------------------------- |
| `assetId` | Yes      | `string` | Positive int64 in canonical decimal form. |

Result: [RobloxPreviewImportResult](protocol.md#robloxpreviewimportresult).

## roblox.telemetry.funnel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxTelemetryFunnel> = {
    completionWindowMs: 'YOUR_COMPLETIONWINDOWMS',
    fromMs: 'YOUR_FROMMS',
    projectId: 'YOUR_PROJECTID',
    steps: [],
    toMs: 'YOUR_TOMS',
};
const result: ResultOf<typeof Method.RobloxTelemetryFunnel> = await client.call(
    Method.RobloxTelemetryFunnel,
    params,
);
```

Parameters: [TelemetryFunnelParams](protocol.md#telemetryfunnelparams).

| Field                     | Required | Type              | Description |
| ------------------------- | -------- | ----------------- | ----------- |
| `appliedConfigKey`        | No       | `string`          |             |
| `completionWindowMs`      | Yes      | `string`          |             |
| `configLookbackMs`        | No       | `string`          |             |
| `fromMs`                  | Yes      | `string`          |             |
| `performanceFpsThreshold` | No       | `number`          |             |
| `performanceLookbackMs`   | No       | `string`          |             |
| `projectId`               | Yes      | `string`          |             |
| `steps`                   | Yes      | Array of `string` |             |
| `toMs`                    | Yes      | `string`          |             |

Result: [FunnelReport](protocol.md#funnelreport).

## roblox.telemetry.performance

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxTelemetryPerformance> = {
    fromMs: 'YOUR_FROMMS',
    projectId: 'YOUR_PROJECTID',
    toMs: 'YOUR_TOMS',
};
const result: ResultOf<typeof Method.RobloxTelemetryPerformance> = await client.call(
    Method.RobloxTelemetryPerformance,
    params,
);
```

Parameters: [TelemetryPerformanceParams](protocol.md#telemetryperformanceparams).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `fromMs`    | Yes      | `string` |             |
| `projectId` | Yes      | `string` |             |
| `toMs`      | Yes      | `string` |             |

Result: [PerformanceReport](protocol.md#performancereport).

## roblox.telemetry.projects

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.RobloxTelemetryProjects> = {};
const result: ResultOf<typeof Method.RobloxTelemetryProjects> = await client.call(
    Method.RobloxTelemetryProjects,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [TelemetryProject](protocol.md#telemetryproject).

## sessions.board

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsBoard> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsBoard> = await client.call(
    Method.SessionsBoard,
    params,
);
```

Parameters: [SessionBoardParams](protocol.md#sessionboardparams).

| Field          | Required | Type     | Description                                                                 |
| -------------- | -------- | -------- | --------------------------------------------------------------------------- |
| `attachmentId` | Yes      | `string` |                                                                             |
| `entry`        | No       | `string` | Exact name of the board inside the ZIP; without it the ZIP's topmost board. |
| `id`           | Yes      | `string` |                                                                             |

Result: [SessionBoardResult](protocol.md#sessionboardresult).

## sessions.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsDelete> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsDelete> = await client.call(
    Method.SessionsDelete,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## sessions.download

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsDownload> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsDownload> = await client.call(
    Method.SessionsDownload,
    params,
);
```

Parameters: [SessionFileParams](protocol.md#sessionfileparams).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `attachmentId` | Yes      | `string` |             |
| `id`           | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## sessions.file.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsFileDelete> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsFileDelete> = await client.call(
    Method.SessionsFileDelete,
    params,
);
```

Parameters: [SessionFileParams](protocol.md#sessionfileparams).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `attachmentId` | Yes      | `string` |             |
| `id`           | Yes      | `string` |             |

Result: [AccountStorageResult](protocol.md#accountstorageresult).

## sessions.file.link

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsFileLink> = {
    attachmentId: 'YOUR_ATTACHMENTID',
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsFileLink> = await client.call(
    Method.SessionsFileLink,
    params,
);
```

Parameters: [SessionFileParams](protocol.md#sessionfileparams).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `attachmentId` | Yes      | `string` |             |
| `id`           | Yes      | `string` |             |

Result: [SessionFileLinkResult](protocol.md#sessionfilelinkresult).

## sessions.files

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsFiles> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsFiles> = await client.call(
    Method.SessionsFiles,
    params,
);
```

Parameters: [SessionFileListParams](protocol.md#sessionfilelistparams).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `cursor` | No       | `string` |             |
| `id`     | Yes      | `string` |             |
| `limit`  | No       | `number` |             |

Result: [SessionFilePage](protocol.md#sessionfilepage).

## sessions.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsGet> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsGet> = await client.call(Method.SessionsGet, params);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [Session](protocol.md#session) / `null`.

## sessions.input

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsInput> = {
    id: 'YOUR_ID',
    message: {
        key: 'YOUR_KEY',
        kind: 'entry',
    },
};
const result: ResultOf<typeof Method.SessionsInput> = await client.call(
    Method.SessionsInput,
    params,
);
```

Parameters: [ConversationPinParams](protocol.md#conversationpinparams).

| Field     | Required | Type                                                         | Description |
| --------- | -------- | ------------------------------------------------------------ | ----------- |
| `id`      | Yes      | `string`                                                     |             |
| `message` | Yes      | [ConversationMessageRef](protocol.md#conversationmessageref) |             |

Result: [ConversationInput](protocol.md#conversationinput).

## sessions.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsList> = {};
const result: ResultOf<typeof Method.SessionsList> = await client.call(Method.SessionsList, params);
```

Parameters: [SessionListParams](protocol.md#sessionlistparams).

| Field     | Required | Type     | Description |
| --------- | -------- | -------- | ----------- |
| `agentId` | No       | `string` |             |
| `limit`   | No       | `number` |             |
| `userId`  | No       | `string` |             |

Result: Array of [Session](protocol.md#session).

## sessions.maestro.steer

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsMaestroSteer> = {
    command: {
        id: 'YOUR_ID',
        kind: 'cancel',
        nodeId: 'YOUR_NODEID',
        runId: 'YOUR_RUNID',
    },
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsMaestroSteer> = await client.call(
    Method.SessionsMaestroSteer,
    params,
);
```

Parameters: [AgileMaestroSteerParams](protocol.md#agilemaestrosteerparams).

| Field       | Required | Type                                                   | Description |
| ----------- | -------- | ------------------------------------------------------ | ----------- |
| `command`   | Yes      | [AgileMaestroCommand](protocol.md#agilemaestrocommand) |             |
| `sessionId` | Yes      | `string`                                               |             |

Result: [AgileView](protocol.md#agileview).

## sessions.messages

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsMessages> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsMessages> = await client.call(
    Method.SessionsMessages,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: Array of [ModelMessage](protocol.md#modelmessage).

## sessions.pin

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsPin> = {
    id: 'YOUR_ID',
    message: {
        key: 'YOUR_KEY',
        kind: 'entry',
    },
};
const result: ResultOf<typeof Method.SessionsPin> = await client.call(Method.SessionsPin, params);
```

Parameters: [ConversationPinParams](protocol.md#conversationpinparams).

| Field     | Required | Type                                                         | Description |
| --------- | -------- | ------------------------------------------------------------ | ----------- |
| `id`      | Yes      | `string`                                                     |             |
| `message` | Yes      | [ConversationMessageRef](protocol.md#conversationmessageref) |             |

Result: [ConversationPin](protocol.md#conversationpin).

## sessions.pins

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsPins> = {};
const result: ResultOf<typeof Method.SessionsPins> = await client.call(Method.SessionsPins, params);
```

Parameters: [ConversationPinsParams](protocol.md#conversationpinsparams).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `before` | No       | `string` |             |
| `limit`  | No       | `number` |             |

Result: [ConversationPinsPage](protocol.md#conversationpinspage).

## sessions.planning

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsPlanning> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsPlanning> = await client.call(
    Method.SessionsPlanning,
    params,
);
```

Parameters: [SessionRef](protocol.md#sessionref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [AgileView](protocol.md#agileview).

## sessions.rename

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsRename> = {
    expectedTitle: null,
    id: 'YOUR_ID',
    title: 'YOUR_TITLE',
};
const result: ResultOf<typeof Method.SessionsRename> = await client.call(
    Method.SessionsRename,
    params,
);
```

Parameters: [ConversationRenameParams](protocol.md#conversationrenameparams).

| Field           | Required | Type          | Description |
| --------------- | -------- | ------------- | ----------- |
| `expectedTitle` | Yes      | `null,string` |             |
| `id`            | Yes      | `string`      |             |
| `title`         | Yes      | `string`      |             |

Result: [Session](protocol.md#session).

## sessions.retry

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsRetry> = {
    id: 'YOUR_ID',
    message: {
        key: 'YOUR_KEY',
        kind: 'entry',
    },
    mode: 'edit',
    requestId: 'YOUR_REQUESTID',
};
const result: ResultOf<typeof Method.SessionsRetry> = await client.call(
    Method.SessionsRetry,
    params,
);
```

Parameters: [ConversationRetryParams](protocol.md#conversationretryparams).

| Field               | Required | Type                                                         | Description                                                                     |
| ------------------- | -------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| `id`                | Yes      | `string`                                                     |                                                                                 |
| `maestro`           | No       | [MaestroTurnOptions](protocol.md#maestroturnoptions)         | Per-turn options when the selected model is Maestro.                            |
| `message`           | Yes      | [ConversationMessageRef](protocol.md#conversationmessageref) |                                                                                 |
| `mode`              | Yes      | `"edit"` / `"regenerate"`                                    |                                                                                 |
| `model`             | No       | [ChatModelSelection](protocol.md#chatmodelselection)         | The current reply model. Requires the gateway's conversationRetryModel feature. |
| `modelReview`       | No       | `boolean`                                                    |                                                                                 |
| `reasoningEffort`   | No       | [ReasoningEffort](protocol.md#reasoningeffort)               |                                                                                 |
| `requestId`         | Yes      | `string`                                                     |                                                                                 |
| `targetTimeSeconds` | No       | `number`                                                     |                                                                                 |
| `text`              | No       | `string`                                                     |                                                                                 |

Result: [ConversationRetryResult](protocol.md#conversationretryresult).

## sessions.share.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsShareGet> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsShareGet> = await client.call(
    Method.SessionsShareGet,
    params,
);
```

Parameters: [ConversationShareTarget](protocol.md#conversationsharetarget).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [ConversationShareStatus](protocol.md#conversationsharestatus).

## sessions.share.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsShareList> = {};
const result: ResultOf<typeof Method.SessionsShareList> = await client.call(
    Method.SessionsShareList,
    params,
);
```

Parameters: [ShareListParams](protocol.md#sharelistparams).

| Field   | Required | Type     | Description                                           |
| ------- | -------- | -------- | ----------------------------------------------------- |
| `after` | No       | `string` | `next` of the page before. Absent for the first page. |

Result: [ConversationShareListResult](protocol.md#conversationsharelistresult).

## sessions.share.preview

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsSharePreview> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsSharePreview> = await client.call(
    Method.SessionsSharePreview,
    params,
);
```

Parameters: [ConversationShareTarget](protocol.md#conversationsharetarget).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [ConversationSharePreview](protocol.md#conversationsharepreview).

## sessions.share.publication

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsSharePublication> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsSharePublication> = await client.call(
    Method.SessionsSharePublication,
    params,
);
```

Parameters: [ConversationShareTarget](protocol.md#conversationsharetarget).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [ConversationSharePublication](protocol.md#conversationsharepublication).

## sessions.share.rotate

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsShareRotate> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsShareRotate> = await client.call(
    Method.SessionsShareRotate,
    params,
);
```

Parameters: [ConversationShareTarget](protocol.md#conversationsharetarget).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [ConversationShareStatus](protocol.md#conversationsharestatus).

## sessions.share.set

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsShareSet> = {
    sessionId: 'YOUR_SESSIONID',
    visibility: 'link',
};
const result: ResultOf<typeof Method.SessionsShareSet> = await client.call(
    Method.SessionsShareSet,
    params,
);
```

Parameters: [ConversationShareSetParams](protocol.md#conversationsharesetparams).

| Field        | Required | Type                                                           | Description |
| ------------ | -------- | -------------------------------------------------------------- | ----------- |
| `sessionId`  | Yes      | `string`                                                       |             |
| `visibility` | Yes      | [ArtifactShareVisibility](protocol.md#artifactsharevisibility) |             |

Result: [ConversationShareStatus](protocol.md#conversationsharestatus).

## sessions.share.update

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsShareUpdate> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsShareUpdate> = await client.call(
    Method.SessionsShareUpdate,
    params,
);
```

Parameters: [ConversationShareTarget](protocol.md#conversationsharetarget).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [ConversationShareStatus](protocol.md#conversationsharestatus).

## sessions.site

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsSite> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsSite> = await client.call(Method.SessionsSite, params);
```

Parameters: [SessionRef](protocol.md#sessionref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [SessionSiteResult](protocol.md#sessionsiteresult).

## sessions.sprint

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsSprint> = {
    command: {
        action: 'complete',
        expectedVersion: 1,
        id: 'YOUR_ID',
    },
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsSprint> = await client.call(
    Method.SessionsSprint,
    params,
);
```

Parameters: [AgileSessionCommand](protocol.md#agilesessioncommand).

| Field       | Required | Type                                                 | Description |
| ----------- | -------- | ---------------------------------------------------- | ----------- |
| `command`   | Yes      | [AgileSprintCommand](protocol.md#agilesprintcommand) |             |
| `sessionId` | Yes      | `string`                                             |             |

Result: [AgileView](protocol.md#agileview).

## sessions.subscribe

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsSubscribe> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsSubscribe> = await client.call(
    Method.SessionsSubscribe,
    params,
);
```

Parameters: [SessionRef](protocol.md#sessionref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## sessions.transcript

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsTranscript> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsTranscript> = await client.call(
    Method.SessionsTranscript,
    params,
);
```

Parameters: [SessionHistoryParams](protocol.md#sessionhistoryparams).

| Field             | Required | Type      | Description                                                                              |
| ----------------- | -------- | --------- | ---------------------------------------------------------------------------------------- |
| `batchPages`      | No       | `number`  | Returns up to eight bounded journal or compact pages in one authenticated request.       |
| `beforeCursor`    | No       | `string`  | Exclusive original journal boundary for loading an older turn window.                    |
| `binaryId`        | No       | `string`  | Unique receiver identity for an acknowledged raw binary history batch.                   |
| `compact`         | No       | `boolean` | Canonical display view; the original append-only journal remains available.              |
| `cursor`          | No       | `string`  |                                                                                          |
| `endCursor`       | No       | `string`  |                                                                                          |
| `excludeWorkers`  | No       | `boolean` | Omits full delegated events when opening the parent conversation.                        |
| `id`              | Yes      | `string`  |                                                                                          |
| `pageBytes`       | No       | `number`  | Optional bounded read window, up to 1 MiB.                                               |
| `recentTurns`     | No       | `number`  | Selects the newest complete input-delimited turns instead of replaying the full archive. |
| `sourceEndCursor` | No       | `string`  | Pins a canonical view to an original journal boundary across all of its pages.           |
| `streamId`        | No       | `string`  |                                                                                          |
| `workerId`        | No       | `string`  | Reads one worker's events from its owned parent, scoped to a response stream.            |

Result: [SessionHistoryPage](protocol.md#sessionhistorypage).

## sessions.turnReceipt

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsTurnReceipt> = {
    id: 'YOUR_ID',
    inputId: 'YOUR_INPUTID',
    streamId: 'YOUR_STREAMID',
};
const result: ResultOf<typeof Method.SessionsTurnReceipt> = await client.call(
    Method.SessionsTurnReceipt,
    params,
);
```

Parameters: [SessionTurnReceiptParams](protocol.md#sessionturnreceiptparams).

| Field      | Required | Type     | Description |
| ---------- | -------- | -------- | ----------- |
| `id`       | Yes      | `string` |             |
| `inputId`  | Yes      | `string` |             |
| `streamId` | Yes      | `string` |             |

Result: [SessionHistoryRange](protocol.md#sessionhistoryrange) / `null`.

## sessions.unpin

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsUnpin> = {
    pinId: 'YOUR_PINID',
};
const result: ResultOf<typeof Method.SessionsUnpin> = await client.call(
    Method.SessionsUnpin,
    params,
);
```

Parameters: [ConversationUnpinParams](protocol.md#conversationunpinparams).

| Field   | Required | Type     | Description |
| ------- | -------- | -------- | ----------- |
| `pinId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## sessions.unsubscribe

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsUnsubscribe> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.SessionsUnsubscribe> = await client.call(
    Method.SessionsUnsubscribe,
    params,
);
```

Parameters: [SessionRef](protocol.md#sessionref).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## sessions.versions

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsVersions> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SessionsVersions> = await client.call(
    Method.SessionsVersions,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: Array of [Session](protocol.md#session).

## sessions.watcherParticipants

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SessionsWatcherParticipants> = {
    id: 'YOUR_ID',
    ticks: [],
};
const result: ResultOf<typeof Method.SessionsWatcherParticipants> = await client.call(
    Method.SessionsWatcherParticipants,
    params,
);
```

Parameters: [SessionWatcherParticipantsParams](protocol.md#sessionwatcherparticipantsparams).

| Field             | Required | Type                                                          | Description                                                                          |
| ----------------- | -------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `cursor`          | No       | `string`                                                      | Continuation and both immutable boundaries returned by the previous membership scan. |
| `endCursor`       | No       | `string`                                                      |                                                                                      |
| `id`              | Yes      | `string`                                                      |                                                                                      |
| `sourceEndCursor` | No       | `string`                                                      |                                                                                      |
| `ticks`           | Yes      | Array of [SessionWatcherTick](protocol.md#sessionwatchertick) |                                                                                      |

Result: [SessionWatcherParticipantsPage](protocol.md#sessionwatcherparticipantspage).

## shares.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SharesCreate> = {
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.SharesCreate> = await client.call(Method.SharesCreate, params);
```

Parameters: [ShareCreateParams](protocol.md#sharecreateparams).

| Field         | Required | Type     | Description |
| ------------- | -------- | -------- | ----------- |
| `description` | No       | `string` |             |
| `id`          | No       | `string` |             |
| `name`        | Yes      | `string` |             |
| `path`        | No       | `string` |             |

Result: [ShareSummary](protocol.md#sharesummary).

## shares.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SharesList> = {};
const result: ResultOf<typeof Method.SharesList> = await client.call(Method.SharesList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [ShareSummary](protocol.md#sharesummary).

## shares.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SharesRemove> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.SharesRemove> = await client.call(Method.SharesRemove, params);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## shares.setMember

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.SharesSetMember> = {
    id: 'YOUR_ID',
    mode: null,
    shareId: 'YOUR_SHAREID',
    subject: 'YOUR_SUBJECT',
};
const result: ResultOf<typeof Method.SharesSetMember> = await client.call(
    Method.SharesSetMember,
    params,
);
```

Parameters: [ShareMemberParams](protocol.md#sharememberparams).

| Field     | Required | Type          | Description |
| --------- | -------- | ------------- | ----------- |
| `id`      | Yes      | `string`      |             |
| `mode`    | Yes      | `null,string` |             |
| `shareId` | Yes      | `string`      |             |
| `subject` | Yes      | `string`      |             |

Result: [ShareSummary](protocol.md#sharesummary).

## tasks.cancel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TasksCancel> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.TasksCancel> = await client.call(Method.TasksCancel, params);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## tasks.get

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TasksGet> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.TasksGet> = await client.call(Method.TasksGet, params);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [TaskRecord](protocol.md#taskrecord) / `null`.

## tasks.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TasksList> = {};
const result: ResultOf<typeof Method.TasksList> = await client.call(Method.TasksList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [TaskRecord](protocol.md#taskrecord).

## teams.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TeamsCreate> = {
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.TeamsCreate> = await client.call(Method.TeamsCreate, params);
```

Parameters: [TeamCreateParams](protocol.md#teamcreateparams).

| Field         | Required | Type     | Description |
| ------------- | -------- | -------- | ----------- |
| `description` | No       | `string` |             |
| `id`          | No       | `string` |             |
| `name`        | Yes      | `string` |             |

Result: [TeamSummary](protocol.md#teamsummary).

## teams.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TeamsList> = {};
const result: ResultOf<typeof Method.TeamsList> = await client.call(Method.TeamsList, params);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [TeamSummary](protocol.md#teamsummary).

## teams.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TeamsRemove> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.TeamsRemove> = await client.call(Method.TeamsRemove, params);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## teams.setMember

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.TeamsSetMember> = {
    member: false,
    principalId: 'YOUR_PRINCIPALID',
    teamId: 'YOUR_TEAMID',
};
const result: ResultOf<typeof Method.TeamsSetMember> = await client.call(
    Method.TeamsSetMember,
    params,
);
```

Parameters: [TeamMemberParams](protocol.md#teammemberparams).

| Field         | Required | Type      | Description |
| ------------- | -------- | --------- | ----------- |
| `member`      | Yes      | `boolean` |             |
| `principalId` | Yes      | `string`  |             |
| `teamId`      | Yes      | `string`  |             |

Result: [TeamSummary](protocol.md#teamsummary).

## voice.audio

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceAudio> = {
    callId: 'YOUR_CALLID',
    pcm: 'YOUR_PCM',
};
const result: ResultOf<typeof Method.VoiceAudio> = await client.call(Method.VoiceAudio, params);
```

Parameters: [VoiceAudioParams](protocol.md#voiceaudioparams).

| Field    | Required | Type     | Description                                                                                      |
| -------- | -------- | -------- | ------------------------------------------------------------------------------------------------ |
| `aside`  | No       | `string` | Up to four seconds from the same microphone but without echo cancelling, in the same format: one |
| `callId` | Yes      | `string` |                                                                                                  |
| `gain`   | No       | `number` | How many decibels the client added to `pcm`, negative when it took some away. Whoever is far     |
| `music`  | No       | `string` | What the client's music player sent to the loudspeaker while `pcm` was captured, in the same     |
| `pcm`    | Yes      | `string` | Base64 PCM16, mono, at the rate the call reported.                                               |

Result: [OkResult](protocol.md#okresult).

## voice.calls.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCallsDelete> = {
    callId: 'YOUR_CALLID',
};
const result: ResultOf<typeof Method.VoiceCallsDelete> = await client.call(
    Method.VoiceCallsDelete,
    params,
);
```

Parameters: [VoiceCallDeleteParams](protocol.md#voicecalldeleteparams).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `callId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## voice.calls.export

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCallsExport> = {
    callId: 'YOUR_CALLID',
    format: 'markdown',
};
const result: ResultOf<typeof Method.VoiceCallsExport> = await client.call(
    Method.VoiceCallsExport,
    params,
);
```

Parameters: [VoiceCallExportParams](protocol.md#voicecallexportparams).

| Field      | Required | Type                                           | Description                                                       |
| ---------- | -------- | ---------------------------------------------- | ----------------------------------------------------------------- |
| `callId`   | Yes      | `string`                                       |                                                                   |
| `format`   | Yes      | [VoiceCallFormat](protocol.md#voicecallformat) |                                                                   |
| `timeZone` | No       | `string`                                       | An IANA time zone for the times in the document. UTC when absent. |

Result: [VoiceCallExportResult](protocol.md#voicecallexportresult).

## voice.calls.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCallsList> = {};
const result: ResultOf<typeof Method.VoiceCallsList> = await client.call(
    Method.VoiceCallsList,
    params,
);
```

Parameters: [VoiceCallListParams](protocol.md#voicecalllistparams).

| Field    | Required | Type      | Description                                                                                |
| -------- | -------- | --------- | ------------------------------------------------------------------------------------------ |
| `before` | No       | `integer` | Only calls that started before this moment: the `startedAt` of the last call already read. |
| `limit`  | No       | `integer` |                                                                                            |
| `query`  | No       | `string`  | Only calls with a line that holds every one of these words.                                |

Result: [VoiceCallListResult](protocol.md#voicecalllistresult).

## voice.calls.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCallsRead> = {
    callId: 'YOUR_CALLID',
};
const result: ResultOf<typeof Method.VoiceCallsRead> = await client.call(
    Method.VoiceCallsRead,
    params,
);
```

Parameters: [VoiceCallReadParams](protocol.md#voicecallreadparams).

| Field    | Required | Type      | Description                  |
| -------- | -------- | --------- | ---------------------------- |
| `after`  | No       | `integer` | Only lines after this `seq`. |
| `callId` | Yes      | `string`  |                              |
| `limit`  | No       | `integer` |                              |

Result: [VoiceCallReadResult](protocol.md#voicecallreadresult).

## voice.companion.confirm

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCompanionConfirm> = {
    approved: false,
    callId: 'YOUR_CALLID',
    confirmationId: 'YOUR_CONFIRMATIONID',
};
const result: ResultOf<typeof Method.VoiceCompanionConfirm> = await client.call(
    Method.VoiceCompanionConfirm,
    params,
);
```

Parameters: [VoiceCompanionConfirmParams](protocol.md#voicecompanionconfirmparams).

| Field            | Required | Type      | Description |
| ---------------- | -------- | --------- | ----------- |
| `approved`       | Yes      | `boolean` |             |
| `callId`         | Yes      | `string`  |             |
| `confirmationId` | Yes      | `string`  |             |

Result: [OkResult](protocol.md#okresult).

## voice.companion.interrupt

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCompanionInterrupt> = {
    callId: 'YOUR_CALLID',
};
const result: ResultOf<typeof Method.VoiceCompanionInterrupt> = await client.call(
    Method.VoiceCompanionInterrupt,
    params,
);
```

Parameters: [VoiceCompanionInterruptParams](protocol.md#voicecompanioninterruptparams).

| Field            | Required | Type     | Description                                                                             |
| ---------------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `callId`         | Yes      | `string` |                                                                                         |
| `interruptionId` | No       | `string` | The `id` of the interruption this position belongs to.                                  |
| `playedMs`       | No       | `number` | Companion audio actually played since the last `speaking` state event, in milliseconds. |

Result: [OkResult](protocol.md#okresult).

## voice.companion.queue

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCompanionQueue> = {
    callId: 'YOUR_CALLID',
    change: 'clear',
};
const result: ResultOf<typeof Method.VoiceCompanionQueue> = await client.call(
    Method.VoiceCompanionQueue,
    params,
);
```

Parameters: [VoiceCompanionQueueParams](protocol.md#voicecompanionqueueparams).

| Field     | Required | Type                                             | Description                                                               |
| --------- | -------- | ------------------------------------------------ | ------------------------------------------------------------------------- |
| `before`  | No       | `string`                                         | The recording that `move` puts it before. Without it, it goes to the end. |
| `callId`  | Yes      | `string`                                         |                                                                           |
| `change`  | Yes      | [VoiceQueueChange](protocol.md#voicequeuechange) |                                                                           |
| `item`    | No       | `string`                                         | Which recording `play`, `remove` and `move` mean.                         |
| `repeat`  | No       | [VoiceQueueRepeat](protocol.md#voicequeuerepeat) | For `repeat`.                                                             |
| `shuffle` | No       | `boolean`                                        | For `shuffle`.                                                            |

Result: [OkResult](protocol.md#okresult).

## voice.companion.result

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCompanionResult> = {
    actionId: 'YOUR_ACTIONID',
    callId: 'YOUR_CALLID',
    ok: false,
};
const result: ResultOf<typeof Method.VoiceCompanionResult> = await client.call(
    Method.VoiceCompanionResult,
    params,
);
```

Parameters: [VoiceCompanionResultParams](protocol.md#voicecompanionresultparams).

| Field         | Required | Type                                                      | Description                                                                      |
| ------------- | -------- | --------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `actionId`    | Yes      | `string`                                                  | The `id` of the action event.                                                    |
| `callId`      | Yes      | `string`                                                  |                                                                                  |
| `detail`      | No       | `string`                                                  | What the client opened, or why it could not.                                     |
| `messages`    | No       | Array of [VoiceChatMessage](protocol.md#voicechatmessage) | What a {@link VoiceMessagesAction} read.                                         |
| `observation` | No       | [VoiceObservation](protocol.md#voiceobservation)          | What the target shows after a {@link VoiceOperateAction}.                        |
| `ok`          | Yes      | `boolean`                                                 |                                                                                  |
| `older`       | No       | `string`                                                  | Continues with the messages before {@link messages}. Absent when there are none. |
| `over`        | No       | `boolean`                                                 | The run is over: the user took over, or its target left the screen.              |
| `reason`      | No       | [VoicePlayRefusal](protocol.md#voiceplayrefusal)          | Why a {@link VoicePlayAction} is not heard. Only with `ok` false.                |

Result: [OkResult](protocol.md#okresult).

## voice.companion.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCompanionStart> = {
    mode: 'call',
    view: {
        actions: [],
        form: 'desktop',
        page: 'YOUR_PAGE',
        pages: [],
        surface: 'desktop',
    },
};
const result: ResultOf<typeof Method.VoiceCompanionStart> = await client.call(
    Method.VoiceCompanionStart,
    params,
);
```

Parameters: [VoiceCompanionStartParams](protocol.md#voicecompanionstartparams).

| Field            | Required | Type                                                 | Description                                                                                       |
| ---------------- | -------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `conversationId` | No       | `string`                                             | The chat open on screen. Its running work is watched and it receives delegated prompts.           |
| `meetingId`      | No       | `string`                                             | Attaches to the companion that the caller invited into this meeting, instead of opening a call of |
| `mode`           | Yes      | [VoiceCompanionMode](protocol.md#voicecompanionmode) |                                                                                                   |
| `muted`          | No       | `boolean`                                            | The microphone starts muted, so no audio follows until the user unmutes.                          |
| `timeZone`       | No       | `string`                                             | The caller's IANA time zone, such as `America/Toronto`, for words like "yesterday".               |
| `view`           | Yes      | [VoiceCompanionView](protocol.md#voicecompanionview) |                                                                                                   |

Result: [VoiceStarted](protocol.md#voicestarted).

## voice.companion.view

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceCompanionView> = {
    callId: 'YOUR_CALLID',
    view: {
        actions: [],
        form: 'desktop',
        page: 'YOUR_PAGE',
        pages: [],
        surface: 'desktop',
    },
};
const result: ResultOf<typeof Method.VoiceCompanionView> = await client.call(
    Method.VoiceCompanionView,
    params,
);
```

Parameters: [VoiceCompanionViewParams](protocol.md#voicecompanionviewparams).

| Field            | Required | Type                                                 | Description                                                                                        |
| ---------------- | -------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `callId`         | Yes      | `string`                                             |                                                                                                    |
| `conversationId` | No       | `string`                                             | The chat now open. Omitted means that no chat is open.                                             |
| `mode`           | No       | [VoiceCompanionMode](protocol.md#voicecompanionmode) | The mode now shown. Omitted leaves it unchanged.                                                   |
| `muted`          | No       | `boolean`                                            | Whether the microphone is muted. Omitted leaves it unchanged.                                      |
| `silent`         | No       | `boolean`                                            | Whether the user is being told that the microphone delivers no sound. Omitted leaves it unchanged. |
| `view`           | Yes      | [VoiceCompanionView](protocol.md#voicecompanionview) |                                                                                                    |

Result: [OkResult](protocol.md#okresult).

## voice.sample.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceSampleDelete> = {};
const result: ResultOf<typeof Method.VoiceSampleDelete> = await client.call(
    Method.VoiceSampleDelete,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [VoiceSampleDeleted](protocol.md#voicesampledeleted).

## voice.sample.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceSampleRead> = {};
const result: ResultOf<typeof Method.VoiceSampleRead> = await client.call(
    Method.VoiceSampleRead,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [VoiceSampleState](protocol.md#voicesamplestate).

## voice.sample.save

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceSampleSave> = {
    agreed: true,
    pcm: 'YOUR_PCM',
};
const result: ResultOf<typeof Method.VoiceSampleSave> = await client.call(
    Method.VoiceSampleSave,
    params,
);
```

Parameters: [VoiceSampleSaveParams](protocol.md#voicesamplesaveparams).

| Field    | Required | Type     | Description                                                                              |
| -------- | -------- | -------- | ---------------------------------------------------------------------------------------- |
| `agreed` | Yes      | `true`   | The person was told what is saved and why, and said yes to it.                           |
| `pcm`    | Yes      | `string` | Base64 PCM16, mono, at 16 kHz: somebody reading aloud for about ten seconds, 15 at most. |

Result: [VoiceSampleSaved](protocol.md#voicesamplesaved).

## voice.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceStart> = {};
const result: ResultOf<typeof Method.VoiceStart> = await client.call(Method.VoiceStart, params);
```

Parameters: [VoiceStartParams](protocol.md#voicestartparams).

| Field            | Required | Type     | Description |
| ---------------- | -------- | -------- | ----------- |
| `conversationId` | No       | `string` |             |

Result: [VoiceStarted](protocol.md#voicestarted).

## voice.stop

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceStop> = {
    callId: 'YOUR_CALLID',
};
const result: ResultOf<typeof Method.VoiceStop> = await client.call(Method.VoiceStop, params);
```

Parameters: [VoiceStopParams](protocol.md#voicestopparams).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `callId` | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

## voice.transcribe

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.VoiceTranscribe> = {};
const result: ResultOf<typeof Method.VoiceTranscribe> = await client.call(
    Method.VoiceTranscribe,
    params,
);
```

Parameters: [VoiceTranscribeParams](protocol.md#voicetranscribeparams).

| Field      | Required | Type                                       | Description                                                                                     |
| ---------- | -------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `cleaning` | No       | [VoiceCleaning](protocol.md#voicecleaning) | How the person wants their sound cleaned. Without it nothing is, and the answer tells no offer. |

Result: [VoiceStarted](protocol.md#voicestarted).

## web.picture

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WebPicture> = {
    url: 'YOUR_URL',
};
const result: ResultOf<typeof Method.WebPicture> = await client.call(Method.WebPicture, params);
```

Parameters: [WebPictureParams](protocol.md#webpictureparams).

| Field | Required | Type     | Description                                                  |
| ----- | -------- | -------- | ------------------------------------------------------------ |
| `url` | Yes      | `string` | An absolute `http:` or `https:` address without credentials. |

Result: [WebPictureResult](protocol.md#webpictureresult).

## workflows.attention.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsAttentionList> = {
    after: {
        nodeId: null,
        runId: 'YOUR_RUNID',
    },
    category: 'failures',
    limit: 1,
};
const result: ResultOf<typeof Method.WorkflowsAttentionList> = await client.call(
    Method.WorkflowsAttentionList,
    params,
);
```

Parameters: [WorkflowAttentionQuery](protocol.md#workflowattentionquery).

| Field      | Required | Type                                                                    | Description |
| ---------- | -------- | ----------------------------------------------------------------------- | ----------- |
| `after`    | Yes      | [WorkflowAttentionCursor](protocol.md#workflowattentioncursor) / `null` |             |
| `category` | Yes      | [WorkflowAttentionCategory](protocol.md#workflowattentioncategory)      |             |
| `limit`    | Yes      | `number`                                                                |             |

Result: [WorkflowAttentionPage](protocol.md#workflowattentionpage).

## workflows.catalog

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsCatalog> = {};
const result: ResultOf<typeof Method.WorkflowsCatalog> = await client.call(
    Method.WorkflowsCatalog,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: [WorkflowCatalog](protocol.md#workflowcatalog).

## workflows.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsCreate> = {
    commandId: 'YOUR_COMMANDID',
    details: {
        description: 'YOUR_DESCRIPTION',
        folder: null,
        name: 'YOUR_NAME',
        tags: [],
    },
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsCreate> = await client.call(
    Method.WorkflowsCreate,
    params,
);
```

Parameters: [WorkflowCreateRequest](protocol.md#workflowcreaterequest).

| Field        | Required | Type                                           | Description |
| ------------ | -------- | ---------------------------------------------- | ----------- |
| `commandId`  | Yes      | `string`                                       |             |
| `details`    | Yes      | [WorkflowDetails](protocol.md#workflowdetails) |             |
| `workflowId` | Yes      | `string`                                       |             |

Result: [WorkflowReceipt](protocol.md#workflowreceipt).

## workflows.delete

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsDelete> = {
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsDelete> = await client.call(
    Method.WorkflowsDelete,
    params,
);
```

Parameters: [WorkflowDeleteRequest](protocol.md#workflowdeleterequest).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `expectedRevision` | Yes      | `string` |             |
| `workflowId`       | Yes      | `string` |             |

Result: [WorkflowDeleteReceipt](protocol.md#workflowdeletereceipt).

## workflows.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsList> = {
    cursor: {
        updatedAtMs: 'YOUR_UPDATEDATMS',
        workflowId: 'YOUR_WORKFLOWID',
    },
    limit: 1,
};
const result: ResultOf<typeof Method.WorkflowsList> = await client.call(
    Method.WorkflowsList,
    params,
);
```

Parameters: [WorkflowListRequest](protocol.md#workflowlistrequest).

| Field    | Required | Type                                                          | Description |
| -------- | -------- | ------------------------------------------------------------- | ----------- |
| `cursor` | Yes      | [WorkflowListCursor](protocol.md#workflowlistcursor) / `null` |             |
| `limit`  | Yes      | `number`                                                      |             |

Result: [WorkflowListPage](protocol.md#workflowlistpage).

## workflows.models

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsModels> = {
    after: null,
    capability: 'image',
    compatibleOnly: false,
    favorites: [],
    provider: null,
    query: 'YOUR_QUERY',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsModels> = await client.call(
    Method.WorkflowsModels,
    params,
);
```

Parameters: [WorkflowModelsRequest](protocol.md#workflowmodelsrequest).

| Field            | Required | Type                                                           | Description |
| ---------------- | -------- | -------------------------------------------------------------- | ----------- |
| `after`          | Yes      | `null,string`                                                  |             |
| `capability`     | Yes      | [WorkflowModelCapability](protocol.md#workflowmodelcapability) |             |
| `compatibleOnly` | Yes      | `boolean`                                                      |             |
| `favorites`      | Yes      | Array of `string` / `null`                                     |             |
| `provider`       | Yes      | `null,string`                                                  |             |
| `query`          | Yes      | `string`                                                       |             |
| `workflowId`     | Yes      | `string`                                                       |             |

Result: [WorkflowModelsPage](protocol.md#workflowmodelspage).

## workflows.models.image.quote

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsModelsImageQuote> = {
    model: 'YOUR_MODEL',
    nodeId: 'YOUR_NODEID',
    provider: 'YOUR_PROVIDER',
    settings: {
        count: 1,
        options: {},
        outputFormat: 'YOUR_OUTPUTFORMAT',
        quality: 'YOUR_QUALITY',
        size: 'YOUR_SIZE',
    },
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsModelsImageQuote> = await client.call(
    Method.WorkflowsModelsImageQuote,
    params,
);
```

Parameters: [WorkflowImageQuoteRequest](protocol.md#workflowimagequoterequest).

| Field        | Required | Type                                                       | Description |
| ------------ | -------- | ---------------------------------------------------------- | ----------- |
| `model`      | Yes      | `string`                                                   |             |
| `nodeId`     | Yes      | `string`                                                   |             |
| `provider`   | Yes      | `string`                                                   |             |
| `settings`   | Yes      | [WorkflowImageSettings](protocol.md#workflowimagesettings) |             |
| `workflowId` | Yes      | `string`                                                   |             |

Result: [WorkflowImageQuote](protocol.md#workflowimagequote).

## workflows.models.image.resolve

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsModelsImageResolve> = {
    policy: {
        allowPreview: false,
        maxCatalogAgeMs: 'YOUR_MAXCATALOGAGEMS',
        maxGenerationMicrocents: null,
        region: null,
    },
    provider: 'YOUR_PROVIDER',
    requirements: [],
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsModelsImageResolve> = await client.call(
    Method.WorkflowsModelsImageResolve,
    params,
);
```

Parameters: [WorkflowImageResolutionRequest](protocol.md#workflowimageresolutionrequest).

| Field          | Required | Type                                                                      | Description |
| -------------- | -------- | ------------------------------------------------------------------------- | ----------- |
| `policy`       | Yes      | [WorkflowImagePolicy](protocol.md#workflowimagepolicy)                    |             |
| `provider`     | Yes      | `string`                                                                  |             |
| `requirements` | Yes      | Array of [WorkflowImageRequirement](protocol.md#workflowimagerequirement) |             |
| `workflowId`   | Yes      | `string`                                                                  |             |

Result: [WorkflowImageResolution](protocol.md#workflowimageresolution).

## workflows.models.refresh

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsModelsRefresh> = {
    after: null,
    capability: 'image',
    compatibleOnly: false,
    favorites: [],
    provider: null,
    query: 'YOUR_QUERY',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsModelsRefresh> = await client.call(
    Method.WorkflowsModelsRefresh,
    params,
);
```

Parameters: [WorkflowModelsRequest](protocol.md#workflowmodelsrequest).

| Field            | Required | Type                                                           | Description |
| ---------------- | -------- | -------------------------------------------------------------- | ----------- |
| `after`          | Yes      | `null,string`                                                  |             |
| `capability`     | Yes      | [WorkflowModelCapability](protocol.md#workflowmodelcapability) |             |
| `compatibleOnly` | Yes      | `boolean`                                                      |             |
| `favorites`      | Yes      | Array of `string` / `null`                                     |             |
| `provider`       | Yes      | `null,string`                                                  |             |
| `query`          | Yes      | `string`                                                       |             |
| `workflowId`     | Yes      | `string`                                                       |             |

Result: [WorkflowModelsPage](protocol.md#workflowmodelspage).

## workflows.models.resolve

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsModelsResolve> = {
    capability: 'reasoning',
    maxOutputTokens: 1,
    policy: {
        allowPreview: false,
        allowUnpriced: false,
        maxCatalogAgeMs: 'YOUR_MAXCATALOGAGEMS',
        maxInputUsdPerMillion: null,
        maxOutputUsdPerMillion: null,
        region: null,
        requiredFeatures: [],
    },
    provider: 'YOUR_PROVIDER',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsModelsResolve> = await client.call(
    Method.WorkflowsModelsResolve,
    params,
);
```

Parameters: [WorkflowModelResolutionRequest](protocol.md#workflowmodelresolutionrequest).

| Field             | Required | Type                                                   | Description |
| ----------------- | -------- | ------------------------------------------------------ | ----------- |
| `capability`      | Yes      | [Exclude](protocol.md#exclude)                         |             |
| `maxOutputTokens` | Yes      | `number`                                               |             |
| `policy`          | Yes      | [WorkflowModelPolicy](protocol.md#workflowmodelpolicy) |             |
| `provider`        | Yes      | `string`                                               |             |
| `workflowId`      | Yes      | `string`                                               |             |

Result: [WorkflowModelResolution](protocol.md#workflowmodelresolution).

## workflows.planning.cancel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPlanningCancel> = {
    requestId: 'YOUR_REQUESTID',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPlanningCancel> = await client.call(
    Method.WorkflowsPlanningCancel,
    params,
);
```

Parameters: [PlanningTurnRef](protocol.md#planningturnref).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `requestId`  | Yes      | `string` |             |
| `workflowId` | Yes      | `string` |             |

Result: [PlanningTurn](protocol.md#planningturn).

## workflows.planning.history

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPlanningHistory> = {
    beforeRequestId: null,
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPlanningHistory> = await client.call(
    Method.WorkflowsPlanningHistory,
    params,
);
```

Parameters: [PlanningHistoryRequest](protocol.md#planninghistoryrequest).

| Field             | Required | Type          | Description |
| ----------------- | -------- | ------------- | ----------- |
| `beforeRequestId` | Yes      | `null,string` |             |
| `workflowId`      | Yes      | `string`      |             |

Result: [PlanningHistory](protocol.md#planninghistory).

## workflows.planning.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPlanningRead> = {
    requestId: 'YOUR_REQUESTID',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPlanningRead> = await client.call(
    Method.WorkflowsPlanningRead,
    params,
);
```

Parameters: [PlanningTurnRef](protocol.md#planningturnref).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `requestId`  | Yes      | `string` |             |
| `workflowId` | Yes      | `string` |             |

Result: [PlanningTurn](protocol.md#planningturn).

## workflows.planning.send

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPlanningSend> = {
    baseRevision: 'YOUR_BASEREVISION',
    document: {
        details: {
            description: 'YOUR_DESCRIPTION',
            folder: null,
            name: 'YOUR_NAME',
            tags: [],
        },
        edges: [],
        nodes: [],
        positions: [],
    },
    message: 'Your request',
    previousRequestId: null,
    requestId: 'YOUR_REQUESTID',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPlanningSend> = await client.call(
    Method.WorkflowsPlanningSend,
    params,
);
```

Parameters: [PlanningRequest](protocol.md#planningrequest).

| Field               | Required | Type                                             | Description                                                                    |
| ------------------- | -------- | ------------------------------------------------ | ------------------------------------------------------------------------------ |
| `baseRevision`      | Yes      | `string`                                         |                                                                                |
| `document`          | Yes      | [PlanningDocument](protocol.md#planningdocument) |                                                                                |
| `message`           | Yes      | `string`                                         |                                                                                |
| `previousRequestId` | Yes      | `null,string`                                    |                                                                                |
| `requestId`         | Yes      | `string`                                         |                                                                                |
| `sourceIds`         | No       | Array of `string`                                | Explicit metadata selections; never resource grants. Omitted by older clients. |
| `workflowId`        | Yes      | `string`                                         |                                                                                |

Result: [PlanningTurn](protocol.md#planningturn).

## workflows.planning.sources

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPlanningSources> = {
    after: null,
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPlanningSources> = await client.call(
    Method.WorkflowsPlanningSources,
    params,
);
```

Parameters: [PlanningSourcesRequest](protocol.md#planningsourcesrequest).

| Field        | Required | Type          | Description |
| ------------ | -------- | ------------- | ----------- |
| `after`      | Yes      | `null,string` |             |
| `workflowId` | Yes      | `string`      |             |

Result: [PlanningSourcesPage](protocol.md#planningsourcespage).

## workflows.publications.check

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPublicationsCheck> = {
    policy: {
        maxConcurrency: 1,
        timeoutMs: 'YOUR_TIMEOUTMS',
        triggerNodeId: 'YOUR_TRIGGERNODEID',
    },
    revision: 'YOUR_REVISION',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPublicationsCheck> = await client.call(
    Method.WorkflowsPublicationsCheck,
    params,
);
```

Parameters: [WorkflowPublicationCheckRequest](protocol.md#workflowpublicationcheckrequest).

| Field        | Required | Type                                                               | Description |
| ------------ | -------- | ------------------------------------------------------------------ | ----------- |
| `policy`     | Yes      | [WorkflowPublicationPolicy](protocol.md#workflowpublicationpolicy) |             |
| `revision`   | Yes      | `string`                                                           |             |
| `workflowId` | Yes      | `string`                                                           |             |

Result: [WorkflowPublicationCheck](protocol.md#workflowpublicationcheck).

## workflows.publications.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPublicationsList> = {
    afterVersion: null,
    limit: 1,
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPublicationsList> = await client.call(
    Method.WorkflowsPublicationsList,
    params,
);
```

Parameters: [WorkflowPublicationListRequest](protocol.md#workflowpublicationlistrequest).

| Field          | Required | Type          | Description |
| -------------- | -------- | ------------- | ----------- |
| `afterVersion` | Yes      | `null,string` |             |
| `limit`        | Yes      | `number`      |             |
| `workflowId`   | Yes      | `string`      |             |

Result: [WorkflowPublicationPage](protocol.md#workflowpublicationpage).

## workflows.publications.publish

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPublicationsPublish> = {
    commandId: 'YOUR_COMMANDID',
    expectedDraftRevision: 'YOUR_EXPECTEDDRAFTREVISION',
    expectedPublicationId: null,
    policy: {
        maxConcurrency: 1,
        timeoutMs: 'YOUR_TIMEOUTMS',
        triggerNodeId: 'YOUR_TRIGGERNODEID',
    },
    revision: 'YOUR_REVISION',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPublicationsPublish> = await client.call(
    Method.WorkflowsPublicationsPublish,
    params,
);
```

Parameters: [WorkflowPublishRequest](protocol.md#workflowpublishrequest).

| Field                   | Required | Type                                                               | Description |
| ----------------------- | -------- | ------------------------------------------------------------------ | ----------- |
| `commandId`             | Yes      | `string`                                                           |             |
| `expectedDraftRevision` | Yes      | `string`                                                           |             |
| `expectedPublicationId` | Yes      | `null,string`                                                      |             |
| `policy`                | Yes      | [WorkflowPublicationPolicy](protocol.md#workflowpublicationpolicy) |             |
| `revision`              | Yes      | `string`                                                           |             |
| `workflowId`            | Yes      | `string`                                                           |             |

Result: [WorkflowPublishResult](protocol.md#workflowpublishresult).

## workflows.publications.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPublicationsRead> = {
    publicationId: null,
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPublicationsRead> = await client.call(
    Method.WorkflowsPublicationsRead,
    params,
);
```

Parameters: [WorkflowPublicationReadRequest](protocol.md#workflowpublicationreadrequest).

| Field           | Required | Type          | Description |
| --------------- | -------- | ------------- | ----------- |
| `publicationId` | Yes      | `null,string` |             |
| `workflowId`    | Yes      | `string`      |             |

Result: [WorkflowPublication](protocol.md#workflowpublication) / `null`.

## workflows.publications.run

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsPublicationsRun> = {
    input: {},
    publicationId: 'YOUR_PUBLICATIONID',
    runId: 'YOUR_RUNID',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsPublicationsRun> = await client.call(
    Method.WorkflowsPublicationsRun,
    params,
);
```

Parameters: [WorkflowPublishedRunRequest](protocol.md#workflowpublishedrunrequest).

| Field           | Required | Type                                         | Description |
| --------------- | -------- | -------------------------------------------- | ----------- |
| `input`         | Yes      | [WorkflowObject](protocol.md#workflowobject) |             |
| `publicationId` | Yes      | `string`                                     |             |
| `runId`         | Yes      | `string`                                     |             |
| `workflowId`    | Yes      | `string`                                     |             |

Result: [WorkflowRunSummary](protocol.md#workflowrunsummary).

## workflows.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRead> = {
    edgeOffset: 1,
    nodeOffset: 1,
    revision: null,
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsRead> = await client.call(
    Method.WorkflowsRead,
    params,
);
```

Parameters: [WorkflowReadRequest](protocol.md#workflowreadrequest).

| Field         | Required | Type          | Description |
| ------------- | -------- | ------------- | ----------- |
| `edgeOffset`  | Yes      | `number`      |             |
| `groupOffset` | No       | `number`      |             |
| `nodeOffset`  | Yes      | `number`      |             |
| `revision`    | Yes      | `null,string` |             |
| `workflowId`  | Yes      | `string`      |             |

Result: [WorkflowManifestPage](protocol.md#workflowmanifestpage).

## workflows.record

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRecord> = {
    offset: 1,
    reference: 'YOUR_REFERENCE',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsRecord> = await client.call(
    Method.WorkflowsRecord,
    params,
);
```

Parameters: [WorkflowRecordRequest](protocol.md#workflowrecordrequest).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `offset`     | Yes      | `number` |             |
| `reference`  | Yes      | `string` |             |
| `workflowId` | Yes      | `string` |             |

Result: [WorkflowRecordPage](protocol.md#workflowrecordpage).

## workflows.records

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRecords> = {
    references: [],
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsRecords> = await client.call(
    Method.WorkflowsRecords,
    params,
);
```

Parameters: [WorkflowRecordsRequest](protocol.md#workflowrecordsrequest).

| Field        | Required | Type              | Description |
| ------------ | -------- | ----------------- | ----------- |
| `references` | Yes      | Array of `string` |             |
| `workflowId` | Yes      | `string`          |             |

Result: [WorkflowRecordsPage](protocol.md#workflowrecordspage).

## workflows.runs.agent.control

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsAgentControl> = {
    controlId: 'YOUR_CONTROLID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    paused: false,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsAgentControl> = await client.call(
    Method.WorkflowsRunsAgentControl,
    params,
);
```

Parameters: [WorkflowAgentControlRequest](protocol.md#workflowagentcontrolrequest).

| Field              | Required | Type      | Description |
| ------------------ | -------- | --------- | ----------- |
| `controlId`        | Yes      | `string`  |             |
| `expectedRevision` | Yes      | `string`  |             |
| `invocationId`     | Yes      | `string`  |             |
| `nodeId`           | Yes      | `string`  |             |
| `paused`           | Yes      | `boolean` |             |
| `runId`            | Yes      | `string`  |             |

Result: [WorkflowAgentSession](protocol.md#workflowagentsession).

## workflows.runs.agent.input

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsAgentInput> = {
    inputId: 'YOUR_INPUTID',
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    runId: 'YOUR_RUNID',
    text: 'YOUR_TEXT',
};
const result: ResultOf<typeof Method.WorkflowsRunsAgentInput> = await client.call(
    Method.WorkflowsRunsAgentInput,
    params,
);
```

Parameters: [WorkflowAgentInputRequest](protocol.md#workflowagentinputrequest).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `inputId`      | Yes      | `string` |             |
| `invocationId` | Yes      | `string` |             |
| `nodeId`       | Yes      | `string` |             |
| `runId`        | Yes      | `string` |             |
| `text`         | Yes      | `string` |             |

Result: [WorkflowAgentSession](protocol.md#workflowagentsession).

## workflows.runs.agent.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsAgentRead> = {
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsAgentRead> = await client.call(
    Method.WorkflowsRunsAgentRead,
    params,
);
```

Parameters: [WorkflowAgentSessionRequest](protocol.md#workflowagentsessionrequest).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `invocationId` | Yes      | `string` |             |
| `nodeId`       | Yes      | `string` |             |
| `runId`        | Yes      | `string` |             |

Result: [WorkflowAgentSession](protocol.md#workflowagentsession).

## workflows.runs.approval.decide

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsApprovalDecide> = {
    commandId: 'YOUR_COMMANDID',
    comment: 'YOUR_COMMENT',
    decision: 'approved',
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    proposalRevision: 'YOUR_PROPOSALREVISION',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsApprovalDecide> = await client.call(
    Method.WorkflowsRunsApprovalDecide,
    params,
);
```

Parameters: [WorkflowApprovalDecision](protocol.md#workflowapprovaldecision).

| Field              | Required | Type                                                         | Description |
| ------------------ | -------- | ------------------------------------------------------------ | ----------- |
| `commandId`        | Yes      | `string`                                                     |             |
| `comment`          | Yes      | `string`                                                     |             |
| `decision`         | Yes      | [WorkflowApprovalChoice](protocol.md#workflowapprovalchoice) |             |
| `invocationId`     | Yes      | `string`                                                     |             |
| `nodeId`           | Yes      | `string`                                                     |             |
| `proposalRevision` | Yes      | `string`                                                     |             |
| `runId`            | Yes      | `string`                                                     |             |

Result: [WorkflowHumanRequest](protocol.md#workflowhumanrequest).

## workflows.runs.artifact

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsArtifact> = {
    artifactId: 'YOUR_ARTIFACTID',
    offset: 1,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsArtifact> = await client.call(
    Method.WorkflowsRunsArtifact,
    params,
);
```

Parameters: [WorkflowRunArtifactRequest](protocol.md#workflowrunartifactrequest).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `artifactId` | Yes      | `string` |             |
| `offset`     | Yes      | `number` |             |
| `runId`      | Yes      | `string` |             |

Result: [WorkflowRunArtifactPage](protocol.md#workflowrunartifactpage).

## workflows.runs.artifacts

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsArtifacts> = {
    after: {
        invocationId: 'YOUR_INVOCATIONID',
        nodeId: 'YOUR_NODEID',
    },
    limit: 1,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsArtifacts> = await client.call(
    Method.WorkflowsRunsArtifacts,
    params,
);
```

Parameters: [WorkflowArtifactListRequest](protocol.md#workflowartifactlistrequest).

| Field   | Required | Type                                                                  | Description |
| ------- | -------- | --------------------------------------------------------------------- | ----------- |
| `after` | Yes      | [WorkflowArtifactCursor](protocol.md#workflowartifactcursor) / `null` |             |
| `limit` | Yes      | `number`                                                              |             |
| `runId` | Yes      | `string`                                                              |             |

Result: [WorkflowArtifactListPage](protocol.md#workflowartifactlistpage).

## workflows.runs.attempts

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsAttempts> = {
    afterAttempt: null,
    limit: 1,
    nodeId: 'YOUR_NODEID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsAttempts> = await client.call(
    Method.WorkflowsRunsAttempts,
    params,
);
```

Parameters: [WorkflowRunAttemptsRequest](protocol.md#workflowrunattemptsrequest).

| Field          | Required | Type          | Description |
| -------------- | -------- | ------------- | ----------- |
| `afterAttempt` | Yes      | `null,number` |             |
| `limit`        | Yes      | `number`      |             |
| `nodeId`       | Yes      | `string`      |             |
| `runId`        | Yes      | `string`      |             |

Result: [WorkflowRunAttemptsPage](protocol.md#workflowrunattemptspage).

## workflows.runs.cancel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsCancel> = {
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsCancel> = await client.call(
    Method.WorkflowsRunsCancel,
    params,
);
```

Parameters: [WorkflowRunRequest](protocol.md#workflowrunrequest).

| Field   | Required | Type     | Description |
| ------- | -------- | -------- | ----------- |
| `runId` | Yes      | `string` |             |

Result: [WorkflowRunSummary](protocol.md#workflowrunsummary).

## workflows.runs.events

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsEvents> = {
    after: 'YOUR_AFTER',
    limit: 1,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsEvents> = await client.call(
    Method.WorkflowsRunsEvents,
    params,
);
```

Parameters: [WorkflowRunEventsRequest](protocol.md#workflowruneventsrequest).

| Field   | Required | Type     | Description |
| ------- | -------- | -------- | ----------- |
| `after` | Yes      | `string` |             |
| `limit` | Yes      | `number` |             |
| `runId` | Yes      | `string` |             |

Result: Array of [WorkflowRunEvent](protocol.md#workflowrunevent).

## workflows.runs.inputs

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsInputs> = {
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    offset: 1,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsInputs> = await client.call(
    Method.WorkflowsRunsInputs,
    params,
);
```

Parameters: [WorkflowRunOutputRequest](protocol.md#workflowrunoutputrequest).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `invocationId` | Yes      | `string` |             |
| `nodeId`       | Yes      | `string` |             |
| `offset`       | Yes      | `number` |             |
| `runId`        | Yes      | `string` |             |

Result: [WorkflowRunOutputPage](protocol.md#workflowrunoutputpage) / `null`.

## workflows.runs.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsList> = {
    afterRunId: null,
    limit: 1,
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsRunsList> = await client.call(
    Method.WorkflowsRunsList,
    params,
);
```

Parameters: [WorkflowRunListRequest](protocol.md#workflowrunlistrequest).

| Field        | Required | Type          | Description |
| ------------ | -------- | ------------- | ----------- |
| `afterRunId` | Yes      | `null,string` |             |
| `limit`      | Yes      | `number`      |             |
| `workflowId` | Yes      | `string`      |             |

Result: [WorkflowRunListPage](protocol.md#workflowrunlistpage).

## workflows.runs.loopPricing

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsLoopPricing> = {
    loopId: 'YOUR_LOOPID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsLoopPricing> = await client.call(
    Method.WorkflowsRunsLoopPricing,
    params,
);
```

Parameters: [WorkflowLoopSpendingRequest](protocol.md#workflowloopspendingrequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `loopId` | Yes      | `string` |             |
| `runId`  | Yes      | `string` |             |

Result: [WorkflowLoopSpendingView](protocol.md#workflowloopspendingview).

## workflows.runs.loopSpending

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsLoopSpending> = {
    loopId: 'YOUR_LOOPID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsLoopSpending> = await client.call(
    Method.WorkflowsRunsLoopSpending,
    params,
);
```

Parameters: [WorkflowLoopSpendingRequest](protocol.md#workflowloopspendingrequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `loopId` | Yes      | `string` |             |
| `runId`  | Yes      | `string` |             |

Result: [WorkflowLoopSpendingView](protocol.md#workflowloopspendingview).

## workflows.runs.output

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsOutput> = {
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    offset: 1,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsOutput> = await client.call(
    Method.WorkflowsRunsOutput,
    params,
);
```

Parameters: [WorkflowRunOutputRequest](protocol.md#workflowrunoutputrequest).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `invocationId` | Yes      | `string` |             |
| `nodeId`       | Yes      | `string` |             |
| `offset`       | Yes      | `number` |             |
| `runId`        | Yes      | `string` |             |

Result: [WorkflowRunOutputPage](protocol.md#workflowrunoutputpage).

## workflows.runs.question.answer

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsQuestionAnswer> = {
    answer: 'YOUR_ANSWER',
    commandId: 'YOUR_COMMANDID',
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsQuestionAnswer> = await client.call(
    Method.WorkflowsRunsQuestionAnswer,
    params,
);
```

Parameters: [WorkflowHumanAnswer](protocol.md#workflowhumananswer).

| Field          | Required | Type             | Description |
| -------------- | -------- | ---------------- | ----------- |
| `answer`       | Yes      | `string,boolean` |             |
| `commandId`    | Yes      | `string`         |             |
| `invocationId` | Yes      | `string`         |             |
| `nodeId`       | Yes      | `string`         |             |
| `runId`        | Yes      | `string`         |             |

Result: [WorkflowHumanRequest](protocol.md#workflowhumanrequest).

## workflows.runs.question.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsQuestionRead> = {
    invocationId: 'YOUR_INVOCATIONID',
    nodeId: 'YOUR_NODEID',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsQuestionRead> = await client.call(
    Method.WorkflowsRunsQuestionRead,
    params,
);
```

Parameters: [WorkflowHumanIdentity](protocol.md#workflowhumanidentity).

| Field          | Required | Type     | Description |
| -------------- | -------- | -------- | ----------- |
| `invocationId` | Yes      | `string` |             |
| `nodeId`       | Yes      | `string` |             |
| `runId`        | Yes      | `string` |             |

Result: [WorkflowHumanRequest](protocol.md#workflowhumanrequest).

## workflows.runs.questions

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsQuestions> = {
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsQuestions> = await client.call(
    Method.WorkflowsRunsQuestions,
    params,
);
```

Parameters: [WorkflowRunRequest](protocol.md#workflowrunrequest).

| Field   | Required | Type     | Description |
| ------- | -------- | -------- | ----------- |
| `runId` | Yes      | `string` |             |

Result: [WorkflowHumanPage](protocol.md#workflowhumanpage).

## workflows.runs.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsRead> = {
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsRead> = await client.call(
    Method.WorkflowsRunsRead,
    params,
);
```

Parameters: [WorkflowRunRequest](protocol.md#workflowrunrequest).

| Field   | Required | Type     | Description |
| ------- | -------- | -------- | ----------- |
| `runId` | Yes      | `string` |             |

Result: [WorkflowRunSummary](protocol.md#workflowrunsummary).

## workflows.runs.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsStart> = {
    input: {},
    maxConcurrency: 1,
    mode: 'live-test',
    revision: 'YOUR_REVISION',
    runId: 'YOUR_RUNID',
    timeoutMs: 'YOUR_TIMEOUTMS',
    triggerNodeId: 'YOUR_TRIGGERNODEID',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsRunsStart> = await client.call(
    Method.WorkflowsRunsStart,
    params,
);
```

Parameters: [WorkflowRunStartRequest](protocol.md#workflowrunstartrequest).

| Field            | Required | Type                                           | Description |
| ---------------- | -------- | ---------------------------------------------- | ----------- |
| `input`          | Yes      | [WorkflowObject](protocol.md#workflowobject)   |             |
| `maxConcurrency` | Yes      | `number`                                       |             |
| `mode`           | Yes      | [WorkflowRunMode](protocol.md#workflowrunmode) |             |
| `revision`       | Yes      | `string`                                       |             |
| `runId`          | Yes      | `string`                                       |             |
| `timeoutMs`      | Yes      | `string`                                       |             |
| `triggerNodeId`  | Yes      | `string`                                       |             |
| `workflowId`     | Yes      | `string`                                       |             |

Result: [WorkflowRunSummary](protocol.md#workflowrunsummary).

## workflows.runs.steps

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsSteps> = {
    afterNodeId: null,
    limit: 1,
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsSteps> = await client.call(
    Method.WorkflowsRunsSteps,
    params,
);
```

Parameters: [WorkflowRunStepsRequest](protocol.md#workflowrunstepsrequest).

| Field         | Required | Type          | Description |
| ------------- | -------- | ------------- | ----------- |
| `afterNodeId` | Yes      | `null,string` |             |
| `limit`       | Yes      | `number`      |             |
| `runId`       | Yes      | `string`      |             |

Result: [WorkflowRunStepsPage](protocol.md#workflowrunstepspage).

## workflows.runs.terminal.command

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsTerminalCommand> = {
    action: 'input',
    cols: 1,
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    input: 'YOUR_INPUT',
    rows: 1,
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.WorkflowsRunsTerminalCommand> = await client.call(
    Method.WorkflowsRunsTerminalCommand,
    params,
);
```

Parameters: [WorkflowTerminalCommand](protocol.md#workflowterminalcommand).

| Field              | Required | Type                                         | Description |
| ------------------ | -------- | -------------------------------------------- | ----------- |
| `action`           | Yes      | [TerminalAction](protocol.md#terminalaction) |             |
| `cols`             | Yes      | `number`                                     |             |
| `commandId`        | Yes      | `string`                                     |             |
| `expectedRevision` | Yes      | `string`                                     |             |
| `input`            | Yes      | `string`                                     |             |
| `rows`             | Yes      | `number`                                     |             |
| `sessionId`        | Yes      | `string`                                     |             |

Result: [WorkflowTerminalSnapshot](protocol.md#workflowterminalsnapshot).

## workflows.runs.terminal.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsTerminalRead> = {
    sessionId: 'YOUR_SESSIONID',
};
const result: ResultOf<typeof Method.WorkflowsRunsTerminalRead> = await client.call(
    Method.WorkflowsRunsTerminalRead,
    params,
);
```

Parameters: [WorkflowTerminalRequest](protocol.md#workflowterminalrequest).

| Field       | Required | Type     | Description |
| ----------- | -------- | -------- | ----------- |
| `sessionId` | Yes      | `string` |             |

Result: [WorkflowTerminalSnapshot](protocol.md#workflowterminalsnapshot).

## workflows.runs.usage

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsUsage> = {
    offset: 'YOUR_OFFSET',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsUsage> = await client.call(
    Method.WorkflowsRunsUsage,
    params,
);
```

Parameters: [WorkflowRunUsageRequest](protocol.md#workflowrunusagerequest).

| Field    | Required | Type     | Description |
| -------- | -------- | -------- | ----------- |
| `offset` | Yes      | `string` |             |
| `runId`  | Yes      | `string` |             |

Result: [WorkflowRunUsageView](protocol.md#workflowrunusageview).

## workflows.runs.usageBreakdown

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsRunsUsageBreakdown> = {
    dimension: 'agents',
    offset: 'YOUR_OFFSET',
    runId: 'YOUR_RUNID',
};
const result: ResultOf<typeof Method.WorkflowsRunsUsageBreakdown> = await client.call(
    Method.WorkflowsRunsUsageBreakdown,
    params,
);
```

Parameters: [WorkflowRunBreakdownRequest](protocol.md#workflowrunbreakdownrequest).

| Field       | Required | Type                                                         | Description |
| ----------- | -------- | ------------------------------------------------------------ | ----------- |
| `dimension` | Yes      | [WorkflowUsageDimension](protocol.md#workflowusagedimension) |             |
| `offset`    | Yes      | `string`                                                     |             |
| `runId`     | Yes      | `string`                                                     |             |

Result: [WorkflowRunBreakdownView](protocol.md#workflowrunbreakdownview).

## workflows.save

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsSave> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    patch: {
        details: {
            description: 'YOUR_DESCRIPTION',
            folder: null,
            name: 'YOUR_NAME',
            tags: [],
        },
        edges: [],
        nodes: [],
        positions: [],
        removeEdges: [],
        removeNodes: [],
    },
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsSave> = await client.call(
    Method.WorkflowsSave,
    params,
);
```

Parameters: [WorkflowSaveRequest](protocol.md#workflowsaverequest).

| Field              | Required | Type                                       | Description |
| ------------------ | -------- | ------------------------------------------ | ----------- |
| `commandId`        | Yes      | `string`                                   |             |
| `expectedRevision` | Yes      | `string`                                   |             |
| `patch`            | Yes      | [WorkflowPatch](protocol.md#workflowpatch) |             |
| `workflowId`       | Yes      | `string`                                   |             |

Result: [WorkflowReceipt](protocol.md#workflowreceipt).

## workflows.schedules.disable

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsSchedulesDisable> = {
    commandId: 'YOUR_COMMANDID',
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsSchedulesDisable> = await client.call(
    Method.WorkflowsSchedulesDisable,
    params,
);
```

Parameters: [WorkflowScheduleCommand](protocol.md#workflowschedulecommand).

| Field              | Required | Type     | Description |
| ------------------ | -------- | -------- | ----------- |
| `commandId`        | Yes      | `string` |             |
| `expectedRevision` | Yes      | `string` |             |
| `workflowId`       | Yes      | `string` |             |

Result: [WorkflowScheduleView](protocol.md#workflowscheduleview).

## workflows.schedules.enable

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsSchedulesEnable> = {
    commandId: 'YOUR_COMMANDID',
    configuration: {
        catchUpLimit: 1,
        input: {},
        lateGraceMs: 'YOUR_LATEGRACEMS',
        maxConcurrentRuns: 1,
        missed: 'catch-up',
        publicationId: 'YOUR_PUBLICATIONID',
        timing: {
            endDate: null,
            exceptDates: [],
            fold: 'first',
            gap: 'next-valid',
            kind: 'calendar',
            startDate: 'YOUR_STARTDATE',
            time: 'YOUR_TIME',
            timeZone: 'YOUR_TIMEZONE',
            weekdays: [],
        },
    },
    expectedRevision: 'YOUR_EXPECTEDREVISION',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsSchedulesEnable> = await client.call(
    Method.WorkflowsSchedulesEnable,
    params,
);
```

Parameters: [WorkflowScheduleEnable](protocol.md#workflowscheduleenable).

| Field              | Required | Type                                                                       | Description |
| ------------------ | -------- | -------------------------------------------------------------------------- | ----------- |
| `commandId`        | Yes      | `string`                                                                   |             |
| `configuration`    | Yes      | [WorkflowScheduleConfiguration](protocol.md#workflowscheduleconfiguration) |             |
| `expectedRevision` | Yes      | `string`                                                                   |             |
| `workflowId`       | Yes      | `string`                                                                   |             |

Result: [WorkflowScheduleView](protocol.md#workflowscheduleview).

## workflows.schedules.preview

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsSchedulesPreview> = {
    afterMs: 'YOUR_AFTERMS',
    timing: {
        endDate: null,
        exceptDates: [],
        fold: 'first',
        gap: 'next-valid',
        kind: 'calendar',
        startDate: 'YOUR_STARTDATE',
        time: 'YOUR_TIME',
        timeZone: 'YOUR_TIMEZONE',
        weekdays: [],
    },
};
const result: ResultOf<typeof Method.WorkflowsSchedulesPreview> = await client.call(
    Method.WorkflowsSchedulesPreview,
    params,
);
```

Parameters: [WorkflowSchedulePreview](protocol.md#workflowschedulepreview).

| Field     | Required | Type                                                         | Description |
| --------- | -------- | ------------------------------------------------------------ | ----------- |
| `afterMs` | Yes      | `string`                                                     |             |
| `timing`  | Yes      | [WorkflowScheduleTiming](protocol.md#workflowscheduletiming) |             |

Result: Array of `string`.

## workflows.schedules.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsSchedulesRead> = {
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsSchedulesRead> = await client.call(
    Method.WorkflowsSchedulesRead,
    params,
);
```

Parameters: [WorkflowScheduleRead](protocol.md#workflowscheduleread).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `workflowId` | Yes      | `string` |             |

Result: [WorkflowScheduleView](protocol.md#workflowscheduleview) / `null`.

## workflows.validate

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkflowsValidate> = {
    revision: 'YOUR_REVISION',
    workflowId: 'YOUR_WORKFLOWID',
};
const result: ResultOf<typeof Method.WorkflowsValidate> = await client.call(
    Method.WorkflowsValidate,
    params,
);
```

Parameters: [WorkflowValidateRequest](protocol.md#workflowvalidaterequest).

| Field        | Required | Type     | Description |
| ------------ | -------- | -------- | ----------- |
| `revision`   | Yes      | `string` |             |
| `workflowId` | Yes      | `string` |             |

Result: [GraphValidation](protocol.md#graphvalidation).

## workspace.files.cancel

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesCancel> = {
    uploadId: 'YOUR_UPLOADID',
};
const result: ResultOf<typeof Method.WorkspaceFilesCancel> = await client.call(
    Method.WorkspaceFilesCancel,
    params,
);
```

Parameters: [BrowserFilesUploadParams](protocol.md#browserfilesuploadparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `uploadId`    | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesDone](protocol.md#browserfilesdone).

## workspace.files.chunk

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesChunk> = {
    data: 'YOUR_DATA',
    offset: 'YOUR_OFFSET',
    uploadId: 'YOUR_UPLOADID',
};
const result: ResultOf<typeof Method.WorkspaceFilesChunk> = await client.call(
    Method.WorkspaceFilesChunk,
    params,
);
```

Parameters: [BrowserFilesChunkParams](protocol.md#browserfileschunkparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `data`        | Yes      | `string`                                                 |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `offset`      | Yes      | `string`                                                 |                                                                        |
| `uploadId`    | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesPosition](protocol.md#browserfilesposition).

## workspace.files.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesCreate> = {
    assignment: 'YOUR_ASSIGNMENT',
    data: 'YOUR_DATA',
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesCreate> = await client.call(
    Method.WorkspaceFilesCreate,
    params,
);
```

Parameters: [BrowserFilesCreateParams](protocol.md#browserfilescreateparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `assignment`  | Yes      | `string`                                                 |                                                                        |
| `data`        | Yes      | `string`                                                 | Standard base64 containing one to 131072 bytes.                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesDone](protocol.md#browserfilesdone).

## workspace.files.finish

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesFinish> = {
    uploadId: 'YOUR_UPLOADID',
};
const result: ResultOf<typeof Method.WorkspaceFilesFinish> = await client.call(
    Method.WorkspaceFilesFinish,
    params,
);
```

Parameters: [BrowserFilesUploadParams](protocol.md#browserfilesuploadparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `uploadId`    | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesDone](protocol.md#browserfilesdone).

## workspace.files.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesList> = {
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesList> = await client.call(
    Method.WorkspaceFilesList,
    params,
);
```

Parameters: [BrowserFilesListParams](protocol.md#browserfileslistparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `cursor`      | No       | `string`                                                 |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesPage](protocol.md#browserfilespage).

## workspace.files.mkdir

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesMkdir> = {
    assignment: 'YOUR_ASSIGNMENT',
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesMkdir> = await client.call(
    Method.WorkspaceFilesMkdir,
    params,
);
```

Parameters: [BrowserFilesTarget](protocol.md#browserfilestarget).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `assignment`  | Yes      | `string`                                                 |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesDone](protocol.md#browserfilesdone).

## workspace.files.read

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesRead> = {
    assignment: 'YOUR_ASSIGNMENT',
    offset: 'YOUR_OFFSET',
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesRead> = await client.call(
    Method.WorkspaceFilesRead,
    params,
);
```

Parameters: [BrowserFilesReadParams](protocol.md#browserfilesreadparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `assignment`  | Yes      | `string`                                                 |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `offset`      | Yes      | `string`                                                 |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `revision`    | No       | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesRead](protocol.md#browserfilesread).

## workspace.files.remove

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesRemove> = {
    assignment: 'YOUR_ASSIGNMENT',
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesRemove> = await client.call(
    Method.WorkspaceFilesRemove,
    params,
);
```

Parameters: [BrowserFilesTarget](protocol.md#browserfilestarget).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `assignment`  | Yes      | `string`                                                 |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesDone](protocol.md#browserfilesdone).

## workspace.files.rename

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesRename> = {
    assignment: 'YOUR_ASSIGNMENT',
    destination: 'YOUR_DESTINATION',
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesRename> = await client.call(
    Method.WorkspaceFilesRename,
    params,
);
```

Parameters: [BrowserFilesRenameParams](protocol.md#browserfilesrenameparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `assignment`  | Yes      | `string`                                                 |                                                                        |
| `destination` | Yes      | `string`                                                 |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesDone](protocol.md#browserfilesdone).

## workspace.files.start

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspaceFilesStart> = {
    assignment: 'YOUR_ASSIGNMENT',
    byteLength: 'YOUR_BYTELENGTH',
    extractZip: false,
    path: 'YOUR_PATH',
};
const result: ResultOf<typeof Method.WorkspaceFilesStart> = await client.call(
    Method.WorkspaceFilesStart,
    params,
);
```

Parameters: [BrowserFilesStartParams](protocol.md#browserfilesstartparams).

| Field         | Required | Type                                                     | Description                                                            |
| ------------- | -------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `assignment`  | Yes      | `string`                                                 |                                                                        |
| `byteLength`  | Yes      | `string`                                                 |                                                                        |
| `extractZip`  | Yes      | `boolean`                                                |                                                                        |
| `location`    | No       | [BrowserFilesLocation](protocol.md#browserfileslocation) |                                                                        |
| `path`        | Yes      | `string`                                                 |                                                                        |
| `workspaceId` | No       | `string`                                                 | An owned Chat/project workspace ID, never an absolute filesystem path. |

Result: [BrowserFilesUpload](protocol.md#browserfilesupload).

## workspaces.create

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspacesCreate> = {
    name: 'YOUR_NAME',
};
const result: ResultOf<typeof Method.WorkspacesCreate> = await client.call(
    Method.WorkspacesCreate,
    params,
);
```

Parameters: [WorkspaceCreateParams](protocol.md#workspacecreateparams).

| Field   | Required | Type              | Description |
| ------- | -------- | ----------------- | ----------- |
| `name`  | Yes      | `string`          |             |
| `tags`  | No       | Array of `string` |             |
| `ttlMs` | No       | `number`          |             |

Result: [Workspace](protocol.md#workspace).

## workspaces.describe

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspacesDescribe> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.WorkspacesDescribe> = await client.call(
    Method.WorkspacesDescribe,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [WorkspaceDescription](protocol.md#workspacedescription).

## workspaces.destroy

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspacesDestroy> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.WorkspacesDestroy> = await client.call(
    Method.WorkspacesDestroy,
    params,
);
```

Parameters: [WorkspaceDestroyParams](protocol.md#workspacedestroyparams).

| Field   | Required | Type      | Description                                                                   |
| ------- | -------- | --------- | ----------------------------------------------------------------------------- |
| `force` | No       | `boolean` | Overrides live leases. Recorded in the audit trail with the runs it overrode. |
| `id`    | Yes      | `string`  |                                                                               |

Result: [OkResult](protocol.md#okresult).

## workspaces.list

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspacesList> = {};
const result: ResultOf<typeof Method.WorkspacesList> = await client.call(
    Method.WorkspacesList,
    params,
);
```

Parameters: [Recordstringnever](protocol.md#recordstringnever).

Type: Dictionary.

Result: Array of [Workspace](protocol.md#workspace).

## workspaces.page

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspacesPage> = {};
const result: ResultOf<typeof Method.WorkspacesPage> = await client.call(
    Method.WorkspacesPage,
    params,
);
```

Parameters: [WorkspacePageParams](protocol.md#workspacepageparams).

| Field             | Required | Type      | Description |
| ----------------- | -------- | --------- | ----------- |
| `cursor`          | No       | `string`  |             |
| `includePresence` | No       | `boolean` |             |
| `limit`           | No       | `number`  |             |

Result: [WorkspacePage](protocol.md#workspacepage).

## workspaces.visit

```ts
import { Method } from 'nexa-protocol/gateway/Method.js';
import type { ParamsOf, ResultOf } from 'nexa-protocol/gateway/ProtocolTypes.js';

const params: ParamsOf<typeof Method.WorkspacesVisit> = {
    id: 'YOUR_ID',
};
const result: ResultOf<typeof Method.WorkspacesVisit> = await client.call(
    Method.WorkspacesVisit,
    params,
);
```

Parameters: [IdParams](protocol.md#idparams).

| Field | Required | Type     | Description |
| ----- | -------- | -------- | ----------- |
| `id`  | Yes      | `string` |             |

Result: [OkResult](protocol.md#okresult).

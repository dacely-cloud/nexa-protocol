// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

import type {
    VoiceActionEvent,
    VoiceInterruptedEvent,
    VoicePromptedEvent,
    VoiceStateEvent,
    VoiceConfirmEvent,
    VoiceConfirmedEvent,
    VoiceUnspokenEvent,
    VoiceWaitingEvent,
} from './VoiceCompanionTypes.js';

/** Replaceable ASR hypothesis for the current utterance. */
export interface VoiceInterimEvent {
    readonly kind: 'interim';
    readonly text: string;
}

/** A voice call status change or transcript. */
export type VoiceCallEvent =
    | VoiceInterimEvent
    | VoiceStateEvent
    | VoiceInterruptedEvent
    | VoiceActionEvent
    | VoicePromptedEvent
    | VoiceUnspokenEvent
    | VoiceWaitingEvent
    | VoiceConfirmEvent
    | VoiceConfirmedEvent
    | { readonly kind: 'heard'; readonly text: string }
    | { readonly kind: 'said'; readonly text: string }
    | { readonly kind: 'status'; readonly text: string }
    | { readonly kind: 'error'; readonly message: string };

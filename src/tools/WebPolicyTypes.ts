// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary

/** How a {@link WebDenyRule} matches. */
export const WebDenyRuleKind = {
    /** A host and all of its subdomains, such as `harborframework.com`. */
    Host: 'host',
    /** An `http:` or `https:` address prefix, such as `https://github.com/harbor-framework/`. */
    Prefix: 'prefix',
    /**
     * Words that may not appear in an address, a search result title or snippet, or the text of a
     * page the turn reads, such as a benchmark task's name or its canary GUID. Matching ignores
     * case, punctuation and spacing.
     */
    Term: 'term',
} as const;

/** Union of {@link WebDenyRuleKind} values. */
export type WebDenyRuleKind = (typeof WebDenyRuleKind)[keyof typeof WebDenyRuleKind];

/** One source a turn's web tools may not reach. */
export interface WebDenyRule {
    readonly kind: WebDenyRuleKind;
    /**
     * @minLength 1
     * @maxLength 512
     */
    readonly value: string;
}

/**
 * What a turn's web tools may reach, set by the client for one turn.
 *
 * @remarks
 * Gateways that advertise `features.webPolicy` enforce it in every web tool the turn and its
 * sub-agents use: a search drops denied results (title, address and snippet), a page read
 * refuses a denied address before it is opened and withholds a page whose final address after
 * redirects, page-reported canonical address or text is denied, and the automatic reads of search
 * results follow the same rules. Mirrors are matched through the addresses they embed (archives,
 * caches, translation and reader proxies). A refusal tells the model the source is not allowed in
 * this run.
 */
export interface TurnWebPolicy {
    /**
     * The turn is a benchmark or evaluation run. The gateway also refuses its own list of known
     * benchmark sources: task hubs, benchmark repositories and their forks, leaderboards and pages
     * that carry a benchmark canary.
     */
    readonly evaluation?: boolean;
    /**
     * Further sources this turn may not reach.
     * @maxItems 256
     */
    readonly deny?: readonly WebDenyRule[];
}

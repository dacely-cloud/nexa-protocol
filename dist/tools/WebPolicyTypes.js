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
};

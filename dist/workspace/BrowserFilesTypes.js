// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/** Locations choose a server-resolved account root, never a host path or machine ID. */
export const BrowserFilesLocation = { Account: 'account', Vm: 'vm' };
/** Bounded so the encoded payload and path fit one isolated filesystem request. */
export const browserFilesCreateBytes = 131072;

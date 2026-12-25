// SPDX-FileCopyrightText: 2026 Dacely <business@dacely.com>
// SPDX-License-Identifier: LicenseRef-Proprietary
/** Locations choose a server-resolved account root, never a host path or machine ID. */
export const BrowserFilesLocation = { Account: 'account', Vm: 'vm' };
/** How far the removal of a folder is that was taken out of its place already. */
export const BrowserFilesRemovalState = {
    /** Its entries are being deleted. */
    Running: 'running',
    /** Some entries could not be deleted; they wait until somebody puts them back. */
    Stuck: 'stuck',
};

// The ratified offer ladder lives next to the routing engine that selects from
// it (src/lib/offerRouting.ts), because the Node test runner cannot resolve an
// extensionless runtime import between TS modules. This file is the import path
// the pages use; there is still exactly one definition.

export * from '../lib/offerRouting.ts';

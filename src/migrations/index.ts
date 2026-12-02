import * as migration_20261129_145051_initial from './20261129_145051_initial';
import * as migration_20261202_083226_sync_store_schema from './20261202_083226_sync_store_schema';

export const migrations = [
  {
    up: migration_20261129_145051_initial.up,
    down: migration_20261129_145051_initial.down,
    name: '20261129_145051_initial',
  },
  {
    up: migration_20261202_083226_sync_store_schema.up,
    down: migration_20261202_083226_sync_store_schema.down,
    name: '20261202_083226_sync_store_schema'
  },
];

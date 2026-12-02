import * as migration_20261202_091651_uuidv7_baseline from './20261202_091651_uuidv7_baseline';

export const migrations = [
  {
    up: migration_20261202_091651_uuidv7_baseline.up,
    down: migration_20261202_091651_uuidv7_baseline.down,
    name: '20261202_091651_uuidv7_baseline'
  },
];

import * as migration_20261202_091651_uuidv7_baseline from './20261202_091651_uuidv7_baseline';
import * as migration_20261203_050925_users_api_key from './20261203_050925_users_api_key';

export const migrations = [
  {
    up: migration_20261202_091651_uuidv7_baseline.up,
    down: migration_20261202_091651_uuidv7_baseline.down,
    name: '20261202_091651_uuidv7_baseline',
  },
  {
    up: migration_20261203_050925_users_api_key.up,
    down: migration_20261203_050925_users_api_key.down,
    name: '20261203_050925_users_api_key'
  },
];

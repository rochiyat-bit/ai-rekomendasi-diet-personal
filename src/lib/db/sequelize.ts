import { Sequelize } from 'sequelize';
import config from '@/config/database';

const env = (process.env.NODE_ENV || 'development') as 'development' | 'test' | 'production';
const dbConfig = config[env];

let sequelize: Sequelize;

if (env === 'production' && 'use_env_variable' in dbConfig) {
  const databaseUrl = process.env[dbConfig.use_env_variable];
  if (!databaseUrl) {
    throw new Error(`Environment variable ${dbConfig.use_env_variable} is not set`);
  }
  sequelize = new Sequelize(databaseUrl, {
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
    dialectOptions: dbConfig.dialectOptions,
  });
} else if ('username' in dbConfig) {
  sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    {
      host: dbConfig.host,
      port: dbConfig.port,
      dialect: dbConfig.dialect,
      logging: dbConfig.logging,
    }
  );
} else {
  throw new Error('Invalid database configuration');
}

// Test the connection
export async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection has been established successfully.');
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    return false;
  }
}

export default sequelize;

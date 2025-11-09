import { Sequelize } from 'sequelize';
import { parse } from 'pg-connection-string';

const getDatabaseConfig = () => {
  if (process.env.DATABASE_URL) {
    const config = parse(process.env.DATABASE_URL);
    return {
      database: config.database!,
      username: config.user!,
      password: config.password!,
      host: config.host!,
      port: Number(config.port) || 5432,
      dialect: 'postgres' as const,
      dialectOptions: {
        ssl: process.env.NODE_ENV === 'production' ? {
          require: true,
          rejectUnauthorized: false
        } : false
      },
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    };
  }

  return {
    database: 'kata_mutiara_db',
    username: 'postgres',
    password: 'postgres',
    host: 'localhost',
    port: 5432,
    dialect: 'postgres' as const,
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  };
};

const config = getDatabaseConfig();

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    port: config.port,
    dialect: config.dialect,
    dialectOptions: config.dialectOptions,
    logging: config.logging,
    pool: config.pool,
  }
);

export default sequelize;

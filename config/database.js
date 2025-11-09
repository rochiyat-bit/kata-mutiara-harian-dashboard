require('dotenv').config({ path: '.env.local' });

const { parse } = require('pg-connection-string');

const getDatabaseConfig = () => {
  if (process.env.DATABASE_URL) {
    const config = parse(process.env.DATABASE_URL);
    return {
      username: config.user,
      password: config.password,
      database: config.database,
      host: config.host,
      port: config.port,
      dialect: 'postgres',
      dialectOptions: {
        ssl: process.env.NODE_ENV === 'production' ? {
          require: true,
          rejectUnauthorized: false
        } : false
      },
      logging: process.env.NODE_ENV === 'development' ? console.log : false,
    };
  }

  return {
    username: 'postgres',
    password: 'postgres',
    database: 'kata_mutiara_db',
    host: 'localhost',
    port: 5432,
    dialect: 'postgres',
    logging: false,
  };
};

const config = getDatabaseConfig();

module.exports = {
  development: config,
  test: config,
  production: config,
};

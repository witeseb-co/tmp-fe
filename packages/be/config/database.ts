import path from 'path';
import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Database => {
  const client = env('DATABASE_CLIENT', 'sqlite');

  // Managed Postgres (e.g. DigitalOcean) appends `?sslmode=require`, which newer
  // pg versions treat as `verify-full` and reject the provider's self-signed
  // cert chain — overriding our explicit ssl options. Strip it so the `ssl`
  // config below (rejectUnauthorized) actually takes effect.
  const rawDatabaseUrl = env('DATABASE_URL');
  // Whether the URL itself asked for TLS. If so we must NOT downgrade to a
  // plaintext connection when stripping sslmode — keep TLS on regardless of
  // DATABASE_SSL, just with the operator-controlled verification level below.
  const urlRequestedSsl =
    !!rawDatabaseUrl &&
    /[?&]sslmode=(require|prefer|verify-[a-z]+)/i.test(rawDatabaseUrl);
  const databaseUrl = rawDatabaseUrl
    ? rawDatabaseUrl
        .replace(/([?&])sslmode=[^&]*/gi, '$1')
        .replace(/[?&]+$/g, '')
        .replace(/\?&/, '?')
        .replace(/&&+/g, '&')
    : undefined;
  const postgresSsl = (env.bool('DATABASE_SSL', false) || urlRequestedSsl) && {
    key: env('DATABASE_SSL_KEY', undefined),
    cert: env('DATABASE_SSL_CERT', undefined),
    ca: env('DATABASE_SSL_CA', undefined),
    capath: env('DATABASE_SSL_CAPATH', undefined),
    cipher: env('DATABASE_SSL_CIPHER', undefined),
    rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', true),
  };

  const connections = {
    mysql: {
      connection: {
        host: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 3306),
        database: env('DATABASE_NAME', 'strapi'),
        user: env('DATABASE_USERNAME', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),
        ssl: env.bool('DATABASE_SSL', false) && {
          key: env('DATABASE_SSL_KEY', undefined),
          cert: env('DATABASE_SSL_CERT', undefined),
          ca: env('DATABASE_SSL_CA', undefined),
          capath: env('DATABASE_SSL_CAPATH', undefined),
          cipher: env('DATABASE_SSL_CIPHER', undefined),
          rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', true),
        },
      },
      pool: { min: env.int('DATABASE_POOL_MIN', 2), max: env.int('DATABASE_POOL_MAX', 10) },
    },
    postgres: {
      connection: {
        connectionString: databaseUrl,
        host: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 5432),
        database: env('DATABASE_NAME', 'strapi'),
        user: env('DATABASE_USERNAME', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),
        ssl: postgresSsl,
        schema: env('DATABASE_SCHEMA', 'public'),
      },
      pool: { min: env.int('DATABASE_POOL_MIN', 2), max: env.int('DATABASE_POOL_MAX', 10) },
    },
    sqlite: {
      connection: {
        filename: path.join(__dirname, '..', '..', env('DATABASE_FILENAME', '.tmp/data.db')),
      },
      useNullAsDefault: true,
    },
  };

  return {
    connection: {
      client,
      ...connections[client],
      acquireConnectionTimeout: env.int('DATABASE_CONNECTION_TIMEOUT', 60000),
    },
  };
};

export default config;

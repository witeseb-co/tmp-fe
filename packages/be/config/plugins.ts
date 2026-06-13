import type { Core } from '@strapi/strapi';

/**
 * Media uploads go to a DigitalOcean Space (S3-compatible) so they survive
 * App Platform redeploys. Falls back to local filesystem when SPACE_BUCKET
 * is unset (e.g. a bare local dev without credentials).
 */
const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => {
  if (!env('SPACE_BUCKET')) return {};

  return {
    upload: {
      config: {
        provider: 'aws-s3',
        providerOptions: {
          // Public base URL for serving files. Use the CDN endpoint if enabled,
          // otherwise the origin endpoint. Lets next/image load a stable host.
          baseUrl: env('SPACE_CDN_URL'),
          rootPath: env('SPACE_ROOT_PATH'), // e.g. "tmp"
          s3Options: {
            credentials: {
              accessKeyId: env('SPACE_ACCESS_KEY_ID'),
              secretAccessKey: env('SPACE_SECRET_ACCESS_KEY'),
            },
            endpoint: env('SPACE_ENDPOINT'), // https://sgp1.digitaloceanspaces.com
            region: env('SPACE_REGION', 'sgp1'),
            params: {
              ACL: env('SPACE_ACL', 'public-read'),
              Bucket: env('SPACE_BUCKET'),
            },
          },
        },
        actionOptions: {
          upload: {},
          uploadStream: {},
          delete: {},
        },
      },
    },
  };
};

export default config;

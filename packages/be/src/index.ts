import type { Core } from '@strapi/strapi';
import { seedNews } from './seed/seed-news';

/**
 * Grant the public role read access (find + findOne) to a list of action UIDs.
 */
const grantPublicPermissions = async (
  strapi: Core.Strapi,
  actions: string[]
) => {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) return;

  await Promise.all(
    actions.map(async (action) => {
      const existing = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action, role: publicRole.id } });

      if (!existing) {
        await strapi
          .query('plugin::users-permissions.permission')
          .create({ data: { action, role: publicRole.id } });
      }
    })
  );
};

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // Public read access for news articles consumed by the Next.js frontend.
    await grantPublicPermissions(strapi, [
      'api::article.article.find',
      'api::article.article.findOne',
    ]);

    // Idempotent: seeds the legacy news content on first run only.
    await seedNews(strapi);
  },
};

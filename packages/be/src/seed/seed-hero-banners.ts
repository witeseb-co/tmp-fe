import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

const HERO_BANNER_UID = 'api::hero-banner.hero-banner';

/**
 * Idempotent seed: if the Hero Banner collection is empty, upload the legacy
 * home hero images (banner-1..6.jpg) and create an ordered banner for each.
 * Mirrors seedNews. Runs from bootstrap on startup.
 */
export async function seedHeroBanners(strapi: Core.Strapi) {
  const existing = await strapi.db.query(HERO_BANNER_UID).count();
  if (existing > 0) {
    strapi.log.info(
      `[seed:hero] ${existing} hero banners already exist — skipping seed`
    );
    return;
  }

  // packages/be is the cwd in dev; images live in packages/fe/public/images/home.
  const imagesRoot = path.join(
    process.cwd(),
    '..',
    'fe',
    'public',
    'images',
    'home'
  );

  let created = 0;
  for (let i = 1; i <= 6; i += 1) {
    const file = `banner-${i}.jpg`;
    const absImage = path.join(imagesRoot, file);
    let imageId: number | undefined;

    if (fs.existsSync(absImage)) {
      const stats = fs.statSync(absImage);
      const uploaded = await strapi
        .plugin('upload')
        .service('upload')
        .upload({
          data: {},
          files: {
            filepath: absImage,
            originalFilename: file,
            mimetype: 'image/jpeg',
            size: stats.size,
          },
        });
      imageId = uploaded?.[0]?.id;
    } else {
      strapi.log.warn(`[seed:hero] image not found: ${absImage}`);
    }

    await strapi.documents(HERO_BANNER_UID).create({
      data: {
        alt: `hero banner ${i}`,
        order: i - 1,
        image: imageId,
      },
    });
    created += 1;
  }

  strapi.log.info(`[seed:hero] created ${created} hero banners`);
}

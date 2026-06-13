import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';
import { newsSeed } from './news-data';

const ARTICLE_UID = 'api::article.article';

/**
 * Idempotent seed: if the Article collection is empty, upload each legacy news
 * image and create the matching article. Runs from bootstrap on startup.
 */
export async function seedNews(strapi: Core.Strapi) {
  const existing = await strapi.db.query(ARTICLE_UID).count();
  if (existing > 0) {
    strapi.log.info(`[seed:news] ${existing} articles already exist — skipping seed`);
    return;
  }

  // packages/be is the cwd in dev; images live in packages/fe/public/images/news.
  const imagesRoot = path.join(
    process.cwd(),
    '..',
    'fe',
    'public',
    'images',
    'news'
  );

  let created = 0;
  for (const item of newsSeed) {
    const absImage = path.join(imagesRoot, item.imageFile);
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
            originalFilename: path.basename(absImage),
            mimetype: 'image/jpeg',
            size: stats.size,
          },
        });
      imageId = uploaded?.[0]?.id;
    } else {
      strapi.log.warn(`[seed:news] image not found: ${absImage}`);
    }

    await strapi.documents(ARTICLE_UID).create({
      data: {
        title: item.title,
        slug: item.slug,
        category: item.category,
        order: item.order,
        image: imageId,
      },
    });
    created += 1;
  }

  strapi.log.info(`[seed:news] created ${created} articles`);
}

export default {
  /**
   * Cron job to publish scheduled posts.
   * Runs every minute.
   */
  '*/1 * * * *': async ({ strapi }) => {
    // Fetch drafts that are scheduled to be published
    // We look for posts where:
    // 1. publishedAt is null (it's a draft)
    // 2. publish_date is less than or equal to now
    const drafts = await strapi.entityService.findMany('api::blog.blog', {
      filters: {
        publishedAt: {
          $null: true,
        },
        publish_date: {
          $lte: new Date(),
        },
      },
    });

    // Publish them
    // strapi.entityService.findMany returns an array if there are matches, or empty array.
    if (drafts && drafts.length > 0) {
      for (const draft of drafts) {
        await strapi.entityService.update('api::blog.blog', draft.id, {
          data: {
            publishedAt: new Date(),
          },
        });
        strapi.log.info(`Published scheduled blog post: ${draft.title} (ID: ${draft.id})`);
      }
    }
  },
};

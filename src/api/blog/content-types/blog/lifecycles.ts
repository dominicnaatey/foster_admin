export default {
  beforeCreate(event) {
    const { data } = event.params;
    if (!data.publish_date) {
      data.publish_date = new Date();
    }
  },
};

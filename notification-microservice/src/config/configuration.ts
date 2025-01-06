export const getConfiguration = () => ({
  port: parseInt(process.env.PORT, 10) ?? 3000,
  api: {
    name: process.env.API_NAME,
    version: process.env.API_VERSION,
  },
  web: {
    url: process.env.WEB_URL,
  },
  providers: {
    rabbit: {
      url: process.env.RABBITMQ_URL,
      notificationQueue: process.env.RABBITMQ_NOTIFICATION_QUEUE,
    },
  },
});

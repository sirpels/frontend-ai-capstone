export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },

  scheduled(controller) {
    console.log("Simulated scheduled event", {
      cron: controller.cron,
      scheduledTime: new Date(controller.scheduledTime).toISOString(),
    });
  },
};

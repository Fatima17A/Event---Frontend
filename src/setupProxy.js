const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "https://event-backend-a8up.vercel.app",
      changeOrigin: true,
      secure: false,
    })
  );
};

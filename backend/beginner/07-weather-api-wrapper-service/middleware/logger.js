export const logger = (req, res, next) => {
  console.log(
    `${req.method} ${req.url} request received at ${new Date().toISOString()}`,
  );
  next();
};

export const responseTimeLogger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`the ${req.method} ${req.url} request took ${duration}ms`);
  });
  next();
};

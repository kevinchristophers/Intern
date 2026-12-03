const logger = (req, res, next) => {
    console.log("LOGGER MIDDLEWARE EXECUTED");
    console.log("Request Method:", req.method);
    console.log("Request URL:", req.orginalUrl);
    next();
};
console.log("Logger MiddleWare Loaded");
export default logger;
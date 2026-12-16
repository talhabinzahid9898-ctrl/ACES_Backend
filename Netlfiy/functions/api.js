const serverless = require("serverless-http");
const app = require("../../app");
const { connectDB } = require("../../Config/db");

const run = serverless(app);
let dbReady;

module.exports.handler = async (event, context) => {
    context.callbackWaitsForEmptyEventLoop = false;
    event.path = event.path.replace(/^\/\.netlify\/functions\/api/, "/api");

    dbReady = dbReady || connectDB().catch(err => {
        dbReady = null;
        throw err;
    });
    await dbReady;

    return run(event, context);
};

module.exports.handler = async () => {
    const names = ["DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_DATABASE"];
    const result = {};

    names.forEach(name => {
        result[name] = process.env[name] ? "set" : "MISSING";
    });

    const host = process.env.DB_HOST || "";
    result.hostLooksLocal = /localhost|127\.0\.0\.1/.test(host);

    return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result)
    };
};
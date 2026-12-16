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
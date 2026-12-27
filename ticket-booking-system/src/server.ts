import app from "./app.ts";
import "dotenv/config";

const PORT = 3000;



const startServer = async () => {
    try {
        await app.listen({
            port: PORT,
            host: "0.0.0.0"
        });
    }
    catch (error) {
        app.log.error(error);
        process.exit(1);
    }
}
startServer();
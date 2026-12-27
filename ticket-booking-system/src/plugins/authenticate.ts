import fp from "fastify-plugin";
import type{ FastifyReply, FastifyRequest } from "fastify";


const authenticatePlugin = fp(async (app) => {
    app.decorate("authenticate", async (request: FastifyRequest, reply: FastifyReply) => {
        try {
            await request.jwtVerify();
        }
        catch (error) {
            return reply.status(401).send({ message: "Unauthorized" });
        }
    }
    );
}
)

export default authenticatePlugin;
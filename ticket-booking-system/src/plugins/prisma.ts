import fp from "fastify-plugin";
import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient} from "../../generated/prisma/client.ts";

const prismaPlugin = fp(async(app)=>{
    const adapter = new PrismaPg({
        connectionString: process.env.DATABASE_URL
    });

    const prisma = new PrismaClient({
        adapter
    });

    await prisma.$connect();

    app.decorate("prisma", prisma);
    app.log.info("Prisma plugin registered successfully");


    app.addHook("onClose", async()=>{
        await prisma.$disconnect();
    })
})
export default prismaPlugin;
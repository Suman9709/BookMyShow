import fp from 'fastify-plugin';
import jwt from '@fastify/jwt';
import cookie from '@fastify/cookie'



const authPlugin = fp(async(app)=>{
    await app.register(cookie);

    await app.register(jwt, {
        secret: process.env.JWT_SECRET!,
        cookie:{
            cookieName:"access_token",
            signed:false
        }
    });
});

export default authPlugin;

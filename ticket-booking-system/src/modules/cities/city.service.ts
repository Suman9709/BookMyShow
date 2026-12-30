import type{FastifyInstance} from "fastify";


export const createCity = async (app:FastifyInstance, data:{name:string, state:string})=>{
    return app.prisma.city.create({
        data:{
            name:data.name.trim(),
            state:data.state.trim()
        }
    });
}


export const getAllCities = async(app:FastifyInstance)=>{
    return app.prisma.city.findMany({
        orderBy:{name:"asc"}
    })
}


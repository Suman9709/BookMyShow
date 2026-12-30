import type{ FastifyInstance } from "fastify";

import{addCity, listAllCities} from "./city.controller.ts";
import type{CityBody} from "./city.controller.ts";


async function cityRoutes(app:FastifyInstance){
    app.get("/cities", listAllCities);

    app.post<{Body:CityBody}>("/admin/cities",{
        preHandler: [app.authenticate, app.authorizeAdmin],
        schema:{
        body:{
            type:"object",
            required:["name","state"],
            properties:{
                name:{
                    type:"string",
                    maxLength:100,
                    pattern:"\\S"
                },
                state:{
                    type:"string",
                    maxLength:100,
                    pattern:"\\S"
                }
            }
        }
        }
    },addCity);
}


export default cityRoutes;
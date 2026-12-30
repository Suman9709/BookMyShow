import type { FastifyRequest, FastifyReply } from "fastify";
import { Prisma } from '../../../generated/prisma/client.ts'

import { createCity, getAllCities } from "./city.service.ts";

export interface CityBody {
    name: string,
    state: string
}

export const addCity = async (request: FastifyRequest<{ Body: CityBody }>, reply: FastifyReply) => {
    try {
        const city = await createCity(request.server, request.body);

        return reply.status(201).send({
            message: "City added successfully",
            city
        })
    }

    catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return reply.status(409).send({
                message: "City already exists with this name and state"
            });
        }
        request.log.error(error);
        return reply.status(500).send({
            message: "Internal Server Error"
        });
    }
}



export const listAllCities = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const city = await getAllCities(request.server);
        return reply.status(200).send({ cities: city });
    }
    catch (error) {
        request.log.error(error);
        return reply.status(500).send({
            message: "Internal Server Error"
        });
    }
}
import type { FastifyInstance } from "fastify";

export interface CreateCityData {
    name: string;
    state: string;
}

export const createCity = async (app: FastifyInstance, data: CreateCityData) => {
    return app.prisma.city.create({
        data: {
            name: data.name.trim(),
            state: data.state.trim(),
        },
    });
};

export const getAllCities = async (app: FastifyInstance) => {
    return app.prisma.city.findMany({
        orderBy: [{ name: "asc" }, { state: "asc" }, { id: "asc" }],
        include: {
            _count: { select: { cinemaHalls: true } },
        },
    });
};

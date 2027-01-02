import type { FastifyInstance } from "fastify";

export interface CreateCinemaHallData {
    name: string;
    address: string;
    cityId: number;
}

export interface UpdateCinemaHallData {
    name?: string;
    address?: string;
    cityId?: number;
}

export const createCinemaHall = async (
    app: FastifyInstance,
    data: CreateCinemaHallData,
) => {
    return app.prisma.cinemaHall.create({
        data: {
            name: data.name.trim(),
            address: data.address.trim(),
            cityId: data.cityId,
        },
        include: {
            city: { select: { id: true, name: true, state: true } },
        },
    });
};

export const getAllCinemaHalls = async (app: FastifyInstance) => {
    return app.prisma.cinemaHall.findMany({
        orderBy: [{ name: "asc" }, { id: "asc" }],
        include: {
            city: { select: { id: true, name: true, state: true } },
            _count: { select: { screens: true } },
        },
    });
};

export const updateCinemaHall = async (
    app: FastifyInstance,
    id: number,
    data: UpdateCinemaHallData,
) => {
    return app.prisma.cinemaHall.update({
        where: { id },
        data: {
            ...(data.name !== undefined && { name: data.name.trim() }),
            ...(data.address !== undefined && { address: data.address.trim() }),
            ...(data.cityId !== undefined && { cityId: data.cityId }),
        },
        include: {
            city: { select: { id: true, name: true, state: true } },
        },
    });
};

export const deleteCinemaHall = async (app: FastifyInstance, id: number) => {
    return app.prisma.cinemaHall.delete({
        where: { id },
        select: { id: true, name: true, address: true, cityId: true },
    });
};

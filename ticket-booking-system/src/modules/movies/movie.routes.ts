
import type{ FastifyInstance } from "fastify";
import  movieController from './movie.controller.ts';


const movieRoutes = async(app:FastifyInstance)=>{
    app.post("/add-movie", movieController.createMovie);
    app.get("/all-movie", movieController.getAllMovie);
    app.get("/movie/:id", {
        schema:{
            params:{
                type:"object",
                properties:{
                    id:{type:"integer"}
                },
                required:["id"]
            }
        }
    },movieController.getMoviebyId);
}

export default movieRoutes;
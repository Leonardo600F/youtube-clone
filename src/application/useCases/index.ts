import { UsersRepository } from "../../infrastructure/repositories/usersRepository";
import { VideosRepository } from "../../infrastructure/repositories/videosRepository";
import { CreateUserUseCase } from "./CreateUserUseCase";
import { SignInUseCase } from "./SignInUseCase";
import { GetUserUseCase } from "./GetUserUseCase";
import { GetVideosUseCase } from "./GetVideosUseCase";
import { CreateVideoUseCase } from "./CreateVideoUseCase";
import { DeleteVideosUseCase } from "./DeleteVideoUseCase";

const usersRepository = new UsersRepository();
const videosRepository = new VideosRepository();

export const signInUseCase = new SignInUseCase(usersRepository);
export const createUserUseCase = new CreateUserUseCase(usersRepository);
export const getUserUseCase = new GetUserUseCase(usersRepository);
export const getVideosUseCase = new GetVideosUseCase(videosRepository);
export const createVideoUseCase = new CreateVideoUseCase(videosRepository);
export const deleteVideoUseCase = new DeleteVideosUseCase(videosRepository);
import type { User } from "../../domain/entities/User";

export interface InterfaceUsersRepository {

    signIn(
        email: string,
        password: string
    ): Promise<{ token: string }>;

    createUser(
        name: string,
        surname: string,
        email: string,
        nickname: string,
        password: string
    ): Promise<{ message: string }>;

    getUser(token: string): Promise<User | null>;
}
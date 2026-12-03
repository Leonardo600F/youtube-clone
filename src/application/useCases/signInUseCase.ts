import type { InterfaceUsersRepository } from "../repositories/InterfaceUsersRepository";

export class SignInUseCase {
    constructor(private usersRepository: InterfaceUsersRepository) { }

    async execute(
        email: string,
        password: string
    ): Promise<{ token: string }> {
        return this.usersRepository.signIn(email, password);
    }
}
import { User } from "../../generated/prisma/client";
import { UserRepository } from "../repositories/user.repository";

export class UserService {
  private repo = new UserRepository();

  async getUsers() {
    return this.repo.getAll();
  }

  async getUser(id: number) {
    return this.repo.getById(id);
  }

  async createUser(data: any) {
    const user = data as User;
    return this.repo.create(user);
  }
}

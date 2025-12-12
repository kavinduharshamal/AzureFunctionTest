import { UserService } from "../services/user.service";

export class UserController {
  private service = new UserService();

  async list(req: any) {
    return await this.service.getUsers();
  }

  async get(req: any) {
    const id = Number(req.params.id);
    if (!id || isNaN(id)) {
      throw new Error("Invalid user ID");
    }
    return await this.service.getUser(id);
  }

  async create(data: any) {
    if (!data.email) {
      throw new Error("Email is required");
    }
    return await this.service.createUser(data);
  }
}

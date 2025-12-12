import prisma from "../lib/prisma";

export class UserRepository {
  async getAll() {
    return prisma.user.findMany();
  }

  async getById(id: number) {
    return prisma.user.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.user.create({ data });
  }
}

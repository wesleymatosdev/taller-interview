import { getUsers } from "./repository";

export const resolvers = {
  Query: {
    getUser: async (_: unknown, { id }: { id: string }) => {
      // TODO: implement
      const users = await getUsers();

      const user = users.find(user => user.id === id)

      return user;
    },
    listUsers: async (_: unknown, { limit }: { limit?: number }) => {
      const users = await getUsers();

      if (!limit) limit = users.length;

      // TODO: implement
      return users.slice(0, limit);
    },
  },
};

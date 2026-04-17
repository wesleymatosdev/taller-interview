import { User } from "./types";

const USERS: User[] = [
  {
    id: '1',
    name: "John Doe",
    email: "email@email.com",
    age: 26
  }
]

export const getUsers = async () => {
  return USERS;
};
import { User } from "./types";

const USERS: User[] = [
  {
    id: "1f2d3a44-11b1-4a3c-a9d8-8f41ec1d9001",
    name: "Maya Chen",
    email: "maya.chen@example.com",
    age: 29
  },
  {
    id: "2c4e6f88-22c2-4c6d-b3a7-9b52bc2ea002",
    name: "Lucas Martinez",
    email: "lucas.martinez@example.com",
    age: 34
  },
  {
    id: "3b7a9d12-33d3-42ef-c6f4-0c63ad3fb003",
    name: "Aisha Khan",
    email: "aisha.khan@example.com",
    age: 25
  },
  {
    id: "4a8c0e56-44e4-4f98-d1e2-1d74ce4ac004",
    name: "Noah Johnson",
    email: "noah.johnson@example.com",
    age: 31
  },
  {
    id: "5d9f1b90-55f5-4b21-e5c9-2e85df5bd005",
    name: "Sofia Rossi",
    email: "sofia.rossi@example.com",
    age: 27
  },
  {
    id: "6e0a2c34-66a6-45c3-f8b6-3f96e06ce006",
    name: "Ethan Williams",
    email: "ethan.williams@example.com",
    age: 40
  },
  {
    id: "7f1b3d78-77b7-49d5-a2c3-4a07f17de007",
    name: "Priya Patel",
    email: "priya.patel@example.com",
    age: 36
  },
  {
    id: "8a2c4e12-88c8-4e67-b4d1-5b18a28ef008",
    name: "Daniel Kim",
    email: "daniel.kim@example.com",
    age: 22
  }
]

export const getUsers = async () => {
  return USERS;
};
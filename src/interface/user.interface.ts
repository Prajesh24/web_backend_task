import { User } from "../types/user.type";

export interface UserInterface {
  getAllUsers(): User[];
  createUser(user: User): User;
  findUserIndex(id: String): number;
  updateUser(id:String, user: User): User;
  deleteUser(id: String): User;
  getUserById?(id: String): User;
}

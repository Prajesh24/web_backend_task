import {User} from "../types/user.type"
import { UserInterface } from "../interface/user.interface";
import { any } from "zod";

let users: any[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];


export class UserRepository implements UserInterface{
    getAllUsers(): User[] {
       return users;
    }
    createUser(user: User): User {
        users.push(user)
        return user;
    }
    findUserIndex(id: String): number {
        const index = users.findIndex(u=> u.id == id)
        return index
    }
    updateUser(id:String, user: User): User {
        const index=this.findUserIndex(id)
        users[index] = user;
        return user;
    }

    deleteUser(id: String): User {
        const index=this.findUserIndex(id)
        const deletedUser= users[index]

        users.splice(index,1)
        return deletedUser;
       
    }
    getUserById?(id: String): User {
       return users.find(user=>user.id===id)
    }

}

import type { User } from "../interfaces/user";

const URL = "https://jsonplaceholder.typicode.com/users"

export class UserService {
  async getAll(): Promise<User[]> {
    const res = await fetch(URL);
    return await res.json();
  }
}

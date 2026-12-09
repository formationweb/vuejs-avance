import axios from "axios";
import type { User } from "../interfaces/user";

const URL = import.meta.env.VITE_BASE_URL + "/users"

export class UserService {
  async getAll(): Promise<User[]> {
    const res = await axios.get(URL);
    return res.data
  }
}

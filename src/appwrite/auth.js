import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.account = new Account(this.client);
  }

  // Create Account
  async createAccount({ email, password, name }) {
    const user = await this.account.create(ID.unique(), email, password, name);
    return user;
  }

  // Login
  async login({ email, password }) {
    return await this.account.createEmailPasswordSession(email, password);
  }

  // Get Current User
  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      return null; // <- IMPORTANT FIX
    }
  }

  // Logout
  async logout() {
    await this.account.deleteSessions();
  }
}

const authService = new AuthService();
export default authService;


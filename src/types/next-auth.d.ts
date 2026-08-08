import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      role?: string;
      stripePlan?: string | null;
      stripeStatus?: string | null;
    } & DefaultSession["user"];
  }
}

import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { compare } from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import type { Session } from "next-auth";
import type { AuthOptions as NextAuthOptions } from "next-auth";
import prisma from "./prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user?.hashedPassword) {
          return null;
        }

        const isValid = await compare(credentials.password, user.hashedPassword);
        if (!isValid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }: { token: any; user?: any }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.stripePlan = user.stripePlan;
        token.stripeStatus = user.stripeStatus;
      }
      return token;
    },

    async session({ session, token, user }: { session: Session; token?: any; user?: any }) {
      const source = token ?? user ?? {};
      if (session.user) {
        session.user.id = source.id ?? source.sub ?? session.user.id;
        session.user.role = source.role ?? session.user.role;
        session.user.stripePlan = source.stripePlan ?? session.user.stripePlan;
        session.user.stripeStatus = source.stripeStatus ?? session.user.stripeStatus;
      }
      return session;
    },
  },
  pages: {
    signIn: "/signin",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export type AuthOptions = typeof authOptions;

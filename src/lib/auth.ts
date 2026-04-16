import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { prisma } from "./db";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string;
    };
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: "read:user user:email repo",
        },
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!account || !profile) return false;

      const githubProfile = profile as {
        id: number;
        login: string;
        avatar_url: string;
        name?: string;
        bio?: string;
        email?: string;
      };

      await prisma.user.upsert({
        where: { githubId: githubProfile.id },
        create: {
          githubId: githubProfile.id,
          username: githubProfile.login,
          displayName: githubProfile.name ?? githubProfile.login,
          avatarUrl: githubProfile.avatar_url,
          email: githubProfile.email ?? user.email,
          bio: githubProfile.bio,
          accessToken: account.access_token!,
        },
        update: {
          username: githubProfile.login,
          displayName: githubProfile.name ?? githubProfile.login,
          avatarUrl: githubProfile.avatar_url,
          email: githubProfile.email ?? user.email,
          bio: githubProfile.bio,
          accessToken: account.access_token!,
        },
      });

      return true;
    },
    async session({ session, token }) {
      if (token.sub) {
        const dbUser = await prisma.user.findFirst({
          where: { githubId: parseInt(token.sub) },
        });
        if (dbUser) {
          session.user.id = dbUser.id;
          session.user.username = dbUser.username;
        }
      }
      return session;
    },
    async jwt({ token, profile }) {
      if (profile) {
        token.sub = String((profile as { id: number }).id);
      }
      return token;
    },
  },
  pages: {
    signIn: "/login",
  },
});

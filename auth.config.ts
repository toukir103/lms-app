import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

// ⚠️ এখানে Prisma import নেই — Edge Runtime safe
export const authConfig: NextAuthConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [Credentials({})], // শুধু placeholder
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isDashboard = nextUrl.pathname.startsWith("/dashboard");
      const isAdminPage = nextUrl.pathname.startsWith("/admin");
      const isAuthPage =
        nextUrl.pathname.startsWith("/login") ||
        nextUrl.pathname.startsWith("/register");

      if (!isLoggedIn && (isDashboard || isAdminPage)) return false;
      if (isLoggedIn && isAuthPage)
        return Response.redirect(new URL("/dashboard", nextUrl));
      if (isAdminPage && auth?.user?.role !== "ADMIN")
        return Response.redirect(new URL("/dashboard", nextUrl));

      return true;
    },
  },
};

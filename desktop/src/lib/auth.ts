import NextAuth from "next-auth";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import { createServerClient } from "@backend/supabase/server";
import type { User } from "@backend/types";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    MicrosoftEntraID({
      clientId: process.env.MICROSOFT_CLIENT_ID!,
      clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
      issuer: `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/v2.0`,
      authorization: {
        params: {
          scope: "openid profile email User.Read",
        },
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, profile }) {
      const email = user.email || profile?.email;
      if (!email || typeof email !== "string") return false;

      if (!email.endsWith("@utdallas.edu")) {
        return "/login?error=InvalidDomain";
      }

      const supabase = createServerClient();
      const { data: existingUser } = await supabase
        .from("users")
        .select("id, is_banned")
        .eq("email", email)
        .single();

      if (existingUser?.is_banned) {
        return "/banned";
      }

      if (!existingUser) {
        const displayName =
          user.name || profile?.name || email.split("@")[0];
        const avatarUrl = user.image || null;

        const { error } = await supabase.from("users").insert({
          id: user.id,
          email,
          display_name: displayName as string,
          avatar_url: avatarUrl,
        });

        if (error) {
          console.error("Failed to create user:", error);
          return false;
        }
      }

      return true;
    },

    async jwt({ token, user, profile }) {
      if (user) {
        token.email = user.email || profile?.email;
      }

      if (token.email) {
        const supabase = createServerClient();
        const { data } = await supabase
          .from("users")
          .select("id, is_admin, is_banned")
          .eq("email", token.email as string)
          .single();

        if (data) {
          token.userId = data.id;
          token.isAdmin = data.is_admin;
          token.isBanned = data.is_banned;
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId as string;
        (session as unknown as SessionWithExtras).isAdmin = token.isAdmin as boolean;
        (session as unknown as SessionWithExtras).isBanned = token.isBanned as boolean;
      }
      return session;
    },
  },
});

interface SessionWithExtras {
  user: { id: string; email: string; name?: string; image?: string };
  isAdmin: boolean;
  isBanned: boolean;
}

export type { SessionWithExtras };

export async function getUser(): Promise<User | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  const supabase = createServerClient();
  const { data } = await supabase
    .from("users")
    .select("*")
    .eq("id", session.user.id)
    .single();

  return data as User | null;
}

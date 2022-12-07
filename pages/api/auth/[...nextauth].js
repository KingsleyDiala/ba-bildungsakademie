import NextAuth from 'next-auth';
import CredentialsProvider from "next-auth/providers/credentials";
import { imageConfigDefault } from 'next/dist/shared/lib/image-config';


export const authOptions = {
  pages: {
    signIn: "/admin",
  },
  // Authentication provider
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. "Sign in with...")
      name: "Credentials",
      async authorize(credentials, req) {
        if (credentials.username === "kingsley" && credentials.password === 'kingsley') {
          return {
            name: 'Kingsley',
            email: 'diala@gmail.com',
            image: ''
          }
        }
        return null;
      },
    }),
  ],
};

export default NextAuth(authOptions);
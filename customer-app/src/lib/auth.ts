import Auth0Provider from 'next-auth/providers/auth0';
import type { NextAuthOptions } from 'next-auth';

export const authOptions: NextAuthOptions = {
    session: {
        strategy: 'jwt',
    },
    pages: {
        signIn: '/auth',
    },
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        Auth0Provider({
            clientId: process.env.AUTH0_CLIENT_ID!,
            clientSecret: process.env.AUTH0_CLIENT_SECRET!,
            issuer: process.env.AUTH0_ISSUER,
            token: {
                params: {
                    audience: process.env.AUTH0_AUDIENCE
                }
            },
            authorization: {
                params: {
                    audience: encodeURI(process.env.AUTH0_AUDIENCE!)
                }
            }       
        })    
    ],
    callbacks: {
        async jwt({token, account }) {
            // Persist the OAuth access_token to the token right after signin
            if (account) {
                token.access_token = account.access_token;
            }

            return token;
        },

        async session ({ session, token }) {
            if (token) {
                session.user = token;
              }
            //   console.log(session, 'SESSION')
              return session;
        },
    },
};
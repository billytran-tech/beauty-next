import Auth0Provider from 'next-auth/providers/auth0';
import type { NextAuthOptions } from 'next-auth';
import {stripe} from '@/lib/stripe';

function getAuth0Credentials() {
    const clientId = process.env.AUTH0_CLIENT_ID;
    const clientSecret = process.env.AUTH0_CLIENT_SECRET;
    const issuer =  process.env.AUTH0_ISSUER;
    const audience = process.env.AUTH0_AUDIENCE;


    if(!clientId || clientId.length === 0) {
        throw new Error('Missing AUTH0_CLIENT_ID');
    }
    if(!clientSecret || clientSecret.length === 0) {
        throw new Error('Missing AUTH0_CLIENT_SECRET');
    }
    if(!issuer || issuer.length === 0) {
        throw new Error('Missing AUTH0_ISSUER');
    }
    if(!audience || audience.length === 0) {
        throw new Error('Missing AUTH0_AUDIENCE');
    }

    return {clientId, clientSecret, issuer, audience};
}

function getAuthOptions() {
    const secret = process.env.NEXTAUTH_SECRET;

    if(!secret || secret.length === 0) {
        throw new Error('Missing NEXTAUTH_SECRET');
    }

    return {secret};
}

export const authOptions: NextAuthOptions = {
    session: {
        strategy: 'jwt',
    },
    pages: {
        signIn: '/auth',
    },
    secret: getAuthOptions().secret,
    providers: [
        Auth0Provider({
            clientId: getAuth0Credentials().clientId,
            clientSecret: getAuth0Credentials().clientSecret,
            issuer: getAuth0Credentials().issuer,
            token: {
                params: {
                    audience: getAuth0Credentials().audience
                }
            },
            authorization: {
                params: {
                    audience: encodeURI(getAuth0Credentials().audience)
                }
            }       
        })    
    ],
    callbacks: {
        async jwt({token, account }) {
            // Persist the OAuth access_token to the token right after signin
            if (account) {
                token.access_token = account.access_token;
                token.expiresAt = Math.floor(Date.now() / 1000 + 86400); // 1 day from now
            }

            if (token.expiresAt && typeof token.expiresAt === 'number') {
                if (Date.now() >= token.expiresAt * 1000) {
                    // TODO: Refresh token
                    return token;
                }
            }

            return token;
        },

        async session ({ session, token }) {
            if (token) {
                session.user = token;
            }
            
            if(session?.user?.stripeAccount) {
                return session;
            }

            let stripeAccount;
           

            try {
                const lets_try = await fetch(`${process.env.API_URL}/stripe/account/id`, {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${session.user.access_token}`
                    },
                }) 
                if (lets_try.ok) {
                    const stripeAccountId = await lets_try.json()
                    stripeAccount = await stripe.accounts.retrieve(stripeAccountId)
                }   
            } catch (err) {
                console.error('Could not retrieve stripe account for user', err);
                throw err;
            }
            session.user.stripeAccount = stripeAccount;
            return session;
        },
    },
};
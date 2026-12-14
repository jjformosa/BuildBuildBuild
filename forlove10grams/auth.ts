import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Line from 'next-auth/providers/line'
import { ObjectId } from 'mongodb'
import clientPromise from './lib/mongodb-client'
import { mongoAuthAdapter } from './lib/auth-mongodb-adapter'

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: mongoAuthAdapter(clientPromise),
  providers: [
    Google,
    Line({
      clientId: process.env.LINE_LOGIN_CHANNEL_ID!,
      clientSecret: process.env.LINE_LOGIN_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: 'database' },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    session({ session, user }) {
      session.user.role = user.role ?? 'customer'
      session.user.nicknameIsSet = user.nickname !== null && user.nickname !== undefined
      return session
    },
  },
  events: {
    async createUser({ user }) {
      const client = await clientPromise
      await client
        .db()
        .collection('users')
        .updateOne({ _id: new ObjectId(user.id) }, { $set: { role: 'customer' } })
    },
  },
})

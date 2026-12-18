import type {
  Adapter,
  AdapterAccount,
  AdapterSession,
  AdapterUser,
  VerificationToken,
} from 'next-auth/adapters'
import { ObjectId, type Document, type MongoClient, type WithId } from 'mongodb'

type AdapterRecord = { id?: string; userId?: string }

function toDocument(record: AdapterRecord | VerificationToken): Document {
  const { id, userId, ...fields } = record as AdapterRecord & Record<string, unknown>
  return {
    _id: id ? new ObjectId(id) : new ObjectId(),
    ...fields,
    ...(userId ? { userId: new ObjectId(userId) } : {}),
  }
}

function fromDocument<T>(document: WithId<Document>): T {
  const { _id, userId, ...fields } = document
  return {
    id: _id.toHexString(),
    ...fields,
    ...(userId !== undefined ? { userId: userId instanceof ObjectId ? userId.toHexString() : userId } : {}),
  } as T
}

export function mongoAuthAdapter(clientPromise: Promise<MongoClient>): Adapter {
  async function collections() {
    const db = (await clientPromise).db()
    return {
      users: db.collection('users'),
      accounts: db.collection('accounts'),
      sessions: db.collection('sessions'),
      verificationTokens: db.collection('verification_tokens'),
    }
  }

  return {
    async createUser(data) {
      const { users } = await collections()
      // Auth.js passes a UUID `id` for new users; it is not a valid ObjectId,
      // so drop it and let Mongo generate `_id`.
      const { id: _ignoredId, ...userData } = data
      const user: Document = { _id: new ObjectId(), ...userData }
      await users.insertOne(user)
      return fromDocument<AdapterUser>(user as WithId<Document>)
    },
    async getUser(id) {
      if (!ObjectId.isValid(id)) return null
      const { users } = await collections()
      const user = await users.findOne({ _id: new ObjectId(id) })
      return user ? fromDocument<AdapterUser>(user) : null
    },
    async getUserByEmail(email) {
      const { users } = await collections()
      const user = await users.findOne({ email })
      return user ? fromDocument<AdapterUser>(user) : null
    },
    async getUserByAccount(accountId) {
      const { users, accounts } = await collections()
      const account = await accounts.findOne(accountId)
      if (!account) return null
      const user = await users.findOne({ _id: new ObjectId(account.userId) })
      return user ? fromDocument<AdapterUser>(user) : null
    },
    async updateUser(data) {
      const { users } = await collections()
      const { _id, ...updates } = toDocument(data)
      const user = await users.findOneAndUpdate({ _id }, { $set: updates }, { returnDocument: 'after' })
      if (!user) throw new Error('Auth user not found')
      return fromDocument<AdapterUser>(user)
    },
    async deleteUser(id) {
      const { users, accounts, sessions } = await collections()
      const userId = new ObjectId(id)
      await Promise.all([
        accounts.deleteMany({ userId }),
        sessions.deleteMany({ userId }),
        users.deleteOne({ _id: userId }),
      ])
    },
    async linkAccount(data) {
      const { accounts } = await collections()
      const account = toDocument(data)
      await accounts.insertOne(account)
      return fromDocument<AdapterAccount>(account as WithId<Document>)
    },
    async unlinkAccount(accountId) {
      const { accounts } = await collections()
      const account = await accounts.findOneAndDelete(accountId)
      return account ? fromDocument<AdapterAccount>(account) : undefined
    },
    async getSessionAndUser(sessionToken) {
      const { users, sessions } = await collections()
      const session = await sessions.findOne({ sessionToken })
      if (!session) return null
      const user = await users.findOne({ _id: new ObjectId(session.userId) })
      if (!user) return null
      return {
        user: fromDocument<AdapterUser>(user),
        session: fromDocument<AdapterSession>(session),
      }
    },
    async createSession(data) {
      const { sessions } = await collections()
      const session = toDocument(data)
      await sessions.insertOne(session)
      return fromDocument<AdapterSession>(session as WithId<Document>)
    },
    async updateSession(data) {
      const { sessions } = await collections()
      const updates = toDocument(data)
      delete updates._id
      const session = await sessions.findOneAndUpdate(
        { sessionToken: data.sessionToken },
        { $set: updates },
        { returnDocument: 'after' }
      )
      return session ? fromDocument<AdapterSession>(session) : null
    },
    async deleteSession(sessionToken) {
      const { sessions } = await collections()
      const session = await sessions.findOneAndDelete({ sessionToken })
      return session ? fromDocument<AdapterSession>(session) : null
    },
    async createVerificationToken(data) {
      const { verificationTokens } = await collections()
      await verificationTokens.insertOne(toDocument(data))
      return data
    },
    async useVerificationToken(token) {
      const { verificationTokens } = await collections()
      const document = await verificationTokens.findOneAndDelete(token)
      if (!document) return null
      return {
        identifier: document.identifier as string,
        token: document.token as string,
        expires: document.expires as Date,
      }
    },
  }
}

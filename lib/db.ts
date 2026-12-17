import {PrismaClient} from '@/generated/prisma/client'
import {PrismaPg} from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as {
    prisma?: PrismaClient
}

const createClient = () => new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL,
        max: 4,
        connectionTimeoutMillis: 10_000,
    }),
})

// One client for the whole process, also in production. The server loads this module once for the pages and again for the
// login, and the memory of a second client was enough to stop the server when somebody logged in.
const prisma = globalForPrisma.prisma ??= createClient()

export default prisma

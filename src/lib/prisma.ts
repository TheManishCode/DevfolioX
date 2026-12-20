import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../generated/prisma/client"

// Prisma 7 requires a driver adapter: the client no longer owns a connection pool, the driver does. That means the pool
// settings are `pg`'s, not Prisma's, and the URL arrives here rather than from the schema.
const connectionString = process.env.DATABASE_URL

if (!connectionString) {
    throw new Error("DATABASE_URL is not set: the Prisma client cannot open a pool without it")
}

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter: new PrismaPg({ connectionString }),
        log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    })

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

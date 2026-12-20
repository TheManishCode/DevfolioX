// Prisma 7 moved the connection URL out of the schema and into this file: the schema describes the data, the config
// describes how this machine reaches it. Migrations read the URL from here, and the client gets it through a driver
// adapter at runtime.
import "dotenv/config"
import { defineConfig } from "prisma/config"

export default defineConfig({
    schema: "prisma/schema.prisma",
    datasource: {
        // `prisma generate` never connects, and CI generates the client before it has a database. Reading the
        // variable directly keeps generation working without one; a migration with no URL fails at the first query,
        // which is the right place to find out.
        url: process.env.DATABASE_URL ?? "",
    },
})

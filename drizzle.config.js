/** @type { import("drizzle-kit").Config } */
export default {
  schema: "./utils/schema.js",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_od42wUgBvPGN@ep-jolly-scene-a5rzb5m4-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require",
  },
};

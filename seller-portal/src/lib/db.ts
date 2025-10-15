import mongoose from "mongoose"

declare global {
  // eslint-disable-next-line no-var
  var __mongoose_conn: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined
}

const MONGODB_URI = process.env.MONGODB_URI

export const isDbEnabled = Boolean(MONGODB_URI)

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    throw new Error("Missing MONGODB_URI environment variable")
  }

  if (!global.__mongoose_conn) {
    global.__mongoose_conn = { conn: null, promise: null }
  }

  if (global.__mongoose_conn.conn) {
    return global.__mongoose_conn.conn
  }

  if (!global.__mongoose_conn.promise) {
    global.__mongoose_conn.promise = mongoose.connect(MONGODB_URI, {
      dbName: process.env.MONGODB_DB || "seller_portal",
    })
  }

  global.__mongoose_conn.conn = await global.__mongoose_conn.promise
  return global.__mongoose_conn.conn
}

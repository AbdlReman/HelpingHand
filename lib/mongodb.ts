import "server-only";
import dns from "dns";
import { Resolver } from "dns/promises";
import mongoose from "mongoose";

// Windows routers often refuse Node's default SRV lookup for mongodb+srv://
dns.setDefaultResultOrder("ipv4first");

const mongoResolver = new Resolver();
mongoResolver.setServers(["8.8.8.8", "1.1.1.1"]);

const MONGODB_URI = process.env.MONGODB_URI;

async function toStandardMongoUri(uri: string) {
  if (!uri.startsWith("mongodb+srv://")) return uri;

  const parsed = new URL(uri.replace("mongodb+srv://", "https://"));
  const records = await mongoResolver.resolveSrv(
    `_mongodb._tcp.${parsed.hostname}`,
  );
  const hosts = records
    .slice()
    .sort((a, b) => a.priority - b.priority || b.weight - a.weight)
    .map((record) => `${record.name}:${record.port}`)
    .join(",");

  const params = new URLSearchParams(parsed.search);
  try {
    const txt = await mongoResolver.resolveTxt(parsed.hostname);
    const txtParams = new URLSearchParams(txt.map((parts) => parts.join("")).join("&"));
    txtParams.forEach((value, key) => {
      if (!params.has(key)) params.set(key, value);
    });
  } catch {
    // TXT records are optional; TLS defaults below still apply.
  }

  if (!params.has("tls") && !params.has("ssl")) params.set("tls", "true");
  if (!params.has("authSource")) params.set("authSource", "admin");

  const auth =
    parsed.username || parsed.password
      ? `${parsed.username}:${parsed.password}@`
      : "";
  const dbPath =
    parsed.pathname && parsed.pathname !== "/" ? parsed.pathname : "";
  const query = params.toString();

  return `mongodb://${auth}${hosts}${dbPath}${query ? `?${query}` : ""}`;
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

global.mongooseCache = cached;

export async function connectDB() {
  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = toStandardMongoUri(MONGODB_URI).then((uri) =>
      mongoose.connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 15000,
        family: 4,
      }),
    );
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}

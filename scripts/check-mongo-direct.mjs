import fs from "fs";
import mongoose from "mongoose";
import dns from "dns";

// Prefer IPv4 — common fix for querySrv ECONNREFUSED on Windows
dns.setDefaultResultOrder("ipv4first");

const env = fs.readFileSync(".env.local", "utf8");
for (const line of env.split(/\r?\n/)) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m) process.env[m[1].trim()] = m[2].trim();
}

const uri = process.env.MONGODB_URI;
console.log("Trying Atlas SRV with IPv4-first...");

try {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000,
    family: 4,
  });
  console.log("STATUS: CONNECTED");
  console.log("DB:", mongoose.connection.name || "(default)");
  console.log("Host:", mongoose.connection.host);
  await mongoose.disconnect();
  process.exit(0);
} catch (err) {
  console.error("STATUS: FAILED");
  console.error(err.message);
  process.exit(1);
}

import fs from "fs";
import dns from "dns";
import mongoose from "mongoose";

// Windows often fails Node querySrv against router DNS; use public DNS.
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");

const env = fs.readFileSync(".env.local", "utf8");
for (const line of env.split(/\r?\n/)) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m) process.env[m[1].trim()] = m[2].trim();
}

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("STATUS: FAILED — MONGODB_URI missing");
  process.exit(1);
}

const preview = uri.replace(/:\/\/([^:]+):([^@]+)@/, "://$1:***@");
console.log("URI:", preview);
console.log("DNS servers:", dns.getServers().join(", "));

try {
  const srv = await dns.promises.resolveSrv(
    "_mongodb._tcp.cluster1.frnzi9e.mongodb.net",
  );
  console.log(
    "SRV records:",
    srv.map((r) => `${r.name}:${r.port}`).join(", "),
  );
} catch (err) {
  console.error("SRV lookup still failed:", err.message);
}

try {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000,
    family: 4,
  });
  console.log("STATUS: CONNECTED");
  console.log("DB name:", mongoose.connection.name || "(default)");
  console.log("Host:", mongoose.connection.host);
  const cols = await mongoose.connection.db.listCollections().toArray();
  console.log(
    "Collections:",
    cols.map((c) => c.name).join(", ") || "(none yet)",
  );
  await mongoose.disconnect();
  process.exit(0);
} catch (err) {
  console.error("STATUS: FAILED");
  console.error(err.message);
  process.exit(1);
}

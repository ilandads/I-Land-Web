import mongoose from "mongoose";
import dns from "node:dns";

export default async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required. Add it to server/.env.");

  const dnsServers = process.env.MONGODB_DNS_SERVERS?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);
  if (dnsServers?.length) dns.setServers(dnsServers);

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");
}

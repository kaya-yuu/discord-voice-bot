import express from "express";
import fetch from "node-fetch";
import { Client, GatewayIntentBits } from "discord.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => res.send("Bot is running!"));
app.listen(PORT, () => console.log(`✅ Listening on port ${PORT}`));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  // ここで棒読みちゃん or 他の読み上げサービスに送る
  try {
    await fetch("http://あなたのPCのIP:50080/", {
      method: "POST",
      body: message.content,
    });
    console.log("📨 sent:", message.content);
  } catch (e) {
    console.log("❌ send error:", e.message);
  }
});

client.login(process.env.DISCORD_TOKEN);


const Discord = require("discord.js");
const moment = require("moment");
require("moment-duration-format");
module.exports = {
  name: "botinfo",
  description: "Shows the bot info",
  botPerms: ["EmbedLinks"],
  run: async (client, message, args) => {
    const duration = moment
      .duration(client.uptime)
      .format(" D [days], H [hrs], m [mins], s [secs]");

    let embed = new Discord.EmbedBuilder()
      .setTitle("REAPER-,2.0's Info")
      .setColor("Random")
      .setDescription(
        `**Bot Name: **Reaper \n**Owner: **[YOUR_NAME_HERE] \n**Total Categories: **8 \n**Total Commands: **${client.commands.size} \n**Users:** ${
          client.users.cache.size
        } \n**Servers:** ${client.guilds.cache.size} \n**Channels:** ${
          client.channels.cache.size
        } \n**Uptime:** ${duration}`
      )
      .addFields([
        { name: "About Feq4n-Log-Bot",
          value: "Feq4n-Log-Bot is an open-source multi-purpose discord bot with features like moderation, music, logging, welcomer and so much more!\nYou can find the link to the [GitHub Repo Here](https://github.com/Feq4n/Feq4n-Log-Bot)"
        },
        { name: "Some Useful Links",
          value: "**Get your own bot!** **[Here](https://github.com/Feq4n/Feq4n-Log-Bot)** \n**Need Help? Join our ** **[Support/Development Server](https://infinitybot.tk/support)** **for assistance**"
        }
      ])
    message.channel.send({ embeds: [embed] });
  },
};

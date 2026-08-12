const discord = require("discord.js");
const got = require("got");

module.exports = {
  name: "amazeme",
  aliases: [],
  category: "Fun",
  usage: "amazeme",
  description: "Returns random amazing fact/image.",
  botPerms: ["EmbedLinks"],
  run: async (client, message, args) => {

    got("https://www.reddit.com/r/interestingasfuck/random.json")
      .then((response) => {
        let content = JSON.parse(response.body);
        var title = content[0].data.children[0].data.title;
        var amazeme = content[0].data.children[0].data.url;
        let wow = new discord.EmbedBuilder()
          .setDescription(`**` + title + `**`)
          .setImage(amazeme)
          .setColor("Random");
        message.channel.send({ embeds: [wow] });
      })
      .catch(console.error);
  },
};

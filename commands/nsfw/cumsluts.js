const discord = require("discord.js");
const got = require("got"); 

module.exports = {
  name: "cumsluts",
  category: "NSFW",
  description: "Sends random cumsluts",
  usage: "[command]",
  botPerms: ["EmbedLinks"],
  run: async (client, message, args) => {
    try {
      
      var errMessage = "This is not an NSFW Channel";
      if (!message.channel.nsfw) {
        message.react("💢");

        return message.reply(errMessage).then((msg) => {
          setTimeout(() => msg.delete(), 3000);
        });
      }
      got("https://www.reddit.com/r/cumsluts/random.json")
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
    } catch (err) {
      const errorlogs = client.channels.cache.get("747423875956080801");

      message.channel.send(
        `Whoops, We got a error right now! This error has been reported to Support center!`
      );

      errorlogs.send(
        `Error in ${message.guild.name}  by ${message.author.username} on  cumsluts commands!\n\nError:\n\n ${err}`
      );
    }
  },
};

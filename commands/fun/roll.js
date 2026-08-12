const Discord = module.require("discord.js");

module.exports = {
    name: "roll",
    description: "Rolls an n-sided die.",
    run: async (client, message, args) => {
        if (args.length == 0) {
            return message.channel.send("Rolled a " + (Math.floor(Math.random() * 6) + 1) + ".");
        }
        else if (args.length == 1) {
            var n = parseInt(args[0]);
            if (isNaN(n) || n < 1) {
                return message.channel.send("Invalid Input!\nUsage: =roll <integer >= 1>");
            }
            console.log(n);
            return message.channel.send("Rolled a " + (Math.floor(Math.random() * n) + 1) + ".");
        }
        else {
            return message.channel.send("Invalid Input!\nUsage: =roll <integer >= 1>");
        }
    },
};

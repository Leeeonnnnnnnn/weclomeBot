const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

// Bot ready
client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// User joins
client.on('guildMemberAdd', member => {
    const channel = member.guild.systemChannel;
    if (!channel) return;

    channel.send(`👋 Welcome ${member} to the server!`);
});

// User leaves
client.on('guildMemberRemove', member => {
    const channel = member.guild.systemChannel;
    if (!channel) return;

    channel.send(`😢 ${member.user.tag} has left the server.`);
});

// Login with Railway ENV
client.login(process.env.TOKEN);
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
    console.log(`Бот запущен как ${client.user.tag}`);
});

client.login('MTUxODAyMDQ5MTU3MzQ2NTE1OQ.GcuQFA.0LmD-C0dhycf1xfhz7Z1Z5dlQaH8RDVEreNMyw');

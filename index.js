const { Client } = require('discord.js-selfbot-v13');
const client = new Client();

client.on('ready', async () => {
    console.log(`${client.user.username} logged in!`);

    const channel = await client.channels.fetch(process.env.VOICE_ID);
    if (channel && channel.type === 'GUILD_VOICE') {
        channel.join();
        console.log('Joined voice channel!');
    } else {
        console.log('Channel not found or not a voice channel.');
    }
});

client.login(process.env.TOKEN);
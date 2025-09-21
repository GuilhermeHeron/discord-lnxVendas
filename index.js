//#########################################################################################################################################################################
//##################################################################🍁 consts globais 🍁##################################################################################
//#########################################################################################################################################################################  

require('dotenv').config();
const discord = require('discord.js');
const { musicChannelId, mPrefix, adminChannelId } = require('./config.json')
//const { musicChannelId, welcomeChannelId, genChannelId, embedChannelId, testeChannel, vendasChannelId, ticketChannelId, mPrefix, wPrefix, gPrefix, ePrefix, vPrefix, tPrefix, adminChannelId } = require('./config.json')
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const { MessageAttachment } = discord;

const rowMusica = new discord.ActionRowBuilder()
	.addComponents(
		new discord.ButtonBuilder()
			.setCustomId('compra01')
			.setLabel('COMPRAR')
			.setStyle(3),
		// new discord.ButtonBuilder()
		// 	.setCustomId('compra02')
		// 	.setLabel('Hospedagem')
		// 	.setStyle(2),
		// new discord.ButtonBuilder()
		// 	.setCustomId('compra03')
		// 	.setLabel('Ofuscado')
		// 	.setStyle(4)
	);


const bot = new discord.Client({
	intents: [
		discord.GatewayIntentBits.DirectMessages,
		discord.GatewayIntentBits.Guilds,
		discord.GatewayIntentBits.GuildBans,
		discord.GatewayIntentBits.GuildMessages,
		discord.GatewayIntentBits.MessageContent,
		discord.GatewayIntentBits.GuildMembers
	],
	partials: [discord.Partials.Channel],
});


bot.on('ready', () => {
	console.log('😍 ' + bot.user.username + ' started working!');
});




// -------------------------------------------------------- Objetos ----------------------------------------------------

var textStock = '**Stock:**'
var textPreco = '**Preço:**'

var produtos = {
	musica: {
		preco: 20.00,
		stock: 0
	},
	gerador: {
		preco: 20.00,
		stock: 0
	}
}



// ---------------------------------------------------- texto musica --------------------------------------------------

var textoMusica = '> 1- Simplifique sua experiência musical no Discord:\r> Nosso bot de música é projetado para tornar a'
textoMusica += '\r> reprodução de músicas no Discord simples e fácil.\r> Com comandos intuitivos e uma interface amigável,'
textoMusica += '\r> forma rápida e conveniente.\r\r> 2- Personalize sua experiência: Entendemos que'
textoMusica += '\r> cada comunidade do Discord é única, por isso\r> oferecemos recursos de personalização para'
textoMusica += '\r> atender às suas preferências. Você pode criar\r> listas de reprodução personalizadas, ajustar o'
textoMusica += '\r> volume, definir comandos personalizados e muito\r> mais. Nosso bot de música se adapta ao seu estilo.'
textoMusica += '\r\r> 3- Suporte e atualizações contínuas: Queremos que\r> você tenha a melhor experiência possível com nosso'
textoMusica += '\r> código de bot de música. Oferecemos suporte técnico\r> dedicado para ajudar com suas dúvidas e garantir que'
textoMusica += '\r> tudo funcione perfeitamente. Além disso, estamos\r> constantemente atualizando e aprimorando nosso bot'
textoMusica += '\r> de música com novos recursos para mantê-lo atualizado.'






//#########################################################################################################################################################################
//#####################################################################🍁 musica 🍁#######################################################################################
//#########################################################################################################################################################################

bot.on('messageCreate', async (msg) => {
	const musicChannel = bot.channels.cache.find(channel => channel.id === musicChannelId);  // *****
	if (!msg.guild) return; // Add this line to check if the message is in a guild
	if (!msg.member.permissions.has('Administrator')) return;
	if (msg.channel.type === 'dm') return;
	if (!msg.content.startsWith(mPrefix)) return; // *****
	
	// Busca as últimas duas mensagens no canal
    const messages = await musicChannel.messages.fetch({ limit: 2 });

    // Exclui as mensagens encontradas
    musicChannel.bulkDelete(messages);

	const musicaEmbed = new discord.EmbedBuilder() // *****
		.setColor('#993399')
		.setTitle(`LnX Store | Bot de musica`)
		.setImage('https://cdn.discordapp.com/attachments/1174167491526807662/1174167538268127312/produtos.png?ex=65669bbc&is=655426bc&hm=93ebc68035d4b49788e4db30ed2316e3eec9a9eb51eb88cb2d60e92fe724be81&')
		.setAuthor({ name: 'LnX', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' })
		.setDescription(textoMusica + `\r\r💵 | ${textPreco}\rR$${produtos.musica.preco}    ||Preço diferente em ofuscado ou em hospedagem|| \r🛒 | ${textStock}\r${produtos.musica.stock}`)
		.setFooter({ text: 'LnX © 2023', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' });

	musicChannel.send({
		ephemeral: true,
		embeds: [musicaEmbed],
		components: [rowMusica]
	}); // *****
});
















//#########################################################################################################################################################################
//##################################################################🍁 Verificação 🍁#####################################################################################
//#########################################################################################################################################################################

bot.on('interactionCreate', async interaction => {
	if (interaction.customId === 'compra01') {//--------------------------------------------------------------------------------------------------
		if (!interaction.isButton()) return;
		const guild = bot.guilds.cache.get(interaction.guild.id);
		const guildChannels = guild.channels.cache;
		const userFirstName = interaction.user.username.split(' ')[0].toLowerCase();
		const interactionChannelName = `carrinho-do-${userFirstName}`;
		const adminAlertChannel = bot.channels.cache.find(channel => channel.id === adminChannelId);
		const errorEmbed = new discord.EmbedBuilder()
			.setDescription('❌ Você já possui um pedido de compra aberto!.')
			.setColor('#993399')
			.setFooter({ text: 'LnX © 2023', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' });

		const sucessEmbed = new discord.EmbedBuilder()
			.setDescription('✅ Você foi mencionado no canal correspondente a sua compra.')
			.setColor('#993399')
			.setFooter({ text: 'LnX © 2023', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' });

		const adminMessage = new discord.EmbedBuilder()
			.setDescription(`🌹 Um pedido de compra foi aberto! ${interaction.user.id}`)
			.addFields([
				{
					name: '😀 Usuário:',
					value: `${interaction.user.username}`,
					inline: true
				}
			])
			.setColor('#993399')
			.setFooter({ text: 'LnX © 2023', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' });

		for (const channel of guildChannels.values()) {
			if (channel.name.startsWith('carrinho')) {
				if (channel.topic === interaction.user.id) {
					return interaction.reply({ ephemeral: true, embeds: [errorEmbed] });
				}
			}
		}

		adminAlertChannel.send({ ephemeral: true, embeds: [adminMessage] });
		guild.channels.create({
			name: interactionChannelName,
			type: discord.ChannelType.GuildText,
			parent: '1171503838067433582',
			permissionOverwrites: [
				{
					id: interaction.user.id,
					allow: [discord.PermissionFlagsBits.SendMessages, discord.PermissionFlagsBits.ViewChannel],
				},
				{
					id: interaction.guild.roles.everyone,
					deny: [discord.PermissionFlagsBits.ViewChannel],
				}
			],
		}).then(async channel => {
			channel.setTopic(interaction.user.id);
			const embed = new discord.EmbedBuilder()
				.setDescription('📢 ** | Canal onde você pode fazer perguntas sobre o produto ou até mesmo comprar-los!!\r\r> Você solicitou um pedido de compra.\r> Entraremos em contato o mais rápido possível,\r> aguarde um momento.**')
				.setImage('https://cdn.discordapp.com/attachments/1174167491526807662/1174167539195060364/Atendimento.png?ex=65669bbc&is=655426bc&hm=92443550cf6aea7156c7676940066044d5604faa9d5f5e3943d8b9805d38e0c2&')
				.setColor('#993399')
				.setFooter({ text: 'LnX © 2023', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' });	  

			const deleteButton = new discord.ActionRowBuilder()
				.addComponents(
					new discord.ButtonBuilder()
						.setCustomId('delete')
						.setLabel('Fechar pedido')
						.setStyle('Danger'),
				);

			await channel.send({ ephemeral: true, embeds: [embed], components: [deleteButton], content: `\p\pID do seu pedido: \r**${interaction.user.id}-${Date.now()}** \r Guarde esse ID porém ele que vai garantir reembolso ou troca` });
			interaction.reply({ ephemeral: true, embeds: [sucessEmbed] });
		})
	} else {
		console.log('não foi nenhuma')
	}




	

//-----------------------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------------
//------------------------------------------------------------- Delete --------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------------------

if (interaction.customId === 'delete') {
		if (interaction.member.permissions.has('Administrator')) {
			interaction.channel.delete();
			const adminAlertChannel = bot.channels.cache.find(channel => channel.id === adminChannelId);
			const deleteMessage = new discord.EmbedBuilder()
				.setDescription(`❌ Pedido de compra encerrado, muito obrigado por comtribuir ${interaction.user.id}! Não se esqueça de avaliar-nos no canal de avaliação ❤`)
				.addFields([
					{
						name: '😀 Usuário:',
						value: `${interaction.user.username}`,
						inline: true
					}
				])
				.setColor('#993399')
				.setFooter({ text: 'LnX © 2023', iconURL: 'https://cdn.discordapp.com/attachments/1174167491526807662/1174167540310745149/lnx-png.png?ex=65669bbc&is=655426bc&hm=05a13fd7a792a3e0d53689396ceafcea8120a385d8bd9c9ae14a46756892c7c1&' });

			await interaction.user.send({ ephemeral: true, embeds: [deleteMessage] }).catch(() => {
				adminAlertChannel.send({ ephemeral: true, embeds: [deleteMessage] });
				return false;
			});
			adminAlertChannel.send({ ephemeral: true, embeds: [deleteMessage] });
		} else {
			interaction.reply({ content: 'Por motivos de segurança você não tem permissão fechar seu pedido de compra.', ephemeral: true });
		}
	}
});









// ---------------------------------------------- Remove / add stock --------------------------------------------------

bot.on('messageCreate', async (msg) => { // Adicionar no stock em qualquer produto
	const prefix = '!!add';
	if (!msg.content.startsWith(prefix)) return;
	if (!msg.member.permissions.has('Administrator')) return;
	const args = msg.content.slice(prefix.length).trim().split(/ +/);
	const valor = parseInt(args[1]);
	if (isNaN(valor)) {
		msg.channel.send('O argumento fornecido não é um número válido.');
		return;
	}
	const messages = await msg.channel.messages.fetch({ limit: 5 });
	msg.channel.bulkDelete(messages);
	switch (args[0].toLowerCase()) {
		case 'musica':
			produtos.musica.stock += valor;
			break;
		case 'gerador':
			produtos.gerador.stock += valor;
			break;
		default:
			msg.channel.send('Esse produto não é valido')
	}
	msg.channel.send(`!!${args[0]}`)

});
bot.on('messageCreate', async (msg) => { // Remover do stock em qualquer produto
	const prefix = '!!remove';
	if (!msg.content.startsWith(prefix)) return;
	if (!msg.member.permissions.has('Administrator')) return;
	const args = msg.content.slice(prefix.length).trim().split(/ +/);
	const valor = parseInt(args[1]);
	if (isNaN(valor)) {
		msg.channel.send('O argumento fornecido não é um número válido.');
		return;
	}
	const messages = await msg.channel.messages.fetch({ limit: 5 });
	msg.channel.bulkDelete(messages);
	switch (args[0].toLowerCase()) {
		case 'musica':
			produtos.musica.stock -= valor;
			break;
		case 'gerador':
			produtos.gerador.stock -= valor;
			break;
		default:
			msg.channel.send('Esse produto não é valido')
	}
	msg.channel.send(`!!${args[0]}`)

});
bot.on('messageCreate', async (msg) => { // Adicionar no stock em qualquer produto
	const prefix = '!!preco';
	if (!msg.content.startsWith(prefix)) return;
	if (!msg.member.permissions.has('Administrator')) return;
	const args = msg.content.slice(prefix.length).trim().split(/ +/);
	const valor = parseFloat(args[1]);
	if (isNaN(valor)) {
		msg.channel.send('O argumento fornecido não é um número válido.');
		return;
	}
	const messages = await msg.channel.messages.fetch({ limit: 5 });
	msg.channel.bulkDelete(messages);
	switch (args[0].toLowerCase()) {
		case 'musica':
			produtos.musica.preco = valor;
			break;
		case 'gerador':
			produtos.gerador.preco = valor;
			break;
		default:
			msg.channel.send('Esse produto não é valido')
	}
	msg.channel.send(`!!${args[0]}`)

});




//#########################################################################################################################################################################
//####################################################################🍁 transcript 🍁####################################################################################
//######################################################################################################################################################################### 		


// Função para criar o transcript do ticket
function createTicketTranscript(channel) {
	// Crie um nome de arquivo baseado no ID do canal e na data atual
	const fileName = `transcript_${channel.id}_${Date.now()}.txt`;

	// Obtenha o caminho completo para a pasta "transcripts"
	const folderPath = path.join(__dirname, 'transcripts');

	// Verifique se a pasta "transcripts" existe, se não, crie-a
	if (!fs.existsSync(folderPath)) {
		fs.mkdirSync(folderPath);
	}

	// Crie o caminho completo para o arquivo dentro da pasta "transcripts"
	const filePath = path.join(folderPath, fileName);


	// Crie um stream de gravação para o arquivo
	const stream = fs.createWriteStream(filePath);

	// Escreva as mensagens do canal no arquivo
	channel.messages.fetch().then((messages) => {
		messages.forEach((message) => {
			const timestamp = message.createdAt.toISOString();
			const author = message.author.username;
			const content = message.content;


			// Escreva a mensagem no arquivo
			stream.write(`${timestamp} - ${author}: ${content}\n`);
		});

		// Feche o stream de gravação e salve o arquivo
		stream.end();

		console.log(`Transcript saved to ${fileName}`);
	}).catch((error) => {
		console.error('Error fetching messages:', error);
	});
}
bot.on('messageCreate', async (msg) => {
	if (msg.author.bot) return;
	if (!msg.member.permissions.has('Administrator')) return;
	if (msg.channel.type === 'dm') return;

	const prefix = 'logs!';
	if (!msg.content.startsWith(prefix)) return;

	const channelId = msg.content.slice(prefix.length);
	const changeChannelId = bot.channels.cache.find((channel) => channel.id === channelId);

	if (!changeChannelId) {
		msg.reply('Canal não encontrado.');
		return;
	}
	msg.delete();
	// Chame a função para criar o transcript do ticket
	createTicketTranscript(changeChannelId);
});
bot.login(process.env.TOKEN);
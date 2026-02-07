const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ]
});

const TOKEN = process.env.DISCORD_TOKEN;
const ROLE_ID = process.env.ROLE_ID;

client.on('ready', () => {
  console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
  console.log('------');
});

client.on('messageCreate', async (message) => {
  // Ignorer les messages du bot
  if (message.author.bot) return;

  // Vérifier si le message commence par !regle
  if (message.content === '!regle') {
    // Vérifier si l'utilisateur a le rôle requis
    const role = message.guild.roles.cache.get(ROLE_ID);

    if (!message.member.roles.cache.has(ROLE_ID)) {
      const errorEmbed = new EmbedBuilder()
        .setTitle('❌ Accès refusé')
        .setDescription('Vous n\'avez pas la permission d\'utiliser cette commande!')
        .setColor(0xFF0000)
        .setFooter({ text: 'La Horde - Règlement' });

      await message.reply({ embeds: [errorEmbed], delete_after: 5000 });
      return;
    }

    // ========== PREMIER EMBED - RÈGLEMENT ==========
    const ruleEmbed = new EmbedBuilder()
      .setTitle('<:BadgeServeurVerifiedBlue:1469670885349785692> RÈGLEMENT DU SERVEUR')
      .setDescription('Veuillez lire attentivement les règles ci-dessous')
      .setColor(0xFF6432) // Orange
      .addFields(
        {
          name: '<:IconBuilder:1469673696020004935> SYSTÈME DE CLAIM (Territoire)',
          value: `\`\`\`md
# CLAIM

✓ Maximum 50 Claim par joueur
✓ Les claims doivent être acceptés par le staff
✓ Frontières clairement marquées
✗ Pas de claim excessif au spawn
✗ Claims inactifs (15j) = supprimés
✗ Construction sans permission = bannissement\`\`\``,
          inline: false
        },
        {
          name: '<:7249goldenownercrown:1469673539006234654> RÈGLES DE PVP',
          value: `\`\`\`md
# PVP

→ Zone de combat: Partout sauf spawn
→ Équipement: Enchanements légitimes
→ Duel: Respecter les combats 1v1
→ Grief: Destruction de base = BAN
→ Farm: Pas de kill farming
→ Hacks: Zéro tolérance\`\`\``,
          inline: false
        },
        {
          name: '<:ecrit:1469672366601670759> RÈGLES GÉNÉRALES',
          value: `\`\`\`ps1
# Respect & Conduite

[AUTORISE]
• Conversations normales
• Jeux de rôle approprié
• Entraide entre joueurs

[INTERDIT]
• Harcèlement & menaces
• Spam & flood (3+ messages)
• Racisme & sexisme
• Publicité d'autres serveurs
• Insultes & propos toxiques

[SIGNALEMENT]
Bugs/Glitches → Modérateurs
Problèmes → <:emoji_41:1469672438865596581> Support tickets\`\`\``,
          inline: false
        }
      )
      .setFooter({ text: 'Dernière mise à jour | 2026', iconURL: message.guild.iconURL() });

    // ========== DEUXIÈME EMBED - ACCEPTATION ==========
    const acceptEmbed = new EmbedBuilder()
      .setTitle('<:0_approve:1469670745465421929> ACCEPTATION DES RÈGLES')
      .setDescription('En rejoignant ce serveur, vous acceptez le règlement complet')
      .setColor(0x32C864) // Vert
      .addFields(
        {
          name: '<:warn:1469673040072937565> Informations importantes',
          value: `\`\`\`ml
Les règles s’appliquent à TOUT LE MONDE
Aucune exception · Aucune excuse
Les modérateurs ont le dernier mot
Des questions ? → Contactez le staff\`\`\``,
          inline: false
        },
        {
          name: '<:game:1469670782018785332> Bonne aventure!',
          value: `\`\`\`css
[✓] Vous acceptez ces règles en restant
[✓] Amusez-vous bien!
[✓] Respectez les autres joueurs!\`\`\``,
          inline: false
        }
      );

    // ========== THIRD EMBED - CONFIRMATION ==========
    const confirmEmbed = new EmbedBuilder()
      .setTitle('✨ Règles envoyées')
      .setDescription(`Les règles ont été affichées par ${message.author}`)
      .setColor(0x0099FF);

    // Envoyer les embeds
    await message.channel.send({ embeds: [ruleEmbed] });
    await message.channel.send({ embeds: [acceptEmbed] });
    await message.channel.send({ embeds: [confirmEmbed] });

    // Supprimer le message de commande
    await message.delete().catch(() => {});
  }
});

client.login(TOKEN);

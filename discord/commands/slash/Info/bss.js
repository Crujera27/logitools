/*
.____                 .__  __                .__
|    |    ____   ____ |__|/  |_  ____   ____ |  |   ______
|    |   /  _ \ / ___\|  \   __\/  _ \ /  _ \|  |  /  ___/
|    |__(  <_> ) /_/  >  ||  | (  <_> |  <_> )  |__\___ \
|_______ \____/\___  /|__||__|  \____/ \____/|____/____  >
        \/    /_____/                                  \/


    Copyright (C) 2024 Ángel Crujera (me@crujera.net)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program. If not, see <https://www.gnu.org/licenses/>.

    GitHub: https://github.com/Crujera27/
    Website: https://crujera.net

*/

const { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, AttachmentBuilder, MessageFlags } = require('discord.js');
const path = require('path');
const ExtendedClient = require('../../../class/ExtendedClient.js');

const COLOR = 0xF5C518;
const TITLE = '🐝 Desbloquear canales de Bee Swarm Simulator';

// Cooldown por canal, no implementado en ExtendedClient
const CHANNEL_COOLDOWN = 60 * 1000;
const channelCooldowns = new Map();

const IMAGES_DIR = path.join(__dirname, '../../../assets/bss');

const steps = [
    {
        description: '**1.** Pulsa en **Canales y roles** en el menú izquierdo del servidor.',
        image: '1.png'
    },
    {
        description: '**2.** En **Personalizar**, busca la pregunta *«¡Bienvenido! Elige que buscas de este servidor.»* y selecciona **Bee Swarm Simulator** (*Desbloquear canales de BSS*).',
        image: '2.png'
    },
    {
        description: '**3.** Verifica que queda marcada con el check azul y que se muestra el aviso de canales/rol asignados, además del rol **Bee Swarm Simulator** en tu perfil.',
        image: '3.png'
    },
    {
        description: '**4.** Ve a la barra lateral izquierda, abre la categoría **Bee Swarm Simulator** y entra en **#general** (o en el canal que necesites, como `#roles`, `#anuncios`, `#trade`, `#memes`, `#puffshrooms`, `#server-subs`, `#macro-servers` o `#comandos`).',
        image: '4.png'
    }
];

module.exports = {
    structure: new SlashCommandBuilder()
        .setName('bss')
        .setDescription('Cómo desbloquear los canales de Bee Swarm Simulator (BSS)')
        .addUserOption(option => option
            .setName('target')
            .setDescription('Usuario al que va dirigida la guía (opcional)')
            .setRequired(false)
        ),
    options: {
        cooldown: 30000 // cooldown estándar: por usuario que ejecuta el comando
    },
    /**
     * @param {ExtendedClient} client
     * @param {ChatInputCommandInteraction} interaction
     */
    run: async (client, interaction) => {

        const now = Date.now();
        const last = channelCooldowns.get(interaction.channelId) ?? 0;
        const remaining = last + CHANNEL_COOLDOWN - now;

        if (remaining > 0) {
            return interaction.reply({
                content: `Este comando se usó hace poco en este canal. Mira los mensajes anteriores o inténtalo de nuevo en **${Math.ceil(remaining / 1000)}s**.`,
                flags: MessageFlags.Ephemeral
            });
        }

        // Si el último mensaje del canal ya es esta misma guía, no se repite.
        try {
            const [lastMessage] = (await interaction.channel.messages.fetch({ limit: 1 })).values();

            if (
                lastMessage &&
                lastMessage.author.id === client.user.id &&
                lastMessage.embeds[0]?.title === TITLE
            ) {
                return interaction.reply({
                    content: `📌 La guía ya está justo arriba, no hace falta repetirla: ${lastMessage.url}`,
                    flags: MessageFlags.Ephemeral
                });
            }
        } catch (error) {
            // Sin permisos para leer el historial o canal no disponible: se continúa sin la comprobación.
        }

        channelCooldowns.set(interaction.channelId, now);

        const files = steps.map(step =>
            new AttachmentBuilder(path.join(IMAGES_DIR, step.image), { name: step.image })
        );

        const embeds = steps.map((step, i) => {
            const embed = new EmbedBuilder()
                .setColor(COLOR)
                .setDescription(step.description)
                .setImage(`attachment://${step.image}`);

            if (i === 0) {
                embed.setTitle(TITLE);
            }

            return embed;
        });

        const target = interaction.options.getUser('target');
        const intro = 'Para desbloquear los canales de **Bee Swarm Simulator (BSS)** en **Logikk\'s Discord**:';

        await interaction.reply({
            content: target ? `${target}, ${intro.charAt(0).toLowerCase()}${intro.slice(1)}` : intro,
            allowedMentions: { users: target ? [target.id] : [] },
            embeds,
            files
        });

    }
};
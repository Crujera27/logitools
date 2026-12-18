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

const { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const ExtendedClient = require('../../../class/ExtendedClient.js');

const COLOR = 0xF5C518;

const steps = [
    {
        description: '**1.** Pulsa en **Canales y roles** en el menú izquierdo del servidor.',
        image: 'https://i.ibb.co/fGXpJmKt/1.png'
    },
    {
        description: '**2.** En **Personalizar**, busca la pregunta *«¡Bienvenido! Elige que buscas de este servidor.»* y selecciona **Bee Swarm Simulator** (*Desbloquear canales de BSS*).',
        image: 'https://i.ibb.co/1Gp4sN9N/2.png'
    },
    {
        description: '**3.** Verifica que queda marcada con el check azul y que se muestra el aviso de canales/rol asignados, además del rol **Bee Swarm Simulator** en tu perfil.',
        image: 'https://i.ibb.co/SX2RSt2q/3.png'
    },
    {
        description: '**4.** Ve a la barra lateral izquierda, abre la categoría **Bee Swarm Simulator** y entra en **#general** (o en el canal que necesites, como `#roles`, `#anuncios`, `#trade`, `#memes`, `#puffshrooms`, `#server-subs`, `#macro-servers` o `#comandos`).',
        image: 'https://i.ibb.co/7NyZYbBN/4.png'
    }
];

module.exports = {
    structure: new SlashCommandBuilder()
        .setName('bss')
        .setDescription('Cómo desbloquear los canales de Bee Swarm Simulator (BSS)'),
    options: {
        cooldown: 5000
    },
    /**
     * @param {ExtendedClient} client
     * @param {ChatInputCommandInteraction} interaction
     */
    run: async (client, interaction) => {

        const embeds = steps.map((step, i) => {
            const embed = new EmbedBuilder()
                .setColor(COLOR)
                .setDescription(step.description)
                .setImage(step.image);

            if (i === 0) {
                embed.setTitle('🐝 Desbloquear canales de Bee Swarm Simulator');
            }

            return embed;
        });

        await interaction.reply({
            content: 'Para desbloquear los canales de **Bee Swarm Simulator (BSS)** en **Logikk\'s Discord**:',
            embeds
        });

    }
};
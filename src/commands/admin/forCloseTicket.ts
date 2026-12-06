import { PermissionFlagsBits, SlashCommandBuilder } from 'discord.js'
import { command, errorLog } from 'utils'
import { forCloseTicket } from 'src/scripts/interactionQuerries'

const meta = new SlashCommandBuilder()
    .setName('vccontroller')
    .setDescription('Initiate Voice Chat Controller')
    .addNumberOption((num) => num.setName('ticket_number').setDescription('Choose which ticket').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)

export default command(meta, async ({ interaction }) => {
    try {
        if (!interaction.isChatInputCommand() || interaction.user.bot || !interaction.guild) return
        if (!interaction.channel?.isTextBased) return

        const ticketNumber = interaction.options.getNumber('ticket_number', true)

        forCloseTicket(ticketNumber)
    } catch (e) {
        errorLog(e)
    }
})

import { MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js'
import { command, errorLog } from 'utils'
import { reopenTicket } from 'src/scripts/interactionQuerries'

const meta = new SlashCommandBuilder()
    .setName('reopen_ticket')
    .setDescription('Initiate Voice Chat Controller')
    .addNumberOption((num) => num.setName('ticketnumber').setDescription('Choose which ticket').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)

export default command(meta, async ({ interaction }) => {
    try {
        if (!interaction.isChatInputCommand() || interaction.user.bot || !interaction.guild) return
        if (!interaction.channel?.isTextBased) return

        const ticketNumber = interaction.options.getNumber('ticketnumber', true)

        const action = reopenTicket(ticketNumber)

        if (!action || action.changes == 0) {
            return interaction.reply({
                content: `Error with reopening Ticket No. ${ticketNumber}`,
                flags: MessageFlags.Ephemeral,
            })
        }

        interaction.reply({
            content: `Reopened Ticket No. ${ticketNumber}`,
            flags: MessageFlags.Ephemeral,
        })
    } catch (e) {
        errorLog(e)
    }
})

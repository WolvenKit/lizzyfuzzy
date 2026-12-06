import { ChannelType, MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js'
import { command, errorLog } from 'utils'
import { fixbrokenTicket } from 'src/scripts/interactionQuerries'
import { channel } from 'node:diagnostics_channel'

const meta = new SlashCommandBuilder()
    .setName('fix_ticket')
    .setDescription('Initiate Voice Chat Controller')
    .addNumberOption((num) => num.setName('ticketnumber').setDescription('Choose which ticket').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)

export default command(meta, async ({ interaction }) => {
    try {
        if (!interaction.isChatInputCommand() || interaction.user.bot || !interaction.guild) return
        if (!interaction.channel?.isTextBased) return

        const ticketNumber = interaction.options.getNumber('ticketnumber', true)

        const action = fixbrokenTicket(ticketNumber)

        if (!action || action.action.changes == 0) {
            return interaction.reply({
                content: `Error with fixing Ticket No. ${ticketNumber}`,
                flags: MessageFlags.Ephemeral,
            })
        }

        const channelId = action.channel.channelid

        const channel = await interaction.guild.channels.fetch(channelId)

        if (!channel || channel.type != ChannelType.GuildText) return

        channel.setParent(process.env.OPEN_TICKET_CATEGORY)

        interaction.reply({
            content: `Force Closed Ticket No. ${ticketNumber}`,
            flags: MessageFlags.Ephemeral,
        })
    } catch (e) {
        errorLog(e)
    }
})

import { PermissionFlagsBits, SlashCommandBuilder } from 'discord.js'
import { command, errorLog } from 'utils'
import { setup } from 'src/scripts/interactionQuerries'

const meta = new SlashCommandBuilder()
    .setName('vccontroller')
    .setDescription('Initiate Voice Chat Controller')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)

export default command(meta, async ({ interaction }) => {
    try {
    } catch (e) {
        errorLog(e)
    }
})

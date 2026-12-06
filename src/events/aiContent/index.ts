import { errorLog, event, log } from 'utils'
import { db } from 'src/index'
import { VoiceChannelControler } from 'src/types/voiceChannel'
import { ChannelType, OverwriteResolvable, PermissionFlagsBits } from 'discord.js'

export default event('threadCreate', async ({ client }, Interaction) => {
    try {
      if (!Interaction.isTextBased()) return
      
        if (Interaction)
    } catch (error) {
        errorLog('[Event Error]', error)
    }
})

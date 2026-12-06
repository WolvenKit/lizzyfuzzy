import { event, log, errorLog } from 'utils'
import { db } from '../index'

export default event('clientReady', async ({}, client) => {
    process.on('uncaughtException', (error) => {
        errorLog(`uncaughtException:  ${error} `)
    })

    log(`Logged as ${client.user.tag} | Running ${client.guilds.cache.size} server(s)!`)

    try {
        const guilds = await client.guilds.fetch()

        guilds.forEach((guild) => {
            const id = guild.id
            const getGuild = db.query(`SELECT * FROM data WHERE guildid = ${id}`).get()

            if (!getGuild) {
                db.prepare(`INSERT INTO data (guildid, bsubServer) VALUES (?,?)`).run(id, 0)
            }
        })
    } catch (e) {
        errorLog(e)
    }
})

import Database from 'bun:sqlite'
import { log } from 'src/utils'
import { Channel, Experience } from 'src/types/database'
import { User } from 'discord.js'

const db = new Database('./database/database.sqlite')

export function inputSpeech(keywords: string, text: string, type: string) {
    db.prepare(`INSERT INTO speech (keywords, text, type) VALUES ($keywords, $text, $type)`).run({
        keywords: keywords,
        text: text,
        type: type,
    })
    return
}

export function registerVoiceChatController(guildid: string, messageid: string, minrole: string | null = null, modrole: string, categoryid: string) {
    const guild = db.query(`SELECT guildid FROM voicechatcontroller WHERE guildid = ${guildid}`).get()

    console.log(guild)

    if (guild) return

    console.log('register', guildid, messageid, minrole, categoryid, modrole)

    console.log(db.prepare(`SELECT * FROM voicechatcontroller`).all())

    const insert = db
        .prepare(
            `INSERT INTO voicechatcontroller (guildid, messageid, minrole, moderatorrole, categoryid) VALUES ($guildid, $messageid, $minrole, $modrole, $categoryid)`
        )
        .run({
            guildid: guildid,
            messageid: messageid,
            minrole: minrole,
            categoryid: categoryid,
            modrole: modrole,
        })

    console.log(db.prepare(`SELECT * FROM voicechatcontroller`).all())

    if (insert.changes == 1) {
        log(`Succesfully insert new Controller.`)
        return insert
    }
    return insert
}

export function LeaderboardQuerry(guildid: string) {
    const data = db
        .query(
            `SELECT *
    FROM (
        SELECT
            discordid,
            level,
            experience,
            messagecount,
            RANK() OVER (
                ORDER BY level DESC, experience DESC
            ) AS rank
        FROM experience
        WHERE guildid = ${guildid}
    )
    ORDER BY rank
    LIMIT 10`
        )
        .all() as Experience[]

    return data
}

export function personalLeaderboard(guildid: string, userid: string) {
    const data = db
        .query(
            `SELECT
                discordid,
                guildid,
                level,
                experience,
                messagecount,
                (
                    SELECT COUNT(*) + 1
                    FROM experience AS other
                    WHERE other.guildid = e.guildid
                      AND (
                          other.level > e.level
                          OR (
                              other.level = e.level
                              AND other.experience > e.experience
                          )
                      )
                ) AS rank
            FROM experience AS e
            WHERE e.guildid = ${guildid}
              AND e.discordid = ${userid};`
        )
        .get() as Experience

    return data
}

export function reopenTicket(ticketNumber: number) {
    const trueNumber = ticketNumber - 1

    const channel = db.query(`SELECT * FROM channels WHERE id = ${trueNumber} AND active = 1`).get() as Channel
    console.log(channel)

    if (!channel || !channel.discordid) return

    const action = db.prepare(`UPDATE channels SET active = 1 WHERE active = 0 AND discordid = ${channel.discordid}`).run()

    return { action, channel }
}

export function fixbrokenTicket(ticketNumber: number) {
    const trueNumber = ticketNumber - 1

    const channel = db.query(`SELECT * FROM channels WHERE id = ${trueNumber} AND active = 0`).get() as Channel
    console.log(channel)

    if (!channel || !channel.discordid) return

    const action = db.prepare(`UPDATE channels SET active = 1 WHERE active = 0 AND discordid = ${channel.discordid}`).run()
    return { action, channel }
}

export function forCloseTicket(ticketNumber: number) {
    const trueNumber = ticketNumber - 1

    const channel = db.query(`SELECT * FROM channels WHERE id = ${trueNumber} AND active = 1`).get() as Channel
    console.log(channel)

    if (!channel || !channel.discordid) return

    const action = db.prepare(`UPDATE channels SET active = 0 WHERE active = 1 AND discordid = ${channel.discordid}`).run()
    return { action, channel }
}

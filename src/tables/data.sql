create table if not exists data (
  id integer not null primary key autoincrement,
  guildid text not null,
  bsubServer integer not null,
  modRole text,
  supGuildid text,
  vcController text,
  vcCategory text,
  vcMax integer,
  modCategory text,
  modLog text,
  jlLog text,
  xpCoef integer,
  ticketOpen text,
  ticketClosed text,
  showcase text,
  unique (guildid)
)

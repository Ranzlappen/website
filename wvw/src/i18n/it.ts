/**
 * Italian UI strings. Keys are the English source text (see ./index.ts);
 * `{name}` placeholders and [link](targets) must be kept. `npm test` fails
 * when a string passed to t()/msg() has no entry here.
 */
export const it: Record<string, string> = {
  // ── Navigation, layout, footer ─────────────────────────────────────────
  Home: 'Home',
  Calendar: 'Calendario',
  Matchups: 'Matchup',
  Guilds: 'Gilde',
  'My raids': 'I miei raid',
  Moderation: 'Moderazione',
  Account: 'Account',
  'Sign in': 'Accedi',
  'Sign out': 'Esci',
  Menu: 'Menu',
  'Skip to content': 'Vai al contenuto',
  'A community calendar for Guild Wars 2 World vs. World. Built for fun, not for profit.':
    'Un calendario della community per il WvW di Guild Wars 2. Fatto per divertimento, non a scopo di lucro.',
  'Support on Ko-fi': 'Sostieni su Ko-fi',
  'How it works': 'Come funziona',
  'Community rules': 'Regole della community',
  Privacy: 'Privacy',
  'Community Discord': 'Discord della community',
  'Fan project, not affiliated with or endorsed by ArenaNet or NCSOFT. Guild Wars 2 and all related marks are trademarks of NCSOFT Corporation. Data from the official GW2 API.':
    'Progetto di fan, non affiliato né approvato da ArenaNet o NCSOFT. Guild Wars 2 e tutti i marchi correlati sono marchi di NCSOFT Corporation. Dati dall’API ufficiale di GW2.',
  'Legal notice': 'Note legali',
  'Loading…': 'Caricamento…',
  Close: 'Chiudi',
  days: 'giorni',
  hrs: 'ore',
  min: 'min',
  sec: 's',
  'Times in': 'Orari in',
  yours: 'il tuo',
  you: 'tu',
  yes: 'sì',
  no: 'no',

  // ── Shared option lists ────────────────────────────────────────────────
  'Eternal Battlegrounds': 'Campi di battaglia eterni',
  'Red Borderlands': 'Terre di confine rosse',
  'Blue Borderlands': 'Terre di confine blu',
  'Green Borderlands': 'Terre di confine verdi',
  'Jumper — cross-map play': 'Jumper — tra le mappe',
  EBG: 'EBG',
  'Red BL': 'TdC rosse',
  'Blue BL': 'TdC blu',
  'Green BL': 'TdC verdi',
  Jumper: 'Jumper',
  // Colours are only used inside sentences, after a masculine noun ("il terzo rosso", "il team blu").
  red: 'rosso',
  blue: 'blu',
  green: 'verde',
  'Zerg / blob': 'Zerg / blob',
  'Guild raid': 'Raid di gilda',
  Havoc: 'Havoc',
  Roaming: 'Roaming',
  'PPT / objective push': 'PPT / conquista obiettivi',
  'Defense / scouting': 'Difesa / ricognizione',
  'Training / newcomer squad': 'Allenamento / squadra per principianti',
  'GvG / fight night': 'GvG / serata di scontri',
  Everyone: 'Tutti',
  'Only my team': 'Solo il mio team',
  'Listed publicly (also on the matchup map) — voice, goals & notes stay team-only':
    'Pubblico (anche sulla mappa del matchup) — voce, obiettivi e note restano riservati al team',
  'Hidden from other teams entirely': 'Del tutto invisibile agli altri team',
  'Open tag — everyone welcome': 'Tag aperto — tutti benvenuti',
  'Guild members only': 'Solo membri della gilda',
  'Invite / sign-up required': 'Su invito / iscrizione',
  Zerg: 'Zerg',
  'Fight guild': 'Gilda da combattimento',
  PPT: 'PPT',
  GvG: 'GvG',
  Casual: 'Casual',
  'Newcomer-friendly': 'Adatta ai principianti',
  Discord: 'Discord',
  TeamSpeak: 'TeamSpeak',
  Mumble: 'Mumble',
  Other: 'Altro',
  Organisation: 'Organizzazione',
  Communication: 'Comunicazione',
  Fun: 'Divertimento',
  'Fake / impersonation': 'Falso / impersonificazione',
  Spam: 'Spam',
  'Harassment / toxicity': 'Molestie / tossicità',
  'Cheating / ToS violation': 'Cheat / violazione dei termini',
  'Spying / leaking comms': 'Spionaggio / fuga di comms',
  'Inappropriate content': 'Contenuto inappropriato',
  Sun: 'dom',
  Mon: 'lun',
  Tue: 'mar',
  Wed: 'mer',
  Thu: 'gio',
  Fri: 'ven',
  Sat: 'sab',
  logs: 'log',
  voice: 'voce',
  checkins: 'check-in',
  reported: 'dato del comandante',
  cancelled: 'annullato',
  'on hold': 'in pausa',
  suspended: 'sospeso',
  'Schedule is required.': 'Serve un orario.',
  'Unknown time zone.': 'Fuso orario sconosciuto.',
  'Date must be YYYY-MM-DD.': 'La data deve essere nel formato AAAA-MM-GG.',
  'Time must be HH:MM (24h).': 'L’ora deve essere nel formato HH:MM (24 h).',
  'Duration must be between 15 minutes and 12 hours.': 'La durata deve essere tra 15 minuti e 12 ore.',
  'Repeat must be none or weekly.': 'La ripetizione deve essere «nessuna» o «settimanale».',
  'Pick at least one weekday.': 'Scegli almeno un giorno della settimana.',
  'End date must be YYYY-MM-DD.': 'La data di fine deve essere nel formato AAAA-MM-GG.',
  'End date is before the start date.': 'La data di fine è precedente a quella di inizio.',

  // ── Community rules ────────────────────────────────────────────────────
  '**1. Be respectful.** No harassment, hate speech, slurs, threats or personal attacks — across *all* teams. Banter is fine; targeting people is not.':
    '**1. Sii rispettoso.** Niente molestie, discorsi d’odio, insulti, minacce o attacchi personali — verso *tutti* i team. Lo sfottò va bene; prendere di mira le persone no.',
  '**2. No spying or comms leaking.** Don’t share another team’s raid details, voice channels or plans, and don’t join enemy comms. Team-only details stay with that team.':
    '**2. Niente spionaggio né fughe di comms.** Non condividere dettagli dei raid, canali vocali o piani di un altro team e non entrare nelle comms nemiche. Ciò che è riservato al team resta nel team.',
  '**3. Follow ArenaNet’s rules.** No cheats, exploits, botting, account sharing/selling, or third-party tools ArenaNet prohibits. arcdps-style tools within ArenaNet’s policy are fine.':
    '**3. Rispetta le regole di ArenaNet.** Niente cheat, exploit, bot, condivisione/vendita di account o strumenti di terze parti vietati da ArenaNet. Gli strumenti tipo arcdps conformi alle sue regole sono ammessi.',
  '**4. No call-out or drama threads.** Problems with a guild or commander go to the report button on the WvW Hub or to a moderator — not into public channels.':
    '**4. Niente gogne pubbliche né drama.** I problemi con una gilda o un comandante vanno segnalati col pulsante Segnala del WvW Hub o a un moderatore — non nei canali pubblici.',
  '**5. No doxxing, no account names.** Don’t post other people’s account names, real names, IPs or private info. The Hub only ever shows guild tags — keep it that way.':
    '**5. Niente doxxing, niente nomi account.** Non pubblicare nomi account, nomi reali, IP o dati privati altrui. L’Hub mostra solo tag di gilda — e così deve restare.',
  '**6. Never post API keys.** Not yours, not anyone’s — a key is a login. Paste it only into the WvW Hub sign-in form.':
    '**6. Non pubblicare mai chiavi API.** Né la tua né quella di altri — una chiave è un accesso. Incollala solo nel modulo di accesso del WvW Hub.',
  '**7. No spam or advertising.** Recruit through your guild page, not raid posts. No unrelated links, selling, or RMT.':
    '**7. Niente spam né pubblicità.** Recluta dalla pagina della tua gilda, non nei raid. Niente link fuori tema, vendite o RMT.',
  '**8. Honest raid posts.** Only schedule raids you actually intend to lead, for a guild you actually lead for. Fake or impersonating posts get the guild page suspended.':
    '**8. Raid onesti.** Pianifica solo raid che intendi davvero guidare, per una gilda per cui guidi davvero. Raid falsi o impersonificazioni comportano la sospensione della pagina della gilda.',
  '**9. Tag your raid’s language honestly** so players know what to expect on comms.':
    '**9. Indica onestamente la lingua del tuo raid** così i giocatori sanno cosa aspettarsi in voce.',
  '**10. Moderators have the final word.** Disagree? DM a moderator calmly. Ban evasion = permanent ban.':
    '**10. I moderatori hanno l’ultima parola.** Non sei d’accordo? Scrivi con calma a un moderatore. Eludere un ban = ban permanente.',

  // ── Home ───────────────────────────────────────────────────────────────
  'Who’s tagging tonight?': 'Chi tagga stasera?',
  'Every planned WvW raid on every team — posted by API-verified players, shown in your time zone, on the matchup map or week by week from Friday reset.':
    'Tutti i raid WvW pianificati di tutti i team — pubblicati da giocatori verificati tramite API, nel tuo fuso orario, sulla mappa del matchup o settimana per settimana dal reset del venerdì.',
  'Open the calendar': 'Apri il calendario',
  'Sign in with your GW2 API key': 'Accedi con la tua chiave API di GW2',
  'Post a raid': 'Pubblica un raid',
  '+ Post a raid': '+ Pubblica un raid',
  'Next relink ({region})': 'Prossimo relink ({region})',
  'Weekly reset': 'Reset settimanale',
  'Live now': 'In diretta',
  'Nobody is live right now': 'Nessuno è in diretta al momento',
  'Raid leads go live with the button on their raid page.': 'I leader vanno in diretta con il pulsante nella pagina del loro raid.',
  'Coming up (next 36h)': 'In arrivo (prossime 36 ore)',
  'Full calendar →': 'Calendario completo →',
  'No raids scheduled yet': 'Ancora nessun raid in programma',
  'Be the first: any verified guild member can post a raid.': 'Sii il primo: qualsiasi membro di gilda verificato può pubblicare un raid.',
  'Details →': 'Dettagli →',
  'Tier {n}': 'Tier {n}',
  Map: 'Mappa',
  'Recently finished': 'Conclusi di recente',
  'No finished raids in the last 24h.': 'Nessun raid concluso nelle ultime 24 ore.',

  // ── Calendar + matchup map ─────────────────────────────────────────────
  'Raid calendar': 'Calendario dei raid',
  'Every planned raid — on the matchup map or week by week from reset. Voice and goals are visible to verified members of the same team.':
    'Tutti i raid pianificati — sulla mappa del matchup o settimana per settimana dal reset. Voce e obiettivi sono visibili solo ai membri verificati dello stesso team.',
  Day: 'Giorno',
  Week: 'Settimana',
  Link: 'Link',
  Month: 'Mese',
  Matchup: 'Matchup',
  Team: 'Team',
  'All teams': 'Tutti i team',
  'My team': 'Il mio team',
  Type: 'Tipo',
  'All types': 'Tutti i tipi',
  Language: 'Lingua',
  Any: 'Qualsiasi',
  'All maps': 'Tutte le mappe',
  'No map filter': 'Nessun filtro mappa',
  'Cross-map play — hopping between maps': 'Tra le mappe — passa da una mappa all’altra',
  'Shared centre map': 'Mappa centrale condivisa',
  '{team}’s home': 'Casa di {team}',
  'Home of the {color} team': 'Casa del team {color}',
  'Jumper — cross-map play.': 'Jumper — tra le mappe.',
  'The squad hops between maps wherever it’s needed (defending, chasing fights, map-hopping havoc). It shows in the Jumper section of the matchup map.':
    'La squadra cambia mappa dove serve (difesa, caccia agli scontri, havoc tra le mappe). Compare nella sezione Jumper della mappa del matchup.',
  'On the matchup map your raid shows in the {color} third — the side of your team ({team}) this week.':
    'Sulla mappa del matchup il tuo raid compare nel terzo {color} — il lato del tuo team ({team}) questa settimana.',
  'On the matchup map your raid shows in the third of your team’s colour.': 'Sulla mappa del matchup il tuo raid compare nel terzo del colore del tuo team.',
  'Now + 3h': 'Ora + 3 h',
  Today: 'Oggi',
  'Until reset': 'Fino al reset',
  'reset {time}': 'reset {time}',
  '{n} raid': '{n} raid',
  '{n} raids': '{n} raid',
  '+{n} more': '+{n} altri',
  LIVE: 'LIVE',
  'Posted by the guild leader': 'Pubblicato dal capogilda',
  'Team-only raid — hidden from other teams': 'Raid riservato al team — invisibile agli altri team',
  'A raid sits in the third of the team that organises it. 🔒 = only that team can see it.':
    'Ogni raid si trova nel terzo del team che lo organizza. 🔒 = solo quel team può vederlo.',
  'No jumper raids.': 'Nessun raid jumper.',
  'No matchup data yet': 'Ancora nessun dato sui matchup',
  'The hub fills matchups from the GW2 API every 5 minutes.': 'L’hub aggiorna i matchup dall’API di GW2 ogni 5 minuti.',
  Previous: 'Precedente',
  Next: 'Successivo',
  'This week': 'Questa settimana',
  'This month': 'Questo mese',
  'Link since {time}': 'Link dal {time}',
  'Current link': 'Link attuale',
  'relink {time}': 'relink {time}',
  'from reset {time}': 'dal reset {time}',
  'until reset {time}': 'fino al reset {time}',
  'No raids.': 'Nessun raid.',
  'Before reset · old matchup': 'Prima del reset · matchup precedente',
  'After reset · new matchup': 'Dopo il reset · nuovo matchup',
  'until {time}': 'fino alle {time}',
  'from {time}': 'dalle {time}',
  'Weekly reset {time} — new matchup': 'Reset settimanale {time} — nuovo matchup',
  'Nothing planned this week for this filter': 'Niente in programma questa settimana per questo filtro',
  'Try “All teams”, another week — or post the first raid.': 'Prova «Tutti i team», un’altra settimana — o pubblica il primo raid.',
  'Week {n}': 'Settimana {n}',
  'Reset {time}': 'Reset {time}',
  'current matchup': 'matchup attuale',
  'The start of this link is shown once the hub has observed a relink; until then the view starts at this week’s reset.':
    'L’inizio di questo link viene mostrato appena l’hub osserva un relink; fino ad allora la vista parte dal reset di questa settimana.',
  'Add these raids to Google / Apple / Outlook Calendar': 'Aggiungi questi raid a Google / Apple / Outlook Calendar',
  Subscribe: 'Iscriviti',

  // ── Subscribe dialog ───────────────────────────────────────────────────
  'Subscribe: {scope}': 'Iscriviti: {scope}',
  'This adds a live calendar feed to your own calendar app. New, changed and cancelled raids show up there automatically — and your calendar app sends the reminders. The website itself doesn’t send notifications.':
    'Aggiunge un feed di calendario in tempo reale alla tua app di calendario. I raid nuovi, modificati e annullati compaiono lì automaticamente — ed è il tuo calendario a mandarti i promemoria. Il sito non invia notifiche.',
  Reminder: 'Promemoria',
  'No reminder': 'Nessun promemoria',
  '{n} minutes before': '{n} minuti prima',
  '1 hour before': '1 ora prima',
  '2 hours before': '2 ore prima',
  'Or copy the feed URL (any calendar app: “add calendar from URL”)': 'Oppure copia l’URL del feed (qualsiasi app: «aggiungi calendario da URL»)',
  Copy: 'Copia',
  'Feed URL copied.': 'URL del feed copiato.',
  'Copy failed — select the URL and copy it manually.': 'Copia non riuscita — seleziona l’URL e copialo a mano.',
  'Google Calendar ignores reminders inside feeds: open the calendar’s settings → “Event notifications” to add one. It refreshes subscribed calendars every few hours.':
    'Google Calendar ignora i promemoria nei feed: apri le impostazioni del calendario → «Notifiche evento» per aggiungerne uno. Aggiorna i calendari a cui sei iscritto ogni qualche ora.',
  'Apple Calendar: keep “Remove alerts” unticked when subscribing, or the reminder is dropped.':
    'Calendario di Apple: lascia deselezionato «Rimuovi avvisi» quando ti iscrivi, altrimenti il promemoria va perso.',
  'The feed only contains public raids (guild, time, map, type) — never voice links or team-only raids.':
    'Il feed contiene solo raid pubblici (gilda, orario, mappa, tipo) — mai link vocali né raid riservati a un team.',

  // ── Raid editor ────────────────────────────────────────────────────────
  'Edit raid': 'Modifica raid',
  'Sign in with your GW2 API key to post raids.': 'Accedi con la tua chiave API di GW2 per pubblicare raid.',
  'Sign in →': 'Accedi →',
  'Raid updated.': 'Raid aggiornato.',
  'Raid posted to the calendar!': 'Raid pubblicato nel calendario!',
  'Public: guild, team, time, map, type, tag and languages. Team-only: squad join, voice, goals, size, builds and notes.':
    'Pubblico: gilda, team, orario, mappa, tipo, tag e lingue. Solo per il team: unisciti alla squadra, voce, obiettivi, dimensione, build e note.',
  Basics: 'Informazioni di base',
  Guild: 'Gilda',
  'You lead this guild — the raid shows as ✓ official.': 'Guidi questa gilda — il raid appare come ✓ ufficiale.',
  'Any guild member can post; only the guild leader’s raids carry the ✓ official badge.':
    'Qualsiasi membro della gilda può pubblicare; solo i raid del capogilda hanno il badge ✓ ufficiale.',
  Title: 'Titolo',
  'Raid type': 'Tipo di raid',
  'Who can join': 'Chi può partecipare',
  'Who can see this raid': 'Chi può vedere questo raid',
  'Languages (max 4)': 'Lingue (max 4)',
  When: 'Quando',
  Weekly: 'Settimanale',
  'One-off': 'Singolo',
  Starting: 'A partire dal',
  Date: 'Data',
  'Start time': 'Ora di inizio',
  'Duration (min)': 'Durata (min)',
  'Your time zone': 'Il tuo fuso orario',
  Days: 'Giorni',
  'Until (optional)': 'Fino al (facoltativo)',
  'Preview ({tz})': 'Anteprima ({tz})',
  'No dates in the next 30 days.': 'Nessuna data nei prossimi 30 giorni.',
  'Where — pick the map, or Jumper for cross-map play': 'Dove — scegli la mappa, o Jumper per giocare tra le mappe',
  'Selected:': 'Selezionato:',
  'Team-only details': 'Solo per il team',
  'Expected squad size': 'Dimensione prevista della squadra',
  'Voice platform': 'Piattaforma vocale',
  'Voice link': 'Link vocale',
  Goals: 'Obiettivi',
  'Defend home BL, push SMC after reset, train new tags…': 'Difendere le nostre terre di confine, attaccare SMC dopo il reset, formare nuovi tag…',
  'Builds / comp link': 'Link a build / composizione',
  Notes: 'Note',
  'Meet at spawn 15 min early, mic optional…': 'Ritrovo allo spawn 15 min prima, microfono facoltativo…',
  Cancel: 'Annulla',
  'Saving…': 'Salvataggio…',
  'Save changes': 'Salva modifiche',
  'Post raid': 'Pubblica raid',

  // ── Raid page ──────────────────────────────────────────────────────────
  Raid: 'Raid',
  'This raid doesn’t exist anymore, or it’s a team-only raid of another team.': 'Questo raid non esiste più, oppure è riservato a un altro team.',
  'Back to the calendar': 'Torna al calendario',
  'You are live! Players on your team can now check in.': 'Sei in diretta! I giocatori del tuo team ora possono fare il check-in.',
  'Cancel this raid?': 'Annullare questo raid?',
  'Raid cancelled.': 'Raid annullato.',
  'official guild raid': 'raid ufficiale di gilda',
  'Listed by the hub moderators from the guild’s public schedule. Any member of the guild can edit it and take it over.':
    'Aggiunto dai moderatori dell’hub in base al programma pubblico della gilda. Qualsiasi membro della gilda può modificarlo e prenderlo in carico.',
  'listed by moderators': 'aggiunto dai moderatori',
  'member raid': 'raid di un membro',
  'team only': 'solo team',
  'This raid is live right now —': 'Questo raid è in diretta —',
  'open the run to check in': 'apri la sessione per fare il check-in',
  Where: 'Dove',
  'Shows in the Jumper section of the matchup map, in the {color} column.': 'Compare nella sezione Jumper della mappa del matchup, nella colonna del team {color}.',
  'Shows in the {color} third on the matchup map — the side of the organising team this week.':
    'Compare nel terzo {color} della mappa del matchup — il lato del team organizzatore questa settimana.',
  'Not in a current matchup.': 'Non è in nessun matchup attuale.',
  'Open the matchup map →': 'Apri la mappa del matchup →',
  'Next dates': 'Prossime date',
  'Add this date to your calendar': 'Aggiungi questa data al tuo calendario',
  'No upcoming dates.': 'Nessuna data in arrivo.',
  'Subscribe to all [{tag}] raids': 'Iscriviti a tutti i raid di [{tag}]',
  'Adds every public raid of this guild to your own calendar app, which then reminds you.':
    'Aggiunge tutti i raid pubblici di questa gilda alla tua app di calendario, che poi te li ricorderà.',
  'Voice channel, goals, expected squad size and notes are shown only to verified members of this raid’s team.':
    'Canale vocale, obiettivi, dimensione prevista della squadra e note sono visibili solo ai membri verificati del team di questo raid.',
  'You’re verified on another team — these details stay with the raid’s own team.': 'Sei verificato in un altro team — questi dettagli restano al team del raid.',
  'Verify your GW2 account': 'Verifica il tuo account GW2',
  ' to see details for raids on your team.': ' per vedere i dettagli dei raid del tuo team.',
  'Expected squad': 'Squadra prevista',
  Voice: 'Voce',
  join: 'entra',
  'Builds / comp': 'Build / composizione',
  'Please don’t share these outside the team.': 'Per favore non condividerli fuori dal team.',
  'Commander tools': 'Strumenti del comandante',
  'This raid was listed by the moderators. Editing it makes you its commander.': 'Questo raid è stato aggiunto dai moderatori. Modificandolo ne diventi il comandante.',
  'Go live': 'Vai in diretta',
  Edit: 'Modifica',
  'Cancel raid': 'Annulla raid',

  // ── Cards ──────────────────────────────────────────────────────────────
  official: 'ufficiale',
  'Only visible to verified members of this team': 'Visibile solo ai membri verificati di questo team',
  ended: 'concluso',
  'live for {d}': 'in diretta da {d}',
  '{n} checked in': '{n} check-in',
  '{n} players': '{n} giocatori',

  // ── Account ────────────────────────────────────────────────────────────
  Open: 'Apri',
  'Name it': 'Chiamala',
  copy: 'copia',
  'keys made for other tools aren’t accepted.': 'le chiavi create per altri strumenti non sono accettate.',
  'Tick account, guilds and wvw (nothing else is needed), create it and paste it below.':
    'Seleziona account, guilds e wvw (non serve altro), creala e incollala qui sotto.',
  'GW2 API key': 'Chiave API di GW2',
  'Checking…': 'Verifica…',
  'Your stored key no longer works — paste a new key below to re-verify.': 'La chiave salvata non funziona più — incolla una nuova chiave qui sotto per verificarti di nuovo.',
  'Re-checked with the GW2 API.': 'Ricontrollato con l’API di GW2.',
  'Your team changed.': 'Il tuo team è cambiato.',
  'Your Guild Wars 2 API key is your login — it also verifies your team, guilds and commander tag.':
    'La tua chiave API di Guild Wars 2 è il tuo accesso — verifica anche il tuo team, le tue gilde e il tag da comandante.',
  'Signed in and verified!': 'Accesso effettuato e verificato!',
  'The key is stored encrypted and only used to re-check your team after each relink. Your account name is never shown publicly — raids only show guild tags.':
    'La chiave è salvata cifrata e usata solo per ricontrollare il tuo team dopo ogni relink. Il tuo nome account non viene mai mostrato pubblicamente — i raid mostrano solo tag di gilda.',
  'Your account record is missing — sign out and in again.': 'Il tuo profilo non è stato trovato — esci e accedi di nuovo.',
  'Admin session': 'Sessione admin',
  'Signed in with the admin access key.': 'Accesso effettuato con la chiave di accesso admin.',
  'You can see every team’s raids — including team-only raids with their voice and goals — and use the Moderation tools (reports, raid import, settings, moderators).':
    'Vedi i raid di tutti i team — anche quelli riservati, con voce e obiettivi — e puoi usare gli strumenti di moderazione (segnalazioni, importazione raid, impostazioni, moderatori).',
  'This session has no GW2 account, so it can’t post raids itself (use Moderation → Import to list raids). To post, sign out and sign in with your own API key — put your account name in WVW_SECRETS.adminAccounts to keep admin rights there too.':
    'Questa sessione non ha un account GW2, quindi non può pubblicare raid (usa Moderazione → Importa per aggiungerli). Per pubblicare, esci e accedi con la tua chiave API — aggiungi il tuo nome account a WVW_SECRETS.adminAccounts per mantenere lì i diritti admin.',
  'Your account': 'Il tuo account',
  'visible only to you': 'visibile solo a te',
  'A relink happened and we couldn’t re-check your team automatically (the stored key was removed or is invalid). Paste a key below to re-verify — until then your raids are on hold.':
    'C’è stato un relink e non siamo riusciti a ricontrollare il tuo team automaticamente (la chiave salvata è stata rimossa o non è valida). Incolla una chiave qui sotto per verificarti di nuovo — fino ad allora i tuoi raid sono in pausa.',
  'Your account isn’t on a WvW team right now (no recent WvW activity or no WvW guild selected). You can browse, but posting raids needs a team.':
    'Il tuo account non è in nessun team WvW al momento (nessuna attività WvW recente o nessuna gilda WvW scelta). Puoi navigare, ma per pubblicare raid serve un team.',
  Verified: 'Verificato',
  Verification: 'Verifica',
  'Ask the GW2 API again for your team, guilds and commander tag (uses your stored key).':
    'Richiedi di nuovo all’API di GW2 team, gilde e tag da comandante (usa la chiave salvata).',
  'Re-check my team now': 'Ricontrolla il mio team ora',
  'Current team': 'Team attuale',
  'checked {when}': 'controllato {when}',
  'Commander tag': 'Tag da comandante',
  'After every relink the hub re-checks everyone automatically within about an hour and moves your raids to your new team. Use the button if you want it right now.':
    'Dopo ogni relink l’hub ricontrolla tutti automaticamente entro circa un’ora e sposta i tuoi raid nel nuovo team. Usa il pulsante se lo vuoi subito.',
  'Re-verify with a new key': 'Verifica di nuovo con una nuova chiave',
  'Re-verify': 'Verifica di nuovo',
  'Re-verified.': 'Verificato di nuovo.',
  Preferences: 'Preferenze',
  'Default time zone for raids you post': 'Fuso orario predefinito dei tuoi raid',
  'Use my browser ({tz})': 'Quello del browser ({tz})',
  'Saved.': 'Salvato.',
  'Your data': 'I tuoi dati',
  'Stored API key deleted.': 'Chiave API salvata eliminata.',
  'Forget my API key': 'Dimentica la mia chiave API',
  'Delete your WvW Hub account and data? Your raids are cancelled. This cannot be undone.':
    'Eliminare il tuo account e i tuoi dati del WvW Hub? I tuoi raid verranno annullati. L’azione è irreversibile.',
  'Your data was deleted.': 'I tuoi dati sono stati eliminati.',
  'Delete my data': 'Elimina i miei dati',
  'Also delete the key on account.arena.net if you no longer use it.': 'Elimina la chiave anche su account.arena.net se non la usi più.',
  'What we store': 'Cosa salviamo',

  // ── Guilds ─────────────────────────────────────────────────────────────
  'Guild directory': 'Elenco delle gilde',
  'Active WvW guilds, from public objective claims and verified guild pages. Activity = objectives claimed in the last 4 weeks.':
    'Gilde WvW attive, in base alle rivendicazioni pubbliche degli obiettivi e alle pagine di gilda verificate. Attività = obiettivi rivendicati nelle ultime 4 settimane.',
  Search: 'Cerca',
  'Tag or name…': 'Tag o nome…',
  Playstyle: 'Stile di gioco',
  Recruiting: 'Recluta',
  Sort: 'Ordina',
  'Sort: activity': 'Ordina: attività',
  'Sort: holding now': 'Ordina: possedimenti attuali',
  'Sort: upcoming raids': 'Ordina: prossimi raid',
  'Sort: tag A–Z': 'Ordina: tag A–Z',
  'Could not load guilds: {error}': 'Impossibile caricare le gilde: {error}',
  'No guilds match': 'Nessuna gilda corrisponde',
  'The directory fills automatically from objective claims every few minutes.': 'L’elenco si aggiorna automaticamente ogni pochi minuti dalle rivendicazioni degli obiettivi.',
  'Claims (4w)': 'Rivend. (4 sett.)',
  Holding: 'Possiede',
  Raids: 'Raid',
  Style: 'Stile',
  'Last seen': 'Vista l’ultima volta',
  'Claimed by its verified guild leader': 'Rivendicata dal capogilda verificato',
  recruiting: 'recluta',
  'Showing 300 of {n} — refine the filters.': 'Mostrate 300 su {n} — affina i filtri.',
  'Objectives claimed per week (last 8 weeks)': 'Obiettivi rivendicati a settimana (ultime 8 settimane)',
  'Guild page saved.': 'Pagina della gilda salvata.',
  'Guild page (you lead this guild)': 'Pagina della gilda (guidi questa gilda)',
  'About the guild': 'Informazioni sulla gilda',
  Playstyles: 'Stili di gioco',
  Languages: 'Lingue',
  'Main time zone': 'Fuso orario principale',
  'We’re recruiting': 'Stiamo reclutando',
  'Public Discord invite': 'Invito Discord pubblico',
  Website: 'Sito web',
  'Save guild page': 'Salva pagina della gilda',
  'Every member of the guild can post raids for it; raids you post as leader show ✓ official.':
    'Ogni membro della gilda può pubblicare raid per essa; quelli che pubblichi come leader appaiono come ✓ ufficiali.',
  'Guild not found': 'Gilda non trovata',
  'It appears here once it claims an objective or a member verifies.': 'Comparirà qui appena rivendica un obiettivo o un membro si verifica.',
  'leader verified': 'leader verificato',
  'leader not signed in': 'leader non registrato',
  'last claim {when}': 'ultima rivendicazione {when}',
  About: 'Informazioni',
  'Upcoming raids': 'Prossimi raid',
  'No raids scheduled': 'Nessun raid in programma',
  'Recent runs': 'Sessioni recenti',
  'No runs recorded yet': 'Ancora nessuna sessione registrata',
  Activity: 'Attività',
  'Claims (4 weeks)': 'Rivendicazioni (4 settimane)',
  'Holding now': 'Possiede ora',
  'From public objective claims (GW2 API). Fight-focused guilds that rarely claim show low here.':
    'Dalle rivendicazioni pubbliche degli obiettivi (API di GW2). Le gilde orientate al combattimento, che rivendicano poco, qui risultano basse.',
  'Raid stats (30 days)': 'Statistiche dei raid (30 giorni)',
  Runs: 'Sessioni',
  'Avg duration': 'Durata media',
  'Avg squad': 'Squadra media',
  'Avg team K/D': 'K/D medio del team',
  'on the raid’s map(s)': 'sulla/e mappa/e del raid',
  'Ratings (90 days)': 'Valutazioni (90 giorni)',
  'From {n} verified attendees who checked in. Each rater counts once.': 'Da {n} partecipanti verificati che hanno fatto il check-in. Ogni persona conta una volta.',
  'Ratings appear once {n} different verified attendees have rated this guild’s raids.':
    'Le valutazioni compaiono quando {n} partecipanti verificati diversi hanno valutato i raid di questa gilda.',
  'Guild Discord': 'Discord della gilda',
  'You’re a member — you can post raids for this guild.': 'Sei membro — puoi pubblicare raid per questa gilda.',

  // ── Matchups ───────────────────────────────────────────────────────────
  'ends {when}': 'termina {when}',
  Score: 'Punteggio',
  'Camps / towers / keeps / castle owned': 'Accampamenti / torri / fortezze / castello posseduti',
  Owned: 'Posseduti',
  'Distinct guilds holding a claim right now': 'Gilde distinte con una rivendicazione attiva ora',
  Claims: 'Rivend.',
  'Guilds that selected this team as their WvW team': 'Gilde che hanno scelto questo team come team WvW',
  'Per map': 'Per mappa',
  'Live from the GW2 API': 'In diretta dall’API di GW2',
  'updated {when}': 'aggiornato {when}',
  'Could not load matchups: {error}': 'Impossibile caricare i matchup: {error}',
  'Next relink (team assignment)': 'Prossimo relink (assegnazione team)',
  'WvW guild selection lockout': 'Blocco della scelta della gilda WvW',

  // ── My raids ───────────────────────────────────────────────────────────
  'Verify first on your Account page.': 'Verificati prima nella pagina Account.',
  'Raids you post appear on the calendar and the matchup map; voice, goals and notes only for your team. Go live from a raid page.':
    'I tuoi raid compaiono nel calendario e sulla mappa del matchup; voce, obiettivi e note solo per il tuo team. Vai in diretta dalla pagina di un raid.',
  'Live in your guilds': 'In diretta nelle tue gilde',
  'hidden by moderators': 'nascosto dai moderatori',
  'You haven’t posted any raids yet': 'Non hai ancora pubblicato raid',
  'Post one — weekly raids only need to be set up once.': 'Pubblicane uno — i raid settimanali si impostano una sola volta.',

  // ── Runs ───────────────────────────────────────────────────────────────
  run: 'sessione',
  Run: 'Sessione',
  'Run not found.': 'Sessione non trovata.',
  'scheduled raid →': 'raid programmato →',
  'Started {when}': 'Iniziata {when}',
  'Checked in': 'Check-in',
  'objectives by the guild': 'obiettivi della gilda',
  Duration: 'Durata',
  Squad: 'Squadra',
  'from {source}': 'da {source}',
  Results: 'Risultati',
  'Team K/D on map': 'K/D del team sulla mappa',
  '{k} K / {d} D (whole team)': '{k} K / {d} M (tutto il team)',
  'no samples': 'nessun campione',
  'Objectives claimed': 'Obiettivi rivendicati',
  'by this guild': 'da questa gilda',
  Logs: 'Log',
  '{n} min of fights': '{n} min di combattimenti',
  'Squad kills': 'Uccisioni della squadra',
  'Squad deaths': 'Morti della squadra',
  'Team K/D covers everyone on the team on that map during the window — context, not the squad’s own score. Squad numbers come from uploaded arcdps logs (player names are discarded).':
    'Il K/D del team include tutti i suoi giocatori su quella mappa nel periodo — è contesto, non il punteggio della squadra. I numeri della squadra provengono dai log arcdps caricati (i nomi dei giocatori vengono scartati).',
  'Sign in and verify to check in to raids and rate them afterwards.': 'Accedi e verificati per fare il check-in ai raid e valutarli poi.',
  ' to check in.': ' per fare il check-in.',
  'Joining this raid?': 'Partecipi a questo raid?',
  'You’re checked in. You can rate the raid for {n}h after it ends.': 'Hai fatto il check-in. Potrai valutare il raid per {n} ore dopo la fine.',
  'Checked in ✋': 'Check-in fatto ✋',
  'Check in': 'Fai il check-in',
  'Check-in is for verified players on this raid’s team.': 'Il check-in è per i giocatori verificati del team di questo raid.',
  'Your rating': 'La tua valutazione',
  'Rate this raid': 'Valuta questo raid',
  'Thanks for rating!': 'Grazie per la valutazione!',
  'Update rating': 'Aggiorna valutazione',
  'Submit rating': 'Invia valutazione',
  'The rating window has closed.': 'Il periodo di valutazione è chiuso.',
  'Anonymous. Shown only as guild averages once {n}+ attendees rated.': 'Anonima. Mostrata solo come media della gilda quando hanno valutato {n}+ partecipanti.',
  Commander: 'Comandante',
  'Peak squad size you saw': 'Dimensione massima della squadra che hai visto',
  'dps.report links (space separated)': 'Link dps.report (separati da spazi)',
  'Upload your arcdps WvW logs to dps.report — we only keep counts, never names.': 'Carica i tuoi log WvW di arcdps su dps.report — conserviamo solo numeri, mai nomi.',
  'Run ended — stats computed.': 'Sessione conclusa — statistiche calcolate.',
  'End run': 'Termina sessione',
  'Logs added.': 'Log aggiunti.',
  'Add logs': 'Aggiungi log',

  // ── Report dialog ──────────────────────────────────────────────────────
  'Report sent to the moderators. Thank you!': 'Segnalazione inviata ai moderatori. Grazie!',
  Report: 'Segnala',
  'Report this raid': 'Segnala questo raid',
  'Report this guild': 'Segnala questa gilda',
  'Report this run': 'Segnala questa sessione',
  'Moderators review every report. They see the reason and your note — not who you are, and you never see who the commander is.':
    'I moderatori esaminano ogni segnalazione. Vedono il motivo e la tua nota — non chi sei; e tu non vedi mai chi è il comandante.',
  Reason: 'Motivo',
  'Details (optional)': 'Dettagli (facoltativo)',
  'Sending…': 'Invio…',
  'Send report': 'Invia segnalazione',

  // ── Moderation + import ────────────────────────────────────────────────
  'Moderators only.': 'Solo per moderatori.',
  Reports: 'Segnalazioni',
  'Import raids': 'Importa raid',
  Settings: 'Impostazioni',
  'Seed the calendar from schedules guilds already publish (commander sheets, guild Discord / forum / Reddit posts). Imported raids show as “listed by moderators” — never ✓ official — follow their guild’s WvW team after relinks, and any verified member of the guild can edit one to take it over.':
    'Riempi il calendario con i programmi che le gilde pubblicano già (fogli dei comandanti, Discord / forum / Reddit di gilda). I raid importati appaiono come «aggiunto dai moderatori» — mai ✓ ufficiali —, seguono il team WvW della loro gilda dopo i relink, e qualsiasi membro verificato della gilda può modificarne uno per prenderlo in carico.',
  'Paste CSV': 'Incolla CSV',
  Template: 'Modello',
  'Fill example': 'Inserisci esempio',
  '{n} data rows · comma, semicolon or tab separated · max 300 rows': '{n} righe di dati · separate da virgola, punto e virgola o tab · max 300 righe',
  Preview: 'Anteprima',
  'Import {n} raids': 'Importa {n} raid',
  'Imported: {c} new, {u} updated.': 'Importati: {c} nuovi, {u} aggiornati.',
  '{n} new': '{n} nuovi',
  '{n} updated': '{n} aggiornati',
  '{n} errors': '{n} errori',
  imported: 'importato',
  Status: 'Stato',
  new: 'nuovo',
  update: 'aggiornamento',
  Columns: 'Colonne',

  // ── Content pages ──────────────────────────────────────────────────────
  'Rules for everyone posting or rating raids on the WvW Hub.': 'Regole per chiunque pubblichi o valuti raid sul WvW Hub.',
  'Spotted a problem? Use the 🚩 Report button on any raid, run or guild page (verified accounts).':
    'Hai notato un problema? Usa il pulsante 🚩 Segnala su qualsiasi pagina di raid, sessione o gilda (account verificati).',
  'How WvW Hub works': 'Come funziona il WvW Hub',
  'A cross-guild, cross-team calendar for Guild Wars 2 World vs. World.': 'Un calendario tra gilde e team per il WvW di Guild Wars 2.',
  'What WvW Hub stores, why, and how to delete it.': 'Cosa salva il WvW Hub, perché, e come eliminarlo.',
  'Not found': 'Non trovato',
  'This page fell off the cliffs of Stonemist.': 'Questa pagina è caduta dalle scogliere di Stonemist.',
  'Back home': 'Torna alla home',

  // ── Relative times ─────────────────────────────────────────────────────
  now: 'ora',
  'in {d}': 'tra {d}',
  '{d} ago': '{d} fa',

  // ── Independent raids ──────────────────────────────────────────────────
  'Independent raid (no guild)': 'Raid indipendente (senza gilda)',
  independent: 'indipendente',
  'No guild (independent raid)': 'Nessuna gilda (raid indipendente)',
  'Shown as an independent raid, without a guild tag. Your account name is never shown.':
    'Appare come raid indipendente, senza tag di gilda. Il tuo nome account non viene mai mostrato.',

  // ── Moderation: reports, settings ──────────────────────────────────────
  'Reports, raids, members & bans, raid import and settings.': 'Segnalazioni, raid, membri e ban, importazione raid e impostazioni.',
  'You’re a moderator — you can handle reports and hide raids; members, bans, deleting, import and settings are admin-only.':
    'Sei moderatore — puoi gestire le segnalazioni e nascondere raid; membri, ban, eliminazione, importazione e impostazioni sono riservati agli admin.',
  Members: 'Membri',
  'Done.': 'Fatto.',
  'Open reports': 'Aperte',
  Resolved: 'Risolte',
  Dismissed: 'Archiviate',
  'Nothing here 🎉': 'Niente qui 🎉',
  'Resolution: {text}': 'Esito: {text}',
  'Note (optional)': 'Nota (facoltativa)',
  Dismiss: 'Archivia',
  'Hide raid': 'Nascondi raid',
  'Suspend raid lead': 'Sospendi il leader',
  'Suspend guild page': 'Sospendi la pagina della gilda',
  'Revert & reopen': 'Annulla e riapri',
  'Moderators never see who posted a raid: actions resolve the owner server-side and are reversible.':
    'I moderatori non vedono mai chi ha pubblicato un raid: le azioni individuano l’autore lato server e sono reversibili.',
  'Settings saved.': 'Impostazioni salvate.',
  'Site URL (for iCal links)': 'URL del sito (per i link iCal)',
  'Community Discord invite (optional public link)': 'Invito al Discord della community (link pubblico facoltativo)',
  'Site-wide announcement banner': 'Banner di avviso per tutto il sito',
  'Team name overrides': 'Sostituzione dei nomi dei team',
  'Leave empty to use the built-in name. Use this if ArenaNet renames a team.': 'Lascia vuoto per usare il nome predefinito. Usalo se ArenaNet rinomina un team.',
  'Save settings': 'Salva impostazioni',

  // ── Moderation: raids ──────────────────────────────────────────────────
  All: 'Tutti',
  'Title, guild, team or account…': 'Titolo, gilda, team o account…',
  Show: 'Mostra',
  'All raids': 'Tutti i raid',
  Hidden: 'Nascosti',
  'Imported (seeded)': 'Importati',
  'Independent (no guild)': 'Indipendenti (senza gilda)',
  'Team-only': 'Solo team',
  Refresh: 'Aggiorna',
  '{n} selected': '{n} selezionati',
  'Delete selected': 'Elimina selezionati',
  'Clear selection': 'Annulla selezione',
  'No raids match': 'Nessun raid corrisponde',
  'Select all': 'Seleziona tutto',
  Select: 'Seleziona',
  'Posted by': 'Pubblicato da',
  Actions: 'Azioni',
  hidden: 'nascosto',
  import: 'importazione',
  'Reason for hiding (shown to moderators only):': 'Motivo per nasconderlo (visibile solo ai moderatori):',
  'Raid hidden.': 'Raid nascosto.',
  'Raid visible again.': 'Raid di nuovo visibile.',
  'Permanently delete {n} raid(s)? This cannot be undone.': 'Eliminare definitivamente {n} raid? L’azione è irreversibile.',
  'Deleted.': 'Eliminato.',
  Unhide: 'Mostra',
  Hide: 'Nascondi',
  Delete: 'Elimina',
  'Hide removes a raid from every public surface and can be undone; Cancel marks it cancelled (the poster can re-activate it by editing); Delete removes it permanently.':
    'Nascondi toglie un raid da tutte le pagine pubbliche ed è reversibile; Annulla lo segna come annullato (l’autore può riattivarlo modificandolo); Elimina lo cancella definitivamente.',

  // ── Moderation: members & bans ─────────────────────────────────────────
  Newest: 'Più recenti',
  'Banned / suspended': 'Bannati / sospesi',
  Moderators: 'Moderatori',
  'Find by GW2 account name (starts with, case-sensitive)': 'Cerca per nome account GW2 (inizia con, distingue maiuscole)',
  'No members found': 'Nessun membro trovato',
  'joined {when}': 'iscritto {when}',
  banned: 'bannato',
  'needs re-verify': 'deve verificarsi di nuovo',
  Unban: 'Rimuovi ban',
  'Unbanned.': 'Ban rimosso.',
  Ban: 'Banna',
  'Banned.': 'Bannato.',
  'Make moderator': 'Nomina moderatore',
  'Remove moderator': 'Rimuovi moderatore',
  'Updated.': 'Aggiornato.',
  'never signed in': 'mai registrato',
  'Ban an account that hasn’t signed in yet': 'Banna un account che non si è ancora registrato',
  'Admins come from WVW_SECRETS.adminAccounts. Moderators can hide raids and handle reports; banning, deleting and settings are admin-only.':
    'Gli admin provengono da WVW_SECRETS.adminAccounts. I moderatori possono nascondere raid e gestire segnalazioni; ban, eliminazioni e impostazioni sono riservati agli admin.',
  'Ban {name}': 'Banna {name}',
  'The account can no longer sign in (blocked by GW2 account id and name), is signed out, and its stored API key is deleted. Account names are never shown publicly.':
    'L’account non può più accedere (bloccato per ID e nome account GW2), viene disconnesso e la sua chiave API salvata viene eliminata. I nomi account non vengono mai mostrati pubblicamente.',
  'Reason (moderators only)': 'Motivo (solo per moderatori)',
  'Their raids': 'I suoi raid',
  'Hide (restored on unban)': 'Nascondi (ripristinati alla rimozione del ban)',
  'Delete permanently': 'Elimina definitivamente',
  Admin: 'Admin',
  'Suspend this guild page? All its raids are hidden until it is restored.': 'Sospendere questa pagina di gilda? Tutti i suoi raid restano nascosti finché non viene ripristinata.',
  'Guild page restored.': 'Pagina della gilda ripristinata.',
  'Guild page suspended.': 'Pagina della gilda sospesa.',
  'Restore guild page': 'Ripristina la pagina della gilda',

  // ── About / Privacy prose ──────────────────────────────────────────────
  'For everyone': 'Per tutti',
  'The [calendar](/calendar) opens on the **matchup map**: all four maps plus a Jumper section, with every raid of the three teams placed in the third of the team that organises it (a red-team raid on EBG sits in EBG’s red third). Day, Week, Link and Month views list the same raids week by week from reset, in your own time zone.':
    'Il [calendario](/calendar) si apre sulla **mappa del matchup**: tutte e quattro le mappe più una sezione Jumper, con ogni raid dei tre team nel terzo del team che lo organizza (un raid del team rosso su EBG sta nel terzo rosso). Le viste Giorno, Settimana, Link e Mese mostrano gli stessi raid settimana per settimana dal reset, nel tuo fuso orario.',
  '**Subscribe** adds a live feed for a region, team or guild to Google / Apple / Outlook Calendar — your calendar app then reminds you. The website itself sends no notifications.':
    '**Iscriviti** aggiunge un feed in tempo reale di una regione, un team o una gilda a Google / Apple / Outlook Calendar — è poi il tuo calendario a ricordartelo. Il sito non invia notifiche.',
  '[Matchups](/matchups), relink and reset countdowns and the [guild directory](/guilds) come straight from the official GW2 API — no sign-up needed. Guild activity is measured from public objective claims.':
    'I [matchup](/matchups), i conti alla rovescia di relink e reset e l’[elenco delle gilde](/guilds) arrivano direttamente dall’API ufficiale di GW2 — senza registrazione. L’attività delle gilde si misura dalle rivendicazioni pubbliche degli obiettivi.',
  'Sign in by pasting a GW2 API key named `WvW Hub` (account, guilds and wvw permissions). The name proves the key was made for us — keys made for other tools aren’t accepted.':
    'Accedi incollando una chiave API di GW2 chiamata `WvW Hub` (permessi account, guilds e wvw). Il nome dimostra che la chiave è stata creata per noi — le chiavi di altri strumenti non sono accettate.',
  'We read your guilds, whether you lead a guild, whether you own a commander tag, and your current WvW team. After every relink everyone is re-checked automatically and raids move to their commander’s new team; “Re-check my team now” on the Account page does it instantly.':
    'Leggiamo le tue gilde, se ne guidi una, se possiedi un tag da comandante e il tuo team WvW attuale. Dopo ogni relink tutti vengono ricontrollati automaticamente e i raid passano al nuovo team del loro comandante; «Ricontrolla il mio team ora» nella pagina Account lo fa subito.',
  '**Account names are never shown publicly.** Raids are identified only by guild tag — or shown as independent raids.':
    '**I nomi account non vengono mai mostrati pubblicamente.** I raid si identificano solo dal tag della gilda — oppure appaiono come raid indipendenti.',
  'Posting raids': 'Pubblicare raid',
  'Any verified member of a guild can post raids for it — the GW2 API confirms the membership. Raids posted by the guild’s in-game leader carry the “✓ official” badge. You can also post an **independent raid** without a guild.':
    'Qualsiasi membro verificato di una gilda può pubblicare raid per essa — l’API di GW2 conferma l’appartenenza. I raid del capogilda hanno il badge «✓ ufficiale». Puoi anche pubblicare un **raid indipendente** senza gilda.',
  'Pick the map (EBG or a borderland) or “Jumper” for cross-map play. Where it shows on the matchup map follows from your team’s colour.':
    'Scegli la mappa (EBG o una terra di confine) o «Jumper» per giocare tra le mappe. La posizione sulla mappa del matchup dipende dal colore del tuo team.',
  'Choose who sees it: **Everyone** (time, map and guild are public; voice, goals and notes stay with your team) or **Only my team** (the raid is hidden from the other teams entirely).':
    'Scegli chi lo vede: **Tutti** (orario, mappa e gilda sono pubblici; voce, obiettivi e note restano nel tuo team) oppure **Solo il mio team** (il raid è del tutto invisibile agli altri team).',
  'Stats & ratings': 'Statistiche e valutazioni',
  'Each run records duration, check-ins and arcdps logs uploaded to dps.report — we keep counts only, never player names.':
    'Ogni sessione registra durata, check-in e log arcdps caricati su dps.report — conserviamo solo numeri, mai nomi dei giocatori.',
  'Only players who checked in to a run can rate it, for {hours} hours, on four aspects. No free-text reviews. Guild averages appear only after {raters} different raters, and each person counts once.':
    'Solo chi ha fatto il check-in può valutare una sessione, per {hours} ore, su quattro aspetti. Nessuna recensione a testo libero. Le medie della gilda compaiono solo dopo {raters} valutatori diversi, e ogni persona conta una volta.',
  Support: 'Sostieni',
  'WvW Hub is a non-commercial passion project. If it helps your community, you can [buy me a coffee on Ko-fi]({kofi}).':
    'Il WvW Hub è un progetto per passione, senza scopo di lucro. Se aiuta la tua community, puoi [offrirmi un caffè su Ko-fi]({kofi}).',
  'Come and say hi in the [community Discord]({discord}).': 'Passa a salutare nel [Discord della community]({discord}).',
  'Without an account': 'Senza account',
  'Browsing is anonymous. Pages load data from our own Firebase backend (Google Cloud); your browser never contacts the GW2 API directly. We use no analytics or ad trackers. Your chosen display time zone and language are kept in your browser’s local storage.':
    'La navigazione è anonima. Le pagine caricano i dati dal nostro backend Firebase (Google Cloud); il tuo browser non contatta mai direttamente l’API di GW2. Non usiamo strumenti di analisi né tracker pubblicitari. Il fuso orario e la lingua scelti restano nella memoria locale del tuo browser.',
  'With an account': 'Con un account',
  '**Guild Wars 2:** account id and name, guild memberships, guild-leader status, commander-tag ownership and current WvW team — read via the API key you sign in with. The account name is visible only to you (and to admins for moderation).':
    '**Guild Wars 2:** ID e nome account, appartenenza alle gilde, ruolo di capogilda, possesso del tag da comandante e team WvW attuale — letti tramite la chiave API con cui accedi. Il nome account è visibile solo a te (e agli admin per la moderazione).',
  '**API key:** stored encrypted (AES-256-GCM) and used only to re-check your team after relinks. Delete it any time on your Account page.':
    '**Chiave API:** salvata cifrata (AES-256-GCM) e usata solo per ricontrollare il tuo team dopo i relink. Puoi eliminarla quando vuoi dalla pagina Account.',
  '**Activity:** raids you post, runs you check in to, and your ratings (stored without being shown individually; only guild averages are published).':
    '**Attività:** i raid che pubblichi, le sessioni in cui fai il check-in e le tue valutazioni (mai mostrate singolarmente; vengono pubblicate solo le medie della gilda).',
  '**Reports** you file are visible to moderators without your identity. If an account is banned for breaking the rules, its GW2 account id and name are kept on a block list.':
    'Le **segnalazioni** che invii sono visibili ai moderatori senza la tua identità. Se un account viene bannato per aver violato le regole, il suo ID e nome account GW2 restano in una lista di blocco.',
  Deletion: 'Eliminazione',
  Legal: 'Note legali',

  // ── Feedback, legal notice, stored key, recruitment, past raids, map legend ──
  "**Feedback** you send from the Feedback tab (kind, text, replies) is stored with your account and read only by the hub admins.":
    "Il **feedback** che invii dalla scheda Feedback (tipo, testo, risposte) viene salvato con il tuo account e letto solo dagli admin dell’hub.",
  "**Recruitment contact:** if you lead a guild and mark it as recruiting, the contact account name you enter is shown publicly on the guild page — the only account name the hub ever shows.":
    "**Contatto per il reclutamento:** se guidi una gilda e la segni come in reclutamento, il nome account di contatto che inserisci viene mostrato pubblicamente nella pagina della gilda — l’unico nome account che l’hub mostra.",
  "Operator and contact: see the [legal notice](/legal). Under the GDPR you can request access, correction or deletion at any time.":
    "Gestore e contatti: vedi le [note legali](/legal). Ai sensi del GDPR puoi chiedere in qualsiasi momento accesso, rettifica o cancellazione dei tuoi dati.",
  "Information according to § 5 DDG (German Digital Services Act).":
    "Informazioni ai sensi del § 5 DDG (legge tedesca sui servizi digitali).",
  "Operator":
    "Gestore",
  "Contact":
    "Contatti",
  "Email":
    "E-mail",
  "Phone":
    "Telefono",
  "Responsible for the content (§ 18 (2) MStV)":
    "Responsabile dei contenuti (§ 18 comma 2 MStV)",
  "The operator details haven’t been filled in yet.":
    "I dati del gestore non sono ancora stati inseriti.",
  "Moderation → Settings → Legal notice":
    "Moderazione → Impostazioni → Note legali",
  "Liability for content":
    "Responsabilità per i contenuti",
  "Raids, guild pages and other entries are posted by players. We check them only when we learn of a problem (report button, Feedback tab) and then remove unlawful content promptly. We can’t guarantee that schedules, team assignments or match data taken from the GW2 API are correct, complete or up to date.":
    "Raid, pagine di gilda e altre voci sono pubblicati dai giocatori. Li verifichiamo solo quando veniamo a conoscenza di un problema (pulsante Segnala, scheda Feedback) e rimuoviamo subito i contenuti illeciti. Non garantiamo che orari, assegnazioni dei team o dati dei matchup presi dall’API di GW2 siano corretti, completi o aggiornati.",
  "Liability for links":
    "Responsabilità per i link",
  "Raid and guild pages can link to external sites (voice servers, guild websites, Discord). Their operators are solely responsible for their content; we had no knowledge of unlawful content when a link was added and remove such links as soon as we become aware of them.":
    "Le pagine di raid e gilde possono rimandare a siti esterni (server vocali, siti di gilda, Discord). I rispettivi gestori sono gli unici responsabili dei contenuti; al momento del collegamento non eravamo a conoscenza di contenuti illeciti e rimuoviamo tali link non appena ne veniamo a conoscenza.",
  "Copyright and trademarks":
    "Diritto d’autore e marchi",
  "WvW Hub is a non-commercial fan project and not affiliated with ArenaNet or NCSOFT. Guild Wars 2, its map art and all related marks are © ArenaNet, LLC / NCSOFT Corporation and used under ArenaNet’s content terms. Everything else on this site — code, texts and design — belongs to its operator unless stated otherwise.":
    "Il WvW Hub è un progetto di fan senza scopo di lucro, non affiliato ad ArenaNet né a NCSOFT. Guild Wars 2, le sue mappe e tutti i marchi correlati sono © ArenaNet, LLC / NCSOFT Corporation e usati secondo le condizioni sui contenuti di ArenaNet. Tutto il resto di questo sito — codice, testi e design — appartiene al gestore, salvo diversa indicazione.",
  "The fastest way to reach the team is the [Feedback](/feedback) tab (verified members). Data protection: see the [privacy page](/privacy).":
    "Il modo più rapido per contattare il team è la scheda [Feedback](/feedback) (membri verificati). Protezione dei dati: vedi la [pagina sulla privacy](/privacy).",
  "Legal notice (Impressum)":
    "Note legali (Impressum)",
  "Shown on the public /legal page. Required for a site run from Germany (§ 5 DDG): name, a postal address where you can be served, and an email address. Stored in the database, not in the code.":
    "Appare nella pagina pubblica /legal. Obbligatorio per un sito gestito dalla Germania (§ 5 DDG): nome, un indirizzo postale valido per le notifiche e un indirizzo e-mail. Salvato nel database, non nel codice.",
  "Name":
    "Nome",
  "Postal address":
    "Indirizzo postale",
  "Phone (optional)":
    "Telefono (facoltativo)",
  "Responsible for content (optional, if not you)":
    "Responsabile dei contenuti (facoltativo, se non sei tu)",
  "Additional information (optional)":
    "Informazioni aggiuntive (facoltative)",
  "Feedback":
    "Feedback",
  "Feedback is open to members verified with a GW2 API key.":
    "Il feedback è riservato ai membri verificati con una chiave API di GW2.",
  "Found a bug, missing a feature, or just want to tell us what you think? We read everything and reply here.":
    "Hai trovato un bug, ti manca una funzione o vuoi semplicemente dirci cosa ne pensi? Leggiamo tutto e rispondiamo qui.",
  "My feedback":
    "Il mio feedback",
  "All feedback (admin)":
    "Tutto il feedback (admin)",
  "Send feedback":
    "Invia feedback",
  "Kind":
    "Tipo",
  "What happened, what would you like, what do you think? The more detail, the better.":
    "Cosa è successo, cosa vorresti, cosa ne pensi? Più dettagli dai, meglio è.",
  "Only the hub admins read this.":
    "Lo leggono solo gli admin dell’hub.",
  "Send":
    "Invia",
  "Thanks! Your feedback was sent.":
    "Grazie! Il tuo feedback è stato inviato.",
  "Your feedback":
    "Il tuo feedback",
  "No feedback yet":
    "Ancora nessun feedback",
  "Your messages and the team’s replies show up here.":
    "Qui compaiono i tuoi messaggi e le risposte del team.",
  "new reply":
    "nuova risposta",
  "Reply":
    "Rispondi",
  "Add a follow-up…":
    "Aggiungi altro…",
  "Delete this feedback thread?":
    "Eliminare questa discussione?",
  "WvW Hub team":
    "Team del WvW Hub",
  "Author":
    "Autore",
  "You":
    "Tu",
  "Text or account…":
    "Testo o account…",
  "{n} thread":
    "{n} discussione",
  "{n} threads":
    "{n} discussioni",
  "{n} unread":
    "{n} da leggere",
  "No feedback matches":
    "Nessun feedback corrisponde",
  "unread":
    "da leggere",
  "Delete this reply?":
    "Eliminare questa risposta?",
  "Reply as the WvW Hub team (the author sees it on their Feedback tab)…":
    "Rispondi come team del WvW Hub (l’autore lo vede nella sua scheda Feedback)…",
  "Mark read":
    "Segna come letto",
  "Delete thread":
    "Elimina discussione",
  "Delete {n} feedback thread(s)?":
    "Eliminare {n} discussioni di feedback?",
  "Bug":
    "Bug",
  "Feature request":
    "Richiesta di funzione",
  "Like":
    "Mi piace",
  "Dislike":
    "Non mi piace",
  "New":
    "Nuovo",
  "Acknowledged":
    "Preso in carico",
  "Planned":
    "Pianificato",
  "Done":
    "Fatto",
  "Declined":
    "Rifiutato",
  "Stored API key":
    "Chiave API salvata",
  "none":
    "nessuna",
  "rejected by ArenaNet":
    "rifiutata da ArenaNet",
  "working":
    "funzionante",
  "No key is stored — after a relink you’ll need to paste one again. Re-verify below to store one.":
    "Nessuna chiave salvata — dopo un relink dovrai incollarne una di nuovo. Verificati di nuovo qui sotto per salvarne una.",
  "Key":
    "Chiave",
  "Permissions":
    "Permessi",
  "Saved":
    "Salvata",
  "Last checked":
    "Ultimo controllo",
  "A key is stored. Its details appear after the next re-check — press “Re-check my team now”.":
    "È salvata una chiave. I dettagli compaiono dopo il prossimo controllo — premi «Ricontrolla il mio team ora».",
  "Encrypted on the server and only used to re-check your team after relinks — it is never sent back to your browser. You stay signed in on this device across refreshes until you sign out.":
    "Cifrata sul server e usata solo per ricontrollare il tuo team dopo i relink — non viene mai rimandata al tuo browser. Su questo dispositivo resti connesso anche dopo un ricaricamento, finché non esci.",
  "Recruitment contact (GW2 account name)":
    "Contatto per il reclutamento (nome account GW2)",
  "Required while recruiting. Shown publicly on the guild page so players know whom to whisper in-game.":
    "Obbligatorio durante il reclutamento. Mostrato pubblicamente nella pagina della gilda così i giocatori sanno a chi sussurrare in gioco.",
  "Interested? Whisper the recruitment contact in-game:":
    "Interessato? Sussurra in gioco al contatto per il reclutamento:",
  "Copied.":
    "Copiato.",
  "Upcoming & active":
    "In arrivo e attivi",
  "Past raids":
    "Raid passati",
  "Past raid — kept for the stats.":
    "Raid passato — conservato per le statistiche.",
  "Delete raid":
    "Elimina raid",
  "Delete run":
    "Elimina sessione",
  "Delete this run with its check-ins and ratings? This cannot be undone.":
    "Eliminare questa sessione con i suoi check-in e le valutazioni? L’azione è irreversibile.",
  "This raid is in the past. As a moderator you can still correct it — the date may stay in the past.":
    "Questo raid è nel passato. Come moderatore puoi comunque correggerlo — la data può restare nel passato.",
  "Legend":
    "Legenda",
  "Marks":
    "Indicatori",
  "more dates":
    "altre date",
  "+{n} more dates in this window":
    "+{n} altre date in questo periodo",
  "The raid lead went live — check in on the run page.":
    "Il leader è in diretta — fai il check-in nella pagina della sessione.",
  "The same weekly raid repeats in this window.":
    "Lo stesso raid settimanale si ripete in questo periodo.",
  "Hover or tap a raid for details.":
    "Passa sopra o tocca un raid per i dettagli.",
  // Commander tag, squad join, guild admin edit, account hint
  "Clear everything": "Cancella tutto",
  "Click a guild to see its page. As leader (👑) you manage its profile and recruitment there. You can post raids for any of them.": "Clicca su una gilda per aprirne la pagina. Come leader (👑) lì gestisci profilo e reclutamento. Puoi pubblicare raid per ognuna.",
  "Commander’s character name": "Nome del personaggio del comandante",
  "Copied": "Copiato",
  "Copy — paste it into the in-game chat to join the squad": "Copia — incollalo nella chat di gioco per unirti alla squadra",
  "Edit guild page (admin)": "Modifica pagina della gilda (admin)",
  "Locked until the relink": "Bloccato fino al relink",
  "Now": "Adesso",
  "Only players verified by API key to be on your team see this — with a copy button next to the raid on the calendar and map. Others never get it.": "Lo vedono solo i giocatori della tua squadra verificati con chiave API — con un pulsante per copiare accanto al raid nel calendario e sulla mappa. Gli altri non lo ricevono mai.",
  "Open the guild page": "Apri la pagina della gilda",
  "Remove every text, link and setting from this guild page? The leader can fill it in again.": "Rimuovere tutti i testi, i link e le impostazioni di questa pagina della gilda? Il leader potrà compilarla di nuovo.",
  "Squad join (in-game)": "Unisciti alla squadra (in gioco)",
  "Tag": "Tag",
  "Tag colour": "Colore del tag",
  "Tag shape": "Forma del tag",
  "The raid’s in-game commander tag (blue commander if none was picked).": "Il tag da comandante del raid in gioco (comandante blu se non ne è stato scelto nessuno).",
  "The tag players look for in-game — shown on the calendar and the matchup map.": "Il tag che i giocatori cercano in gioco — mostrato nel calendario e sulla mappa del matchup.",
  "You can change or remove anything the leader wrote. Name and tag come from the GW2 API — to take the whole page down, suspend it below.": "Puoi modificare o rimuovere tutto ciò che ha scritto il leader. Nome e tag vengono dall’API di GW2 — per rimuovere l’intera pagina, sospendila qui sotto.",
  "You lead this guild — open it to edit the guild page and recruitment": "Guidi questa gilda — aprila per modificare la pagina della gilda e il reclutamento",
  "Your guilds": "Le tue gilde",
  "Your team only: tap to copy the in-game squad join command.": "Solo la tua squadra: tocca per copiare il comando di gioco per unirti alla squadra.",
  "commander tag colour": "colore del tag da comandante",
  "optional": "facoltativo",
  "{color} {shape} tag": "Tag {shape} ({color})",
  "Blue": "Blu",
  "Cyan": "Ciano",
  "Green": "Verde",
  "Magenta": "Magenta",
  "Orange": "Arancione",
  "Purple": "Viola",
  "Red": "Rosso",
  "White": "Bianco",
  "Yellow": "Giallo",
  "Catmander": "Catmander",
  // Remembered devices / staying signed in
  "**Staying signed in:** your browser keeps the sign-in session (a Firebase refresh token) and — if you tick “Remember me” — a random device token, never your API key, so you can sign back in with one click. Both are strictly necessary for the login you asked for. Remove devices on the Account page or with “Sign out & forget this device”; unused device tokens expire after 400 days.": "**Restare connessi:** il tuo browser conserva la sessione (un token di aggiornamento Firebase) e — se spunti «Ricordami» — un token di dispositivo casuale, mai la tua chiave API, così rientri con un clic. Entrambi sono strettamente necessari per l’accesso che hai richiesto. Rimuovi i dispositivi nella pagina Account o con «Esci e dimentica questo dispositivo»; i token inutilizzati scadono dopo 400 giorni.",
  "Continue": "Continua",
  "Continue as {name}": "Continua come {name}",
  "Forget": "Dimentica",
  "Forget all": "Dimentica tutti",
  "Forget every device? Each one then needs the API key again.": "Dimenticare tutti i dispositivi? Ognuno avrà di nuovo bisogno della chiave API.",
  "Forget this device": "Dimentica questo dispositivo",
  "Next time it’s one click — no need to look up your API key again. Untick on shared or public computers.": "La prossima volta basta un clic — non dovrai più cercare la tua chiave API. Togli la spunta su computer condivisi o pubblici.",
  "No remembered devices.": "Nessun dispositivo ricordato.",
  "Remember me on this device": "Ricordami su questo dispositivo",
  "Remembered devices": "Dispositivi ricordati",
  "Sign out & forget this device": "Esci e dimentica questo dispositivo",
  "Signing in…": "Accesso in corso…",
  "The admin session is never remembered on a device — after signing out, enter the admin key again.": "La sessione admin non viene mai ricordata su un dispositivo — dopo l’uscita, inserisci di nuovo la chiave admin.",
  "This device remembers you — no API key needed.": "Questo dispositivo ti riconosce — nessuna chiave API necessaria.",
  "This device stays remembered — one click to sign back in.": "Questo dispositivo resta ricordato — un clic per rientrare.",
  "Use a different API key": "Usa un’altra chiave API",
  "Use this on shared or public computers.": "Usalo su computer condivisi o pubblici.",
  "Welcome back!": "Bentornato!",
  "You stay signed in until you sign out. A remembered device can sign back in with one click — it holds a random device token, never your API key. Unused tokens expire after 400 days.": "Resti connesso finché non esci. Un dispositivo ricordato ti fa rientrare con un clic — contiene un token di dispositivo casuale, mai la tua chiave API. I token inutilizzati scadono dopo 400 giorni.",
  "last used {when}": "ultimo uso {when}",
  "this device": "questo dispositivo",
  "“Delete my data” on the Account page removes your account, API key, remembered devices, check-ins, ratings and feedback and cancels your raids. Aggregated guild statistics stay. Objective claims (public game data) are only logged while a raid is live and purged after 30 days.": "«Elimina i miei dati» nella pagina Account cancella il tuo account, la chiave API, i dispositivi ricordati, i check-in, le valutazioni e il feedback e annulla i tuoi raid. Le statistiche aggregate delle gilde restano. Le rivendicazioni degli obiettivi (dati pubblici del gioco) vengono registrate solo durante un raid in corso ed eliminate dopo 30 giorni.",
  // Share links (rich previews)
  "Copy a link that shows a rich preview in Discord, WhatsApp and other apps": "Copia un link che mostra un’anteprima in Discord, WhatsApp e altre app",
  "Copy this link:": "Copia questo link:",
  "Link copied — paste it in Discord or any chat for a preview with time, map and tag.": "Link copiato — incollalo in Discord o in qualsiasi chat per un’anteprima con orario, mappa e tag.",
  "Link copied. This raid is team-only, so the preview shows no details — your team still gets to the raid.": "Link copiato. Questo raid è solo per la squadra, quindi l’anteprima non mostra dettagli — la tua squadra arriva comunque al raid.",
  "Share": "Condividi",
};

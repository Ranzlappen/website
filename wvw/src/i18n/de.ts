/**
 * German UI strings. Keys are the English source text (see ./index.ts);
 * `{name}` placeholders must be kept. `npm test` fails when a string passed
 * to t() in src/ has no entry here (src/__tests__/i18n.test.ts).
 */
export const de: Record<string, string> = {
  // ── Navigation, layout, footer ─────────────────────────────────────────
  Home: 'Start',
  Calendar: 'Kalender',
  Matchups: 'Matchups',
  Guilds: 'Gilden',
  'My raids': 'Meine Raids',
  Moderation: 'Moderation',
  Account: 'Konto',
  'Sign in': 'Anmelden',
  'Sign out': 'Abmelden',
  Menu: 'Menü',
  'Skip to content': 'Zum Inhalt springen',
  'A community calendar for Guild Wars 2 World vs. World. Built for fun, not for profit.':
    'Ein Community-Kalender für Guild Wars 2 World vs. World. Aus Spaß gebaut, nicht für Profit.',
  'Support on Ko-fi': 'Auf Ko-fi unterstützen',
  'How it works': 'So funktioniert’s',
  'Community rules': 'Community-Regeln',
  Privacy: 'Datenschutz',
  'Community Discord': 'Community-Discord',
  'Fan project, not affiliated with or endorsed by ArenaNet or NCSOFT. Guild Wars 2 and all related marks are trademarks of NCSOFT Corporation. Data from the official GW2 API.':
    'Fanprojekt, nicht mit ArenaNet oder NCSOFT verbunden oder von ihnen unterstützt. Guild Wars 2 und alle zugehörigen Marken sind Marken der NCSOFT Corporation. Daten aus der offiziellen GW2-API.',
  'Legal notice': 'Impressum',
  'Loading…': 'Lädt…',
  Close: 'Schließen',
  days: 'Tage',
  hrs: 'Std.',
  min: 'Min.',
  sec: 'Sek.',
  'Times in': 'Zeiten in',
  yours: 'deine',
  you: 'du',
  yes: 'ja',
  no: 'nein',

  // ── Shared option lists (shared/constants.ts) ──────────────────────────
  'Eternal Battlegrounds': 'Ewige Schlachtfelder',
  'Red Borderlands': 'Rote Grenzlande',
  'Blue Borderlands': 'Blaue Grenzlande',
  'Green Borderlands': 'Grüne Grenzlande',
  'Jumper — cross-map play': 'Jumper — kartenübergreifend',
  EBG: 'EwS',
  'Red BL': 'Rote GL',
  'Blue BL': 'Blaue GL',
  'Green BL': 'Grüne GL',
  Jumper: 'Jumper',
  // Team colours are only used inside sentences ("im roten Drittel", "des roten Teams").
  red: 'roten',
  blue: 'blauen',
  green: 'grünen',
  'Zerg / blob': 'Zerg / Blob',
  'Guild raid': 'Gildenraid',
  Havoc: 'Havoc',
  Roaming: 'Roaming',
  'PPT / objective push': 'PPT / Zielobjekte erobern',
  'Defense / scouting': 'Verteidigung / Scouting',
  'Training / newcomer squad': 'Training / Neulingstrupp',
  'GvG / fight night': 'GvG / Kampfabend',
  Everyone: 'Alle',
  'Only my team': 'Nur mein Team',
  'Listed publicly (also on the matchup map) — voice, goals & notes stay team-only':
    'Öffentlich gelistet (auch auf der Matchup-Karte) — Voice, Ziele & Notizen bleiben im Team',
  'Hidden from other teams entirely': 'Für andere Teams komplett unsichtbar',
  'Open tag — everyone welcome': 'Offener Tag — alle willkommen',
  'Guild members only': 'Nur Gildenmitglieder',
  'Invite / sign-up required': 'Nur mit Einladung / Anmeldung',
  Zerg: 'Zerg',
  'Fight guild': 'Kampfgilde',
  PPT: 'PPT',
  GvG: 'GvG',
  Casual: 'Gelegenheitsspieler',
  'Newcomer-friendly': 'Neulingsfreundlich',
  Discord: 'Discord',
  TeamSpeak: 'TeamSpeak',
  Mumble: 'Mumble',
  Other: 'Sonstiges',
  Organisation: 'Organisation',
  Communication: 'Kommunikation',
  Fun: 'Spaß',
  'Fake / impersonation': 'Fake / Identitätsmissbrauch',
  Spam: 'Spam',
  'Harassment / toxicity': 'Belästigung / toxisches Verhalten',
  'Cheating / ToS violation': 'Cheaten / Regelverstoß gegen ArenaNet',
  'Spying / leaking comms': 'Spionage / Weitergabe von Comms',
  'Inappropriate content': 'Unangemessene Inhalte',
  Sun: 'So',
  Mon: 'Mo',
  Tue: 'Di',
  Wed: 'Mi',
  Thu: 'Do',
  Fri: 'Fr',
  Sat: 'Sa',
  logs: 'Logs',
  voice: 'Voice',
  checkins: 'Check-ins',
  reported: 'Angabe des Kommandeurs',
  cancelled: 'abgesagt',
  'on hold': 'pausiert',
  suspended: 'gesperrt',
  // validateSchedule (shared/time.ts)
  'Schedule is required.': 'Ein Zeitplan ist erforderlich.',
  'Unknown time zone.': 'Unbekannte Zeitzone.',
  'Date must be YYYY-MM-DD.': 'Das Datum muss JJJJ-MM-TT sein.',
  'Time must be HH:MM (24h).': 'Die Uhrzeit muss HH:MM (24 h) sein.',
  'Duration must be between 15 minutes and 12 hours.': 'Die Dauer muss zwischen 15 Minuten und 12 Stunden liegen.',
  'Repeat must be none or weekly.': 'Wiederholung muss „keine“ oder „wöchentlich“ sein.',
  'Pick at least one weekday.': 'Wähle mindestens einen Wochentag.',
  'End date must be YYYY-MM-DD.': 'Das Enddatum muss JJJJ-MM-TT sein.',
  'End date is before the start date.': 'Das Enddatum liegt vor dem Startdatum.',

  // ── Community rules (shared/constants.ts COMMUNITY_RULES) ──────────────
  '**1. Be respectful.** No harassment, hate speech, slurs, threats or personal attacks — across *all* teams. Banter is fine; targeting people is not.':
    '**1. Sei respektvoll.** Keine Belästigung, Hassrede, Beleidigungen, Drohungen oder persönlichen Angriffe — gegenüber *allen* Teams. Frotzeleien sind okay, Leute gezielt fertigmachen nicht.',
  '**2. No spying or comms leaking.** Don’t share another team’s raid details, voice channels or plans, and don’t join enemy comms. Team-only details stay with that team.':
    '**2. Keine Spionage, keine Comms-Leaks.** Gib keine Raid-Details, Voice-Kanäle oder Pläne anderer Teams weiter und tritt keinen gegnerischen Comms bei. Team-interne Details bleiben im Team.',
  '**3. Follow ArenaNet’s rules.** No cheats, exploits, botting, account sharing/selling, or third-party tools ArenaNet prohibits. arcdps-style tools within ArenaNet’s policy are fine.':
    '**3. Halte dich an ArenaNets Regeln.** Keine Cheats, Exploits, Bots, kein Account-Sharing/-Verkauf und keine von ArenaNet verbotenen Drittanbieter-Tools. Tools wie arcdps im Rahmen von ArenaNets Richtlinien sind okay.',
  '**4. No call-out or drama threads.** Problems with a guild or commander go to the report button on the WvW Hub or to a moderator — not into public channels.':
    '**4. Keine Anprangerung, kein Drama.** Probleme mit einer Gilde oder einem Kommandeur gehören zum Melden-Button im WvW Hub oder zu einem Moderator — nicht in öffentliche Kanäle.',
  '**5. No doxxing, no account names.** Don’t post other people’s account names, real names, IPs or private info. The Hub only ever shows guild tags — keep it that way.':
    '**5. Kein Doxxing, keine Accountnamen.** Poste keine Accountnamen, Klarnamen, IPs oder privaten Infos anderer. Der Hub zeigt nur Gildenkürzel — und so bleibt es.',
  '**6. Never post API keys.** Not yours, not anyone’s — a key is a login. Paste it only into the WvW Hub sign-in form.':
    '**6. Poste niemals API-Schlüssel.** Weder deinen noch fremde — ein Schlüssel ist ein Login. Füge ihn nur ins Anmeldeformular des WvW Hub ein.',
  '**7. No spam or advertising.** Recruit through your guild page, not raid posts. No unrelated links, selling, or RMT.':
    '**7. Kein Spam, keine Werbung.** Rekrutiere über deine Gildenseite, nicht über Raid-Einträge. Keine themenfremden Links, kein Verkauf, kein RMT.',
  '**8. Honest raid posts.** Only schedule raids you actually intend to lead, for a guild you actually lead for. Fake or impersonating posts get the guild page suspended.':
    '**8. Ehrliche Raid-Einträge.** Plane nur Raids, die du wirklich leiten willst, für eine Gilde, für die du wirklich leitest. Fake- oder Fremd-Einträge führen zur Sperrung der Gildenseite.',
  '**9. Tag your raid’s language honestly** so players know what to expect on comms.':
    '**9. Gib die Sprache deines Raids ehrlich an**, damit alle wissen, was sie im Voice erwartet.',
  '**10. Moderators have the final word.** Disagree? DM a moderator calmly. Ban evasion = permanent ban.':
    '**10. Moderatoren haben das letzte Wort.** Anderer Meinung? Schreib einem Moderator in Ruhe eine DM. Umgehung einer Sperre = dauerhafte Sperre.',

  // ── Home ───────────────────────────────────────────────────────────────
  'Who’s tagging tonight?': 'Wer taggt heute Abend?',
  'Every planned WvW raid on every team — posted by API-verified players, shown in your time zone, on the matchup map or week by week from Friday reset.':
    'Jeder geplante WvW-Raid aller Teams — eingetragen von API-verifizierten Spielern, in deiner Zeitzone, auf der Matchup-Karte oder Woche für Woche ab dem Freitags-Reset.',
  'Open the calendar': 'Kalender öffnen',
  'Sign in with your GW2 API key': 'Mit deinem GW2-API-Schlüssel anmelden',
  'Post a raid': 'Raid eintragen',
  '+ Post a raid': '+ Raid eintragen',
  'Next relink ({region})': 'Nächster Relink ({region})',
  'Weekly reset': 'Wöchentlicher Reset',
  'Live now': 'Jetzt live',
  'Nobody is live right now': 'Gerade ist niemand live',
  'Raid leads go live with the button on their raid page.': 'Raidleiter gehen über den Button auf ihrer Raid-Seite live.',
  'Coming up (next 36h)': 'Demnächst (nächste 36 h)',
  'Full calendar →': 'Ganzer Kalender →',
  'No raids scheduled yet': 'Noch keine Raids geplant',
  'Be the first: any verified guild member can post a raid.': 'Sei der Erste: Jedes verifizierte Gildenmitglied kann einen Raid eintragen.',
  'Details →': 'Details →',
  'Tier {n}': 'Tier {n}',
  Map: 'Karte',
  'Recently finished': 'Kürzlich beendet',
  'No finished raids in the last 24h.': 'Keine beendeten Raids in den letzten 24 h.',

  // ── Calendar + matchup map ─────────────────────────────────────────────
  'Raid calendar': 'Raid-Kalender',
  'Every planned raid — on the matchup map or week by week from reset. Voice and goals are visible to verified members of the same team.':
    'Jeder geplante Raid — auf der Matchup-Karte oder Woche für Woche ab Reset. Voice und Ziele sehen nur verifizierte Mitglieder desselben Teams.',
  Day: 'Tag',
  Week: 'Woche',
  Link: 'Link',
  Month: 'Monat',
  Matchup: 'Matchup',
  Team: 'Team',
  'All teams': 'Alle Teams',
  'My team': 'Mein Team',
  Type: 'Art',
  'All types': 'Alle Arten',
  Language: 'Sprache',
  Any: 'Alle',
  'All maps': 'Alle Karten',
  'No map filter': 'Kein Kartenfilter',
  'Cross-map play — hopping between maps': 'Kartenübergreifend — wechselt zwischen den Karten',
  'Shared centre map': 'Gemeinsame Mittelkarte',
  '{team}’s home': 'Heimat von {team}',
  'Home of the {color} team': 'Heimat des {color} Teams',
  'Jumper — cross-map play.': 'Jumper — kartenübergreifend.',
  'The squad hops between maps wherever it’s needed (defending, chasing fights, map-hopping havoc). It shows in the Jumper section of the matchup map.':
    'Der Trupp wechselt die Karte, wo er gebraucht wird (verteidigen, Kämpfe suchen, Havoc über mehrere Karten). Er erscheint im Jumper-Bereich der Matchup-Karte.',
  'On the matchup map your raid shows in the {color} third — the side of your team ({team}) this week.':
    'Auf der Matchup-Karte erscheint dein Raid im {color} Drittel — der Seite deines Teams ({team}) in dieser Woche.',
  'On the matchup map your raid shows in the third of your team’s colour.': 'Auf der Matchup-Karte erscheint dein Raid im Drittel der Farbe deines Teams.',
  'Now + 3h': 'Jetzt + 3 h',
  Today: 'Heute',
  'Until reset': 'Bis zum Reset',
  'reset {time}': 'Reset {time}',
  '{n} raid': '{n} Raid',
  '{n} raids': '{n} Raids',
  '+{n} more': '+{n} weitere',
  LIVE: 'LIVE',
  'Posted by the guild leader': 'Vom Gildenleiter eingetragen',
  'Team-only raid — hidden from other teams': 'Team-Raid — für andere Teams unsichtbar',
  'A raid sits in the third of the team that organises it. 🔒 = only that team can see it.':
    'Ein Raid steht im Drittel des Teams, das ihn organisiert. 🔒 = nur dieses Team sieht ihn.',
  'No jumper raids.': 'Keine Jumper-Raids.',
  'No matchup data yet': 'Noch keine Matchup-Daten',
  'The hub fills matchups from the GW2 API every 5 minutes.': 'Der Hub lädt die Matchups alle 5 Minuten aus der GW2-API.',
  Previous: 'Zurück',
  Next: 'Weiter',
  'This week': 'Diese Woche',
  'This month': 'Dieser Monat',
  'Link since {time}': 'Link seit {time}',
  'Current link': 'Aktueller Link',
  'relink {time}': 'Relink {time}',
  'from reset {time}': 'ab Reset {time}',
  'until reset {time}': 'bis Reset {time}',
  'No raids.': 'Keine Raids.',
  'Before reset · old matchup': 'Vor dem Reset · altes Matchup',
  'After reset · new matchup': 'Nach dem Reset · neues Matchup',
  'until {time}': 'bis {time}',
  'from {time}': 'ab {time}',
  'Weekly reset {time} — new matchup': 'Wöchentlicher Reset {time} — neues Matchup',
  'Nothing planned this week for this filter': 'Für diesen Filter ist diese Woche nichts geplant',
  'Try “All teams”, another week — or post the first raid.': 'Versuch „Alle Teams“, eine andere Woche — oder trag den ersten Raid ein.',
  'Week {n}': 'Woche {n}',
  'Reset {time}': 'Reset {time}',
  'current matchup': 'aktuelles Matchup',
  'The start of this link is shown once the hub has observed a relink; until then the view starts at this week’s reset.':
    'Der Beginn dieses Links wird angezeigt, sobald der Hub einen Relink beobachtet hat; bis dahin beginnt die Ansicht mit dem Reset dieser Woche.',
  'Add these raids to Google / Apple / Outlook Calendar': 'Diese Raids zu Google / Apple / Outlook Kalender hinzufügen',
  Subscribe: 'Abonnieren',

  // ── Subscribe dialog ───────────────────────────────────────────────────
  'Subscribe: {scope}': 'Abonnieren: {scope}',
  'This adds a live calendar feed to your own calendar app. New, changed and cancelled raids show up there automatically — and your calendar app sends the reminders. The website itself doesn’t send notifications.':
    'Damit fügst du deiner eigenen Kalender-App einen Live-Kalenderfeed hinzu. Neue, geänderte und abgesagte Raids erscheinen dort automatisch — und deine Kalender-App erinnert dich. Die Website selbst verschickt keine Benachrichtigungen.',
  Reminder: 'Erinnerung',
  'No reminder': 'Keine Erinnerung',
  '{n} minutes before': '{n} Minuten vorher',
  '1 hour before': '1 Stunde vorher',
  '2 hours before': '2 Stunden vorher',
  'Or copy the feed URL (any calendar app: “add calendar from URL”)': 'Oder kopiere die Feed-URL (jede Kalender-App: „Kalender per URL hinzufügen“)',
  Copy: 'Kopieren',
  'Feed URL copied.': 'Feed-URL kopiert.',
  'Copy failed — select the URL and copy it manually.': 'Kopieren fehlgeschlagen — markiere die URL und kopiere sie von Hand.',
  'Google Calendar ignores reminders inside feeds: open the calendar’s settings → “Event notifications” to add one. It refreshes subscribed calendars every few hours.':
    'Google Kalender ignoriert Erinnerungen aus Feeds: öffne die Einstellungen des Kalenders → „Terminbenachrichtigungen“, um eine hinzuzufügen. Abonnierte Kalender aktualisiert Google alle paar Stunden.',
  'Apple Calendar: keep “Remove alerts” unticked when subscribing, or the reminder is dropped.':
    'Apple Kalender: Lass beim Abonnieren „Hinweise entfernen“ deaktiviert, sonst fällt die Erinnerung weg.',
  'The feed only contains public raids (guild, time, map, type) — never voice links or team-only raids.':
    'Der Feed enthält nur öffentliche Raids (Gilde, Zeit, Karte, Art) — nie Voice-Links oder Team-Raids.',

  // ── Raid editor ────────────────────────────────────────────────────────
  'Edit raid': 'Raid bearbeiten',
  'Sign in with your GW2 API key to post raids.': 'Melde dich mit deinem GW2-API-Schlüssel an, um Raids einzutragen.',
  'Sign in →': 'Anmelden →',
  'Raid updated.': 'Raid aktualisiert.',
  'Raid posted to the calendar!': 'Raid im Kalender eingetragen!',
  'Public: guild, team, time, map, type, tag and languages. Team-only: squad join, voice, goals, size, builds and notes.':
    'Öffentlich: Gilde, Team, Zeit, Karte, Art, Tag und Sprachen. Nur fürs Team: Trupp-Beitritt, Voice, Ziele, Größe, Builds und Notizen.',
  Basics: 'Grundlagen',
  Guild: 'Gilde',
  'You lead this guild — the raid shows as ✓ official.': 'Du leitest diese Gilde — der Raid erscheint als ✓ offiziell.',
  'Any guild member can post; only the guild leader’s raids carry the ✓ official badge.':
    'Jedes Gildenmitglied kann eintragen; nur Raids des Gildenleiters tragen das Abzeichen ✓ offiziell.',
  Title: 'Titel',
  'Raid type': 'Raid-Art',
  'Who can join': 'Wer mitmachen kann',
  'Who can see this raid': 'Wer diesen Raid sieht',
  'Languages (max 4)': 'Sprachen (max. 4)',
  When: 'Wann',
  Weekly: 'Wöchentlich',
  'One-off': 'Einmalig',
  Starting: 'Ab',
  Date: 'Datum',
  'Start time': 'Startzeit',
  'Duration (min)': 'Dauer (Min.)',
  'Your time zone': 'Deine Zeitzone',
  Days: 'Tage',
  'Until (optional)': 'Bis (optional)',
  'Preview ({tz})': 'Vorschau ({tz})',
  'No dates in the next 30 days.': 'Keine Termine in den nächsten 30 Tagen.',
  'Where — pick the map, or Jumper for cross-map play': 'Wo — wähle die Karte oder Jumper für kartenübergreifendes Spiel',
  'Selected:': 'Gewählt:',
  'Team-only details': 'Nur fürs Team',
  'Expected squad size': 'Erwartete Truppgröße',
  'Voice platform': 'Voice-Plattform',
  'Voice link': 'Voice-Link',
  Goals: 'Ziele',
  'Defend home BL, push SMC after reset, train new tags…': 'Heimat-GL verteidigen, nach dem Reset SMC angreifen, neue Tags einlernen…',
  'Builds / comp link': 'Link zu Builds / Aufstellung',
  Notes: 'Notizen',
  'Meet at spawn 15 min early, mic optional…': 'Treffpunkt 15 Min. vorher am Spawn, Mikro optional…',
  Cancel: 'Abbrechen',
  'Saving…': 'Speichert…',
  'Save changes': 'Änderungen speichern',
  'Post raid': 'Raid eintragen',

  // ── Raid page ──────────────────────────────────────────────────────────
  Raid: 'Raid',
  'This raid doesn’t exist anymore, or it’s a team-only raid of another team.': 'Diesen Raid gibt es nicht mehr, oder er ist ein Team-Raid eines anderen Teams.',
  'Back to the calendar': 'Zurück zum Kalender',
  'You are live! Players on your team can now check in.': 'Du bist live! Spieler deines Teams können jetzt einchecken.',
  'Cancel this raid?': 'Diesen Raid absagen?',
  'Raid cancelled.': 'Raid abgesagt.',
  'official guild raid': 'offizieller Gildenraid',
  'Listed by the hub moderators from the guild’s public schedule. Any member of the guild can edit it and take it over.':
    'Von den Hub-Moderatoren aus dem öffentlichen Plan der Gilde eingetragen. Jedes Gildenmitglied kann ihn bearbeiten und übernehmen.',
  'listed by moderators': 'von Moderatoren eingetragen',
  'member raid': 'Mitglieder-Raid',
  'team only': 'nur Team',
  'This raid is live right now —': 'Dieser Raid ist gerade live —',
  'open the run to check in': 'zum Einchecken den Lauf öffnen',
  Where: 'Wo',
  'Shows in the Jumper section of the matchup map, in the {color} column.': 'Erscheint im Jumper-Bereich der Matchup-Karte, in der {color} Spalte.',
  'Shows in the {color} third on the matchup map — the side of the organising team this week.':
    'Erscheint auf der Matchup-Karte im {color} Drittel — der Seite des organisierenden Teams in dieser Woche.',
  'Not in a current matchup.': 'In keinem aktuellen Matchup.',
  'Open the matchup map →': 'Matchup-Karte öffnen →',
  'Next dates': 'Nächste Termine',
  'Add this date to your calendar': 'Diesen Termin zu deinem Kalender hinzufügen',
  'No upcoming dates.': 'Keine anstehenden Termine.',
  'Subscribe to all [{tag}] raids': 'Alle [{tag}]-Raids abonnieren',
  'Adds every public raid of this guild to your own calendar app, which then reminds you.':
    'Fügt jeden öffentlichen Raid dieser Gilde zu deiner Kalender-App hinzu, die dich dann erinnert.',
  'Voice channel, goals, expected squad size and notes are shown only to verified members of this raid’s team.':
    'Voice-Kanal, Ziele, erwartete Truppgröße und Notizen sehen nur verifizierte Mitglieder des Teams dieses Raids.',
  'You’re verified on another team — these details stay with the raid’s own team.': 'Du bist in einem anderen Team verifiziert — diese Details bleiben beim Team des Raids.',
  'Verify your GW2 account': 'Verifiziere deinen GW2-Account',
  ' to see details for raids on your team.': ', um Details zu Raids deines Teams zu sehen.',
  'Expected squad': 'Erwarteter Trupp',
  Voice: 'Voice',
  join: 'beitreten',
  'Builds / comp': 'Builds / Aufstellung',
  'Please don’t share these outside the team.': 'Bitte gib das nicht außerhalb des Teams weiter.',
  'Commander tools': 'Kommandeur-Werkzeuge',
  'This raid was listed by the moderators. Editing it makes you its commander.': 'Dieser Raid wurde von den Moderatoren eingetragen. Wenn du ihn bearbeitest, wirst du sein Kommandeur.',
  'Go live': 'Live gehen',
  Edit: 'Bearbeiten',
  'Cancel raid': 'Raid absagen',

  // ── Cards ──────────────────────────────────────────────────────────────
  official: 'offiziell',
  'Only visible to verified members of this team': 'Nur für verifizierte Mitglieder dieses Teams sichtbar',
  ended: 'beendet',
  'live for {d}': 'live seit {d}',
  '{n} checked in': '{n} eingecheckt',
  '{n} players': '{n} Spieler',

  // ── Account ────────────────────────────────────────────────────────────
  Open: 'Öffne',
  'Name it': 'Nenne ihn',
  copy: 'kopieren',
  'keys made for other tools aren’t accepted.': 'Schlüssel für andere Tools werden nicht akzeptiert.',
  'Tick account, guilds and wvw (nothing else is needed), create it and paste it below.':
    'Hake account, guilds und wvw an (mehr wird nicht gebraucht), erstelle ihn und füge ihn unten ein.',
  'GW2 API key': 'GW2-API-Schlüssel',
  'Checking…': 'Prüfe…',
  'Your stored key no longer works — paste a new key below to re-verify.': 'Dein gespeicherter Schlüssel funktioniert nicht mehr — füge unten einen neuen ein, um dich neu zu verifizieren.',
  'Re-checked with the GW2 API.': 'Mit der GW2-API neu geprüft.',
  'Your team changed.': 'Dein Team hat sich geändert.',
  'Your Guild Wars 2 API key is your login — it also verifies your team, guilds and commander tag.':
    'Dein Guild-Wars-2-API-Schlüssel ist dein Login — er bestätigt auch dein Team, deine Gilden und dein Kommandeur-Abzeichen.',
  'Signed in and verified!': 'Angemeldet und verifiziert!',
  'The key is stored encrypted and only used to re-check your team after each relink. Your account name is never shown publicly — raids only show guild tags.':
    'Der Schlüssel wird verschlüsselt gespeichert und nur genutzt, um dein Team nach jedem Relink neu zu prüfen. Dein Accountname wird nie öffentlich angezeigt — Raids zeigen nur Gildenkürzel.',
  'Your account record is missing — sign out and in again.': 'Dein Kontodatensatz fehlt — melde dich ab und wieder an.',
  'Admin session': 'Admin-Sitzung',
  'Signed in with the admin access key.': 'Mit dem Admin-Zugangsschlüssel angemeldet.',
  'You can see every team’s raids — including team-only raids with their voice and goals — and use the Moderation tools (reports, raid import, settings, moderators).':
    'Du siehst die Raids aller Teams — auch Team-Raids mit Voice und Zielen — und kannst die Moderations-Werkzeuge nutzen (Meldungen, Raid-Import, Einstellungen, Moderatoren).',
  'This session has no GW2 account, so it can’t post raids itself (use Moderation → Import to list raids). To post, sign out and sign in with your own API key — put your account name in WVW_SECRETS.adminAccounts to keep admin rights there too.':
    'Diese Sitzung hat keinen GW2-Account und kann daher selbst keine Raids eintragen (nutze Moderation → Import, um Raids zu listen). Zum Eintragen melde dich ab und mit deinem eigenen API-Schlüssel an — trag deinen Accountnamen in WVW_SECRETS.adminAccounts ein, um dort ebenfalls Admin-Rechte zu haben.',
  'Your account': 'Dein Konto',
  'visible only to you': 'nur für dich sichtbar',
  'A relink happened and we couldn’t re-check your team automatically (the stored key was removed or is invalid). Paste a key below to re-verify — until then your raids are on hold.':
    'Es gab einen Relink und wir konnten dein Team nicht automatisch neu prüfen (der gespeicherte Schlüssel wurde entfernt oder ist ungültig). Füge unten einen Schlüssel ein, um dich neu zu verifizieren — bis dahin sind deine Raids pausiert.',
  'Your account isn’t on a WvW team right now (no recent WvW activity or no WvW guild selected). You can browse, but posting raids needs a team.':
    'Dein Account ist gerade in keinem WvW-Team (keine aktuelle WvW-Aktivität oder keine WvW-Gilde gewählt). Du kannst stöbern, aber zum Eintragen von Raids brauchst du ein Team.',
  Verified: 'Verifiziert',
  Verification: 'Verifizierung',
  'Ask the GW2 API again for your team, guilds and commander tag (uses your stored key).':
    'Frag die GW2-API erneut nach deinem Team, deinen Gilden und deinem Kommandeur-Abzeichen (nutzt deinen gespeicherten Schlüssel).',
  'Re-check my team now': 'Mein Team jetzt neu prüfen',
  'Current team': 'Aktuelles Team',
  'checked {when}': 'geprüft {when}',
  'Commander tag': 'Kommandeur-Abzeichen',
  'After every relink the hub re-checks everyone automatically within about an hour and moves your raids to your new team. Use the button if you want it right now.':
    'Nach jedem Relink prüft der Hub alle innerhalb von etwa einer Stunde automatisch neu und verschiebt deine Raids in dein neues Team. Nutze den Button, wenn du es sofort willst.',
  'Re-verify with a new key': 'Mit neuem Schlüssel neu verifizieren',
  'Re-verify': 'Neu verifizieren',
  'Re-verified.': 'Neu verifiziert.',
  Preferences: 'Einstellungen',
  'Default time zone for raids you post': 'Standard-Zeitzone für deine Raids',
  'Use my browser ({tz})': 'Browser verwenden ({tz})',
  'Saved.': 'Gespeichert.',
  'Your data': 'Deine Daten',
  'Stored API key deleted.': 'Gespeicherter API-Schlüssel gelöscht.',
  'Forget my API key': 'Meinen API-Schlüssel vergessen',
  'Delete your WvW Hub account and data? Your raids are cancelled. This cannot be undone.':
    'Dein WvW-Hub-Konto und deine Daten löschen? Deine Raids werden abgesagt. Das kann nicht rückgängig gemacht werden.',
  'Your data was deleted.': 'Deine Daten wurden gelöscht.',
  'Delete my data': 'Meine Daten löschen',
  'Also delete the key on account.arena.net if you no longer use it.': 'Lösche den Schlüssel auch auf account.arena.net, wenn du ihn nicht mehr brauchst.',
  'What we store': 'Was wir speichern',

  // ── Guilds ─────────────────────────────────────────────────────────────
  'Guild directory': 'Gildenverzeichnis',
  'Active WvW guilds, from public objective claims and verified guild pages. Activity = objectives claimed in the last 4 weeks.':
    'Aktive WvW-Gilden, aus öffentlichen Zielobjekt-Beanspruchungen und verifizierten Gildenseiten. Aktivität = beanspruchte Zielobjekte der letzten 4 Wochen.',
  Search: 'Suche',
  'Tag or name…': 'Kürzel oder Name…',
  Playstyle: 'Spielstil',
  Recruiting: 'Rekrutiert',
  Sort: 'Sortierung',
  'Sort: activity': 'Sortieren: Aktivität',
  'Sort: holding now': 'Sortieren: hält gerade',
  'Sort: upcoming raids': 'Sortieren: anstehende Raids',
  'Sort: tag A–Z': 'Sortieren: Kürzel A–Z',
  'Could not load guilds: {error}': 'Gilden konnten nicht geladen werden: {error}',
  'No guilds match': 'Keine passenden Gilden',
  'The directory fills automatically from objective claims every few minutes.': 'Das Verzeichnis füllt sich alle paar Minuten automatisch aus Zielobjekt-Beanspruchungen.',
  'Claims (4w)': 'Beanspr. (4 W.)',
  Holding: 'Hält',
  Raids: 'Raids',
  Style: 'Stil',
  'Last seen': 'Zuletzt gesehen',
  'Claimed by its verified guild leader': 'Von ihrem verifizierten Gildenleiter übernommen',
  recruiting: 'rekrutiert',
  'Showing 300 of {n} — refine the filters.': '300 von {n} angezeigt — verfeinere die Filter.',
  'Objectives claimed per week (last 8 weeks)': 'Beanspruchte Zielobjekte pro Woche (letzte 8 Wochen)',
  'Guild page saved.': 'Gildenseite gespeichert.',
  'Guild page (you lead this guild)': 'Gildenseite (du leitest diese Gilde)',
  'About the guild': 'Über die Gilde',
  Playstyles: 'Spielstile',
  Languages: 'Sprachen',
  'Main time zone': 'Haupt-Zeitzone',
  'We’re recruiting': 'Wir rekrutieren',
  'Public Discord invite': 'Öffentlicher Discord-Einladungslink',
  Website: 'Website',
  'Save guild page': 'Gildenseite speichern',
  'Every member of the guild can post raids for it; raids you post as leader show ✓ official.':
    'Jedes Mitglied der Gilde kann Raids für sie eintragen; deine Raids als Leiter erscheinen als ✓ offiziell.',
  'Guild not found': 'Gilde nicht gefunden',
  'It appears here once it claims an objective or a member verifies.': 'Sie erscheint hier, sobald sie ein Zielobjekt beansprucht oder ein Mitglied sich verifiziert.',
  'leader verified': 'Leiter verifiziert',
  'leader not signed in': 'Leiter nicht angemeldet',
  'last claim {when}': 'letzte Beanspruchung {when}',
  About: 'Über uns',
  'Upcoming raids': 'Anstehende Raids',
  'No raids scheduled': 'Keine Raids geplant',
  'Recent runs': 'Letzte Läufe',
  'No runs recorded yet': 'Noch keine Läufe aufgezeichnet',
  Activity: 'Aktivität',
  'Claims (4 weeks)': 'Beanspruchungen (4 Wochen)',
  'Holding now': 'Hält gerade',
  'From public objective claims (GW2 API). Fight-focused guilds that rarely claim show low here.':
    'Aus öffentlichen Zielobjekt-Beanspruchungen (GW2-API). Kampfgilden, die selten beanspruchen, erscheinen hier niedrig.',
  'Raid stats (30 days)': 'Raid-Statistik (30 Tage)',
  Runs: 'Läufe',
  'Avg duration': 'Ø Dauer',
  'Avg squad': 'Ø Trupp',
  'Avg team K/D': 'Ø Team-K/D',
  'on the raid’s map(s)': 'auf der/den Karte(n) des Raids',
  'Ratings (90 days)': 'Bewertungen (90 Tage)',
  'From {n} verified attendees who checked in. Each rater counts once.': 'Von {n} verifizierten Teilnehmern, die eingecheckt haben. Jede Person zählt einmal.',
  'Ratings appear once {n} different verified attendees have rated this guild’s raids.':
    'Bewertungen erscheinen, sobald {n} verschiedene verifizierte Teilnehmer die Raids dieser Gilde bewertet haben.',
  'Guild Discord': 'Gilden-Discord',
  'You’re a member — you can post raids for this guild.': 'Du bist Mitglied — du kannst Raids für diese Gilde eintragen.',

  // ── Matchups ───────────────────────────────────────────────────────────
  'ends {when}': 'endet {when}',
  Score: 'Punkte',
  'Camps / towers / keeps / castle owned': 'Gehaltene Lager / Türme / Feste / Schloss',
  Owned: 'Gehalten',
  'Distinct guilds holding a claim right now': 'Verschiedene Gilden, die gerade etwas beanspruchen',
  Claims: 'Beanspr.',
  'Guilds that selected this team as their WvW team': 'Gilden, die dieses Team als WvW-Team gewählt haben',
  'Per map': 'Pro Karte',
  'Live from the GW2 API': 'Live aus der GW2-API',
  'updated {when}': 'aktualisiert {when}',
  'Could not load matchups: {error}': 'Matchups konnten nicht geladen werden: {error}',
  'Next relink (team assignment)': 'Nächster Relink (Teamzuteilung)',
  'WvW guild selection lockout': 'Sperre der WvW-Gildenwahl',

  // ── My raids ───────────────────────────────────────────────────────────
  'Verify first on your Account page.': 'Verifiziere dich zuerst auf deiner Konto-Seite.',
  'Raids you post appear on the calendar and the matchup map; voice, goals and notes only for your team. Go live from a raid page.':
    'Deine Raids erscheinen im Kalender und auf der Matchup-Karte; Voice, Ziele und Notizen nur für dein Team. Live gehst du über die Raid-Seite.',
  'Live in your guilds': 'Live in deinen Gilden',
  'hidden by moderators': 'von Moderatoren ausgeblendet',
  'You haven’t posted any raids yet': 'Du hast noch keine Raids eingetragen',
  'Post one — weekly raids only need to be set up once.': 'Trag einen ein — wöchentliche Raids musst du nur einmal anlegen.',

  // ── Runs ───────────────────────────────────────────────────────────────
  run: 'Lauf',
  Run: 'Lauf',
  'Run not found.': 'Lauf nicht gefunden.',
  'scheduled raid →': 'geplanter Raid →',
  'Started {when}': 'Gestartet {when}',
  'Checked in': 'Eingecheckt',
  'objectives by the guild': 'Zielobjekte durch die Gilde',
  Duration: 'Dauer',
  Squad: 'Trupp',
  'from {source}': 'aus {source}',
  Results: 'Ergebnisse',
  'Team K/D on map': 'Team-K/D auf der Karte',
  '{k} K / {d} D (whole team)': '{k} K / {d} T (ganzes Team)',
  'no samples': 'keine Messwerte',
  'Objectives claimed': 'Beanspruchte Zielobjekte',
  'by this guild': 'durch diese Gilde',
  Logs: 'Logs',
  '{n} min of fights': '{n} Min. Kämpfe',
  'Squad kills': 'Kills des Trupps',
  'Squad deaths': 'Tode des Trupps',
  'Team K/D covers everyone on the team on that map during the window — context, not the squad’s own score. Squad numbers come from uploaded arcdps logs (player names are discarded).':
    'Die Team-K/D umfasst alle Spieler des Teams auf dieser Karte im Zeitraum — Kontext, nicht die Leistung des Trupps. Truppzahlen stammen aus hochgeladenen arcdps-Logs (Spielernamen werden verworfen).',
  'Sign in and verify to check in to raids and rate them afterwards.': 'Melde dich an und verifiziere dich, um bei Raids einzuchecken und sie danach zu bewerten.',
  ' to check in.': ', um einzuchecken.',
  'Joining this raid?': 'Machst du bei diesem Raid mit?',
  'You’re checked in. You can rate the raid for {n}h after it ends.': 'Du bist eingecheckt. Du kannst den Raid nach dem Ende {n} h lang bewerten.',
  'Checked in ✋': 'Eingecheckt ✋',
  'Check in': 'Einchecken',
  'Check-in is for verified players on this raid’s team.': 'Einchecken können verifizierte Spieler aus dem Team dieses Raids.',
  'Your rating': 'Deine Bewertung',
  'Rate this raid': 'Diesen Raid bewerten',
  'Thanks for rating!': 'Danke fürs Bewerten!',
  'Update rating': 'Bewertung aktualisieren',
  'Submit rating': 'Bewertung abschicken',
  'The rating window has closed.': 'Der Bewertungszeitraum ist vorbei.',
  'Anonymous. Shown only as guild averages once {n}+ attendees rated.': 'Anonym. Nur als Gildendurchschnitt sichtbar, sobald {n}+ Teilnehmer bewertet haben.',
  Commander: 'Kommandeur',
  'Peak squad size you saw': 'Größte Truppstärke, die du gesehen hast',
  'dps.report links (space separated)': 'dps.report-Links (durch Leerzeichen getrennt)',
  'Upload your arcdps WvW logs to dps.report — we only keep counts, never names.': 'Lade deine arcdps-WvW-Logs auf dps.report hoch — wir behalten nur Zahlen, nie Namen.',
  'Run ended — stats computed.': 'Lauf beendet — Statistik berechnet.',
  'End run': 'Lauf beenden',
  'Logs added.': 'Logs hinzugefügt.',
  'Add logs': 'Logs hinzufügen',

  // ── Report dialog ──────────────────────────────────────────────────────
  'Report sent to the moderators. Thank you!': 'Meldung an die Moderatoren geschickt. Danke!',
  Report: 'Melden',
  'Report this raid': 'Diesen Raid melden',
  'Report this guild': 'Diese Gilde melden',
  'Report this run': 'Diesen Lauf melden',
  'Moderators review every report. They see the reason and your note — not who you are, and you never see who the commander is.':
    'Moderatoren prüfen jede Meldung. Sie sehen den Grund und deine Notiz — nicht, wer du bist; und du siehst nie, wer der Kommandeur ist.',
  Reason: 'Grund',
  'Details (optional)': 'Details (optional)',
  'Sending…': 'Sendet…',
  'Send report': 'Meldung senden',

  // ── Moderation + import ────────────────────────────────────────────────
  'Moderators only.': 'Nur für Moderatoren.',
  Reports: 'Meldungen',
  'Import raids': 'Raids importieren',
  Settings: 'Einstellungen',
  'Seed the calendar from schedules guilds already publish (commander sheets, guild Discord / forum / Reddit posts). Imported raids show as “listed by moderators” — never ✓ official — follow their guild’s WvW team after relinks, and any verified member of the guild can edit one to take it over.':
    'Fülle den Kalender mit Plänen, die Gilden schon veröffentlichen (Kommandeur-Tabellen, Gilden-Discord / Forum / Reddit). Importierte Raids erscheinen als „von Moderatoren eingetragen“ — nie ✓ offiziell —, folgen nach Relinks dem WvW-Team ihrer Gilde, und jedes verifizierte Gildenmitglied kann einen bearbeiten und übernehmen.',
  'Paste CSV': 'CSV einfügen',
  Template: 'Vorlage',
  'Fill example': 'Beispiel einfügen',
  '{n} data rows · comma, semicolon or tab separated · max 300 rows': '{n} Datenzeilen · durch Komma, Semikolon oder Tab getrennt · max. 300 Zeilen',
  Preview: 'Vorschau',
  'Import {n} raids': '{n} Raids importieren',
  'Imported: {c} new, {u} updated.': 'Importiert: {c} neu, {u} aktualisiert.',
  '{n} new': '{n} neu',
  '{n} updated': '{n} aktualisiert',
  '{n} errors': '{n} Fehler',
  imported: 'importiert',
  Status: 'Status',
  new: 'neu',
  update: 'Update',
  Columns: 'Spalten',

  // ── Content pages ──────────────────────────────────────────────────────
  'Rules for everyone posting or rating raids on the WvW Hub.': 'Regeln für alle, die im WvW Hub Raids eintragen oder bewerten.',
  'Spotted a problem? Use the 🚩 Report button on any raid, run or guild page (verified accounts).':
    'Ein Problem entdeckt? Nutze den 🚩 Melden-Button auf jeder Raid-, Lauf- oder Gildenseite (verifizierte Konten).',
  'How WvW Hub works': 'So funktioniert der WvW Hub',
  'A cross-guild, cross-team calendar for Guild Wars 2 World vs. World.': 'Ein gilden- und teamübergreifender Kalender für Guild Wars 2 World vs. World.',
  'What WvW Hub stores, why, and how to delete it.': 'Was der WvW Hub speichert, warum, und wie du es löschst.',
  'Not found': 'Nicht gefunden',
  'This page fell off the cliffs of Stonemist.': 'Diese Seite ist von den Klippen von Steinnebel gestürzt.',
  'Back home': 'Zur Startseite',
  // ── Relative times (lib/format.ts) ─────────────────────────────────────
  now: 'jetzt',
  'in {d}': 'in {d}',
  '{d} ago': 'vor {d}',

  // ── Independent raids ──────────────────────────────────────────────────
  'Independent raid (no guild)': 'Unabhängiger Raid (ohne Gilde)',
  independent: 'unabhängig',
  'No guild (independent raid)': 'Keine Gilde (unabhängiger Raid)',
  'Shown as an independent raid, without a guild tag. Your account name is never shown.':
    'Erscheint als unabhängiger Raid ohne Gildenkürzel. Dein Accountname wird nie angezeigt.',

  // ── Moderation: reports, settings ──────────────────────────────────────
  'Reports, raids, members & bans, raid import and settings.': 'Meldungen, Raids, Mitglieder & Sperren, Raid-Import und Einstellungen.',
  'You’re a moderator — you can handle reports and hide raids; members, bans, deleting, import and settings are admin-only.':
    'Du bist Moderator — du kannst Meldungen bearbeiten und Raids ausblenden; Mitglieder, Sperren, Löschen, Import und Einstellungen sind nur für Admins.',
  Members: 'Mitglieder',
  'Done.': 'Erledigt.',
  'Open reports': 'Offen',
  Resolved: 'Erledigt',
  Dismissed: 'Verworfen',
  'Nothing here 🎉': 'Hier ist nichts 🎉',
  'Resolution: {text}': 'Ergebnis: {text}',
  'Note (optional)': 'Notiz (optional)',
  Dismiss: 'Verwerfen',
  'Hide raid': 'Raid ausblenden',
  'Suspend raid lead': 'Raidleiter sperren',
  'Suspend guild page': 'Gildenseite sperren',
  'Revert & reopen': 'Rückgängig & wieder öffnen',
  'Moderators never see who posted a raid: actions resolve the owner server-side and are reversible.':
    'Moderatoren sehen nie, wer einen Raid eingetragen hat: Aktionen ermitteln den Besitzer auf dem Server und sind umkehrbar.',
  'Settings saved.': 'Einstellungen gespeichert.',
  'Site URL (for iCal links)': 'Website-URL (für iCal-Links)',
  'Community Discord invite (optional public link)': 'Community-Discord-Einladung (optionaler öffentlicher Link)',
  'Site-wide announcement banner': 'Ankündigungsbanner für die ganze Seite',
  'Team name overrides': 'Teamnamen überschreiben',
  'Leave empty to use the built-in name. Use this if ArenaNet renames a team.':
    'Leer lassen, um den eingebauten Namen zu verwenden. Nutze das, wenn ArenaNet ein Team umbenennt.',
  'Save settings': 'Einstellungen speichern',

  // ── Moderation: raids ──────────────────────────────────────────────────
  All: 'Alle',
  'Title, guild, team or account…': 'Titel, Gilde, Team oder Account…',
  Show: 'Anzeigen',
  'All raids': 'Alle Raids',
  Hidden: 'Ausgeblendet',
  'Imported (seeded)': 'Importiert',
  'Independent (no guild)': 'Unabhängig (ohne Gilde)',
  'Team-only': 'Nur Team',
  Refresh: 'Aktualisieren',
  '{n} selected': '{n} ausgewählt',
  'Delete selected': 'Auswahl löschen',
  'Clear selection': 'Auswahl aufheben',
  'No raids match': 'Keine passenden Raids',
  'Select all': 'Alle auswählen',
  Select: 'Auswählen',
  'Posted by': 'Eingetragen von',
  Actions: 'Aktionen',
  hidden: 'ausgeblendet',
  import: 'Import',
  'Reason for hiding (shown to moderators only):': 'Grund fürs Ausblenden (nur für Moderatoren sichtbar):',
  'Raid hidden.': 'Raid ausgeblendet.',
  'Raid visible again.': 'Raid wieder sichtbar.',
  'Permanently delete {n} raid(s)? This cannot be undone.': '{n} Raid(s) endgültig löschen? Das kann nicht rückgängig gemacht werden.',
  'Deleted.': 'Gelöscht.',
  Unhide: 'Einblenden',
  Hide: 'Ausblenden',
  Delete: 'Löschen',
  'Hide removes a raid from every public surface and can be undone; Cancel marks it cancelled (the poster can re-activate it by editing); Delete removes it permanently.':
    'Ausblenden entfernt einen Raid von allen öffentlichen Seiten und lässt sich rückgängig machen; Absagen markiert ihn als abgesagt (der Ersteller kann ihn durch Bearbeiten reaktivieren); Löschen entfernt ihn endgültig.',

  // ── Moderation: members & bans ─────────────────────────────────────────
  Newest: 'Neueste',
  'Banned / suspended': 'Gesperrt',
  Moderators: 'Moderatoren',
  'Find by GW2 account name (starts with, case-sensitive)': 'Nach GW2-Accountname suchen (Anfang, Groß-/Kleinschreibung beachten)',
  'No members found': 'Keine Mitglieder gefunden',
  'joined {when}': 'beigetreten {when}',
  banned: 'gesperrt',
  'needs re-verify': 'muss neu verifizieren',
  Unban: 'Entsperren',
  'Unbanned.': 'Entsperrt.',
  Ban: 'Sperren',
  'Banned.': 'Gesperrt.',
  'Make moderator': 'Zum Moderator machen',
  'Remove moderator': 'Moderator entfernen',
  'Updated.': 'Aktualisiert.',
  'never signed in': 'nie angemeldet',
  'Ban an account that hasn’t signed in yet': 'Einen Account sperren, der sich noch nie angemeldet hat',
  'Admins come from WVW_SECRETS.adminAccounts. Moderators can hide raids and handle reports; banning, deleting and settings are admin-only.':
    'Admins kommen aus WVW_SECRETS.adminAccounts. Moderatoren können Raids ausblenden und Meldungen bearbeiten; Sperren, Löschen und Einstellungen sind nur für Admins.',
  'Ban {name}': '{name} sperren',
  'The account can no longer sign in (blocked by GW2 account id and name), is signed out, and its stored API key is deleted. Account names are never shown publicly.':
    'Der Account kann sich nicht mehr anmelden (gesperrt über GW2-Account-ID und -Name), wird abgemeldet, und sein gespeicherter API-Schlüssel wird gelöscht. Accountnamen werden nie öffentlich angezeigt.',
  'Reason (moderators only)': 'Grund (nur für Moderatoren)',
  'Their raids': 'Ihre Raids',
  'Hide (restored on unban)': 'Ausblenden (beim Entsperren wiederhergestellt)',
  'Delete permanently': 'Endgültig löschen',
  Admin: 'Admin',
  'Suspend this guild page? All its raids are hidden until it is restored.': 'Diese Gildenseite sperren? Alle ihre Raids bleiben ausgeblendet, bis sie wiederhergestellt wird.',
  'Guild page restored.': 'Gildenseite wiederhergestellt.',
  'Guild page suspended.': 'Gildenseite gesperrt.',
  'Restore guild page': 'Gildenseite wiederherstellen',

  // ── About / Privacy prose (markup: **bold**, `code`, [link](/path)) ────
  'For everyone': 'Für alle',
  'The [calendar](/calendar) opens on the **matchup map**: all four maps plus a Jumper section, with every raid of the three teams placed in the third of the team that organises it (a red-team raid on EBG sits in EBG’s red third). Day, Week, Link and Month views list the same raids week by week from reset, in your own time zone.':
    'Der [Kalender](/calendar) startet mit der **Matchup-Karte**: alle vier Karten plus ein Jumper-Bereich, jeder Raid der drei Teams im Drittel des Teams, das ihn organisiert (ein Raid des roten Teams auf den Ewigen Schlachtfeldern steht im roten Drittel). Die Ansichten Tag, Woche, Link und Monat zeigen dieselben Raids Woche für Woche ab Reset, in deiner Zeitzone.',
  '**Subscribe** adds a live feed for a region, team or guild to Google / Apple / Outlook Calendar — your calendar app then reminds you. The website itself sends no notifications.':
    '**Abonnieren** fügt einen Live-Feed für Region, Team oder Gilde zu Google / Apple / Outlook Kalender hinzu — die Erinnerung kommt dann von deiner Kalender-App. Die Website selbst verschickt keine Benachrichtigungen.',
  '[Matchups](/matchups), relink and reset countdowns and the [guild directory](/guilds) come straight from the official GW2 API — no sign-up needed. Guild activity is measured from public objective claims.':
    '[Matchups](/matchups), Relink- und Reset-Countdowns und das [Gildenverzeichnis](/guilds) kommen direkt aus der offiziellen GW2-API — ohne Anmeldung. Gildenaktivität wird aus öffentlichen Zielobjekt-Beanspruchungen gemessen.',
  'Sign in by pasting a GW2 API key named `WvW Hub` (account, guilds and wvw permissions). The name proves the key was made for us — keys made for other tools aren’t accepted.':
    'Du meldest dich mit einem GW2-API-Schlüssel namens `WvW Hub` an (Berechtigungen account, guilds und wvw). Der Name beweist, dass der Schlüssel für uns erstellt wurde — Schlüssel anderer Tools werden nicht akzeptiert.',
  'We read your guilds, whether you lead a guild, whether you own a commander tag, and your current WvW team. After every relink everyone is re-checked automatically and raids move to their commander’s new team; “Re-check my team now” on the Account page does it instantly.':
    'Wir lesen deine Gilden, ob du eine Gilde leitest, ob du ein Kommandeur-Abzeichen besitzt, und dein aktuelles WvW-Team. Nach jedem Relink werden alle automatisch neu geprüft und Raids wandern ins neue Team ihres Kommandeurs; „Mein Team jetzt neu prüfen“ auf der Konto-Seite macht das sofort.',
  '**Account names are never shown publicly.** Raids are identified only by guild tag — or shown as independent raids.':
    '**Accountnamen werden nie öffentlich angezeigt.** Raids erkennt man nur am Gildenkürzel — oder sie erscheinen als unabhängige Raids.',
  'Posting raids': 'Raids eintragen',
  'Any verified member of a guild can post raids for it — the GW2 API confirms the membership. Raids posted by the guild’s in-game leader carry the “✓ official” badge. You can also post an **independent raid** without a guild.':
    'Jedes verifizierte Mitglied einer Gilde kann Raids für sie eintragen — die GW2-API bestätigt die Mitgliedschaft. Raids des Gildenleiters tragen das Abzeichen „✓ offiziell“. Du kannst auch einen **unabhängigen Raid** ohne Gilde eintragen.',
  'Pick the map (EBG or a borderland) or “Jumper” for cross-map play. Where it shows on the matchup map follows from your team’s colour.':
    'Wähle die Karte (Ewige Schlachtfelder oder ein Grenzland) oder „Jumper“ für kartenübergreifendes Spiel. Wo der Raid auf der Matchup-Karte erscheint, ergibt sich aus der Farbe deines Teams.',
  'Choose who sees it: **Everyone** (time, map and guild are public; voice, goals and notes stay with your team) or **Only my team** (the raid is hidden from the other teams entirely).':
    'Wähle, wer ihn sieht: **Alle** (Zeit, Karte und Gilde sind öffentlich; Voice, Ziele und Notizen bleiben im Team) oder **Nur mein Team** (der Raid ist für die anderen Teams komplett unsichtbar).',
  'Stats & ratings': 'Statistiken & Bewertungen',
  'Each run records duration, check-ins and arcdps logs uploaded to dps.report — we keep counts only, never player names.':
    'Jeder Lauf speichert Dauer, Check-ins und auf dps.report hochgeladene arcdps-Logs — wir behalten nur Zahlen, nie Spielernamen.',
  'Only players who checked in to a run can rate it, for {hours} hours, on four aspects. No free-text reviews. Guild averages appear only after {raters} different raters, and each person counts once.':
    'Nur wer bei einem Lauf eingecheckt hat, kann ihn {hours} Stunden lang in vier Kategorien bewerten. Keine Freitexte. Gildendurchschnitte erscheinen erst ab {raters} verschiedenen Bewertenden, und jede Person zählt einmal.',
  Support: 'Unterstützen',
  'WvW Hub is a non-commercial passion project. If it helps your community, you can [buy me a coffee on Ko-fi]({kofi}).':
    'WvW Hub ist ein nicht-kommerzielles Herzensprojekt. Wenn es deiner Community hilft, kannst du mir [auf Ko-fi einen Kaffee spendieren]({kofi}).',
  'Come and say hi in the [community Discord]({discord}).': 'Sag Hallo im [Community-Discord]({discord}).',
  'Without an account': 'Ohne Konto',
  'Browsing is anonymous. Pages load data from our own Firebase backend (Google Cloud); your browser never contacts the GW2 API directly. We use no analytics or ad trackers. Your chosen display time zone and language are kept in your browser’s local storage.':
    'Das Stöbern ist anonym. Die Seiten laden Daten aus unserem eigenen Firebase-Backend (Google Cloud); dein Browser kontaktiert die GW2-API nie direkt. Wir verwenden keine Analyse- oder Werbe-Tracker. Deine gewählte Zeitzone und Sprache werden im lokalen Speicher deines Browsers abgelegt.',
  'With an account': 'Mit Konto',
  '**Guild Wars 2:** account id and name, guild memberships, guild-leader status, commander-tag ownership and current WvW team — read via the API key you sign in with. The account name is visible only to you (and to admins for moderation).':
    '**Guild Wars 2:** Account-ID und -Name, Gildenmitgliedschaften, Gildenleiter-Status, Kommandeur-Abzeichen und aktuelles WvW-Team — gelesen über den API-Schlüssel, mit dem du dich anmeldest. Der Accountname ist nur für dich sichtbar (und für Admins zur Moderation).',
  '**API key:** stored encrypted (AES-256-GCM) and used only to re-check your team after relinks. Delete it any time on your Account page.':
    '**API-Schlüssel:** verschlüsselt gespeichert (AES-256-GCM) und nur genutzt, um dein Team nach Relinks neu zu prüfen. Du kannst ihn jederzeit auf deiner Konto-Seite löschen.',
  '**Activity:** raids you post, runs you check in to, and your ratings (stored without being shown individually; only guild averages are published).':
    '**Aktivität:** Raids, die du einträgst, Läufe, bei denen du eincheckst, und deine Bewertungen (nicht einzeln angezeigt; nur Gildendurchschnitte werden veröffentlicht).',
  '**Reports** you file are visible to moderators without your identity. If an account is banned for breaking the rules, its GW2 account id and name are kept on a block list.':
    '**Meldungen**, die du einreichst, sehen Moderatoren ohne deine Identität. Wird ein Account wegen Regelverstößen gesperrt, bleiben seine GW2-Account-ID und sein Name auf einer Sperrliste.',
  Deletion: 'Löschung',
  Legal: 'Rechtliches',

  // ── Feedback, legal notice, stored key, recruitment, past raids, map legend ──
  "**Feedback** you send from the Feedback tab (kind, text, replies) is stored with your account and read only by the hub admins.":
    "**Feedback**, das du über den Feedback-Tab sendest (Art, Text, Antworten), wird mit deinem Konto gespeichert und nur von den Hub-Admins gelesen.",
  "**Recruitment contact:** if you lead a guild and mark it as recruiting, the contact account name you enter is shown publicly on the guild page — the only account name the hub ever shows.":
    "**Rekrutierungskontakt:** Wenn du eine Gilde leitest und sie als „rekrutiert“ markierst, wird der eingetragene Kontakt-Accountname öffentlich auf der Gildenseite angezeigt — der einzige Accountname, den der Hub je zeigt.",
  "Operator and contact: see the [legal notice](/legal). Under the GDPR you can request access, correction or deletion at any time.":
    "Betreiber und Kontakt: siehe [Impressum](/legal). Nach der DSGVO kannst du jederzeit Auskunft, Berichtigung oder Löschung verlangen.",
  "Information according to § 5 DDG (German Digital Services Act).":
    "Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz).",
  "Operator":
    "Betreiber",
  "Contact":
    "Kontakt",
  "Email":
    "E-Mail",
  "Phone":
    "Telefon",
  "Responsible for the content (§ 18 (2) MStV)":
    "Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)",
  "The operator details haven’t been filled in yet.":
    "Die Betreiberangaben wurden noch nicht eingetragen.",
  "Moderation → Settings → Legal notice":
    "Moderation → Einstellungen → Impressum",
  "Liability for content":
    "Haftung für Inhalte",
  "Raids, guild pages and other entries are posted by players. We check them only when we learn of a problem (report button, Feedback tab) and then remove unlawful content promptly. We can’t guarantee that schedules, team assignments or match data taken from the GW2 API are correct, complete or up to date.":
    "Raids, Gildenseiten und andere Einträge werden von Spielern veröffentlicht. Wir prüfen sie erst, wenn wir von einem Problem erfahren (Melden-Button, Feedback-Tab), und entfernen rechtswidrige Inhalte dann umgehend. Für Richtigkeit, Vollständigkeit und Aktualität von Zeitplänen, Teamzuordnungen oder Matchdaten aus der GW2-API übernehmen wir keine Gewähr.",
  "Liability for links":
    "Haftung für Links",
  "Raid and guild pages can link to external sites (voice servers, guild websites, Discord). Their operators are solely responsible for their content; we had no knowledge of unlawful content when a link was added and remove such links as soon as we become aware of them.":
    "Raid- und Gildenseiten können auf externe Seiten verlinken (Voice-Server, Gilden-Websites, Discord). Für deren Inhalte sind allein die jeweiligen Betreiber verantwortlich; rechtswidrige Inhalte waren uns beim Verlinken nicht bekannt, und wir entfernen solche Links, sobald wir davon erfahren.",
  "Copyright and trademarks":
    "Urheberrecht und Marken",
  "WvW Hub is a non-commercial fan project and not affiliated with ArenaNet or NCSOFT. Guild Wars 2, its map art and all related marks are © ArenaNet, LLC / NCSOFT Corporation and used under ArenaNet’s content terms. Everything else on this site — code, texts and design — belongs to its operator unless stated otherwise.":
    "WvW Hub ist ein nicht-kommerzielles Fanprojekt und nicht mit ArenaNet oder NCSOFT verbunden. Guild Wars 2, die Kartengrafiken und alle zugehörigen Marken sind © ArenaNet, LLC / NCSOFT Corporation und werden gemäß ArenaNets Content-Bedingungen genutzt. Alles andere auf dieser Seite — Code, Texte und Design — gehört, sofern nicht anders angegeben, dem Betreiber.",
  "The fastest way to reach the team is the [Feedback](/feedback) tab (verified members). Data protection: see the [privacy page](/privacy).":
    "Am schnellsten erreichst du das Team über den [Feedback](/feedback)-Tab (verifizierte Mitglieder). Datenschutz: siehe [Datenschutzseite](/privacy).",
  "Legal notice (Impressum)":
    "Impressum",
  "Shown on the public /legal page. Required for a site run from Germany (§ 5 DDG): name, a postal address where you can be served, and an email address. Stored in the database, not in the code.":
    "Erscheint auf der öffentlichen Seite /legal. Für eine aus Deutschland betriebene Seite Pflicht (§ 5 DDG): Name, eine ladungsfähige Postanschrift und eine E-Mail-Adresse. Gespeichert in der Datenbank, nicht im Code.",
  "Name":
    "Name",
  "Postal address":
    "Postanschrift",
  "Phone (optional)":
    "Telefon (optional)",
  "Responsible for content (optional, if not you)":
    "Verantwortlich für den Inhalt (optional, falls nicht du)",
  "Additional information (optional)":
    "Weitere Angaben (optional)",
  "Feedback":
    "Feedback",
  "Feedback is open to members verified with a GW2 API key.":
    "Feedback steht Mitgliedern offen, die mit einem GW2-API-Schlüssel verifiziert sind.",
  "Found a bug, missing a feature, or just want to tell us what you think? We read everything and reply here.":
    "Einen Bug gefunden, ein Feature vermisst oder einfach eine Meinung? Wir lesen alles und antworten hier.",
  "My feedback":
    "Mein Feedback",
  "All feedback (admin)":
    "Alles Feedback (Admin)",
  "Send feedback":
    "Feedback senden",
  "Kind":
    "Art",
  "What happened, what would you like, what do you think? The more detail, the better.":
    "Was ist passiert, was wünschst du dir, was denkst du? Je mehr Details, desto besser.",
  "Only the hub admins read this.":
    "Das lesen nur die Hub-Admins.",
  "Send":
    "Senden",
  "Thanks! Your feedback was sent.":
    "Danke! Dein Feedback wurde gesendet.",
  "Your feedback":
    "Dein Feedback",
  "No feedback yet":
    "Noch kein Feedback",
  "Your messages and the team’s replies show up here.":
    "Deine Nachrichten und die Antworten des Teams erscheinen hier.",
  "new reply":
    "neue Antwort",
  "Reply":
    "Antworten",
  "Add a follow-up…":
    "Etwas ergänzen…",
  "Delete this feedback thread?":
    "Diesen Feedback-Verlauf löschen?",
  "WvW Hub team":
    "WvW-Hub-Team",
  "Author":
    "Verfasser",
  "You":
    "Du",
  "Text or account…":
    "Text oder Account…",
  "{n} thread":
    "{n} Verlauf",
  "{n} threads":
    "{n} Verläufe",
  "{n} unread":
    "{n} ungelesen",
  "No feedback matches":
    "Kein passendes Feedback",
  "unread":
    "ungelesen",
  "Delete this reply?":
    "Diese Antwort löschen?",
  "Reply as the WvW Hub team (the author sees it on their Feedback tab)…":
    "Als WvW-Hub-Team antworten (der Verfasser sieht es in seinem Feedback-Tab)…",
  "Mark read":
    "Als gelesen markieren",
  "Delete thread":
    "Verlauf löschen",
  "Delete {n} feedback thread(s)?":
    "{n} Feedback-Verläufe löschen?",
  "Bug":
    "Bug",
  "Feature request":
    "Feature-Wunsch",
  "Like":
    "Gefällt mir",
  "Dislike":
    "Gefällt mir nicht",
  "New":
    "Neu",
  "Acknowledged":
    "Gesehen",
  "Planned":
    "Geplant",
  "Done":
    "Erledigt",
  "Declined":
    "Abgelehnt",
  "Stored API key":
    "Gespeicherter API-Schlüssel",
  "none":
    "keiner",
  "rejected by ArenaNet":
    "von ArenaNet abgelehnt",
  "working":
    "funktioniert",
  "No key is stored — after a relink you’ll need to paste one again. Re-verify below to store one.":
    "Es ist kein Schlüssel gespeichert — nach einem Relink musst du erneut einen einfügen. Verifiziere dich unten neu, um einen zu speichern.",
  "Key":
    "Schlüssel",
  "Permissions":
    "Berechtigungen",
  "Saved":
    "Gespeichert",
  "Last checked":
    "Zuletzt geprüft",
  "A key is stored. Its details appear after the next re-check — press “Re-check my team now”.":
    "Ein Schlüssel ist gespeichert. Seine Details erscheinen nach der nächsten Prüfung — klicke auf „Mein Team jetzt neu prüfen“.",
  "Encrypted on the server and only used to re-check your team after relinks — it is never sent back to your browser. You stay signed in on this device across refreshes until you sign out.":
    "Verschlüsselt auf dem Server gespeichert und nur genutzt, um dein Team nach Relinks neu zu prüfen — er wird nie an deinen Browser zurückgeschickt. Auf diesem Gerät bleibst du über Neuladen hinweg angemeldet, bis du dich abmeldest.",
  "Recruitment contact (GW2 account name)":
    "Rekrutierungskontakt (GW2-Accountname)",
  "Required while recruiting. Shown publicly on the guild page so players know whom to whisper in-game.":
    "Pflicht, solange ihr rekrutiert. Wird öffentlich auf der Gildenseite angezeigt, damit Spieler wissen, wem sie im Spiel flüstern können.",
  "Interested? Whisper the recruitment contact in-game:":
    "Interesse? Flüstere den Rekrutierungskontakt im Spiel an:",
  "Copied.":
    "Kopiert.",
  "Upcoming & active":
    "Anstehend & aktiv",
  "Past raids":
    "Vergangene Raids",
  "Past raid — kept for the stats.":
    "Vergangener Raid — bleibt für die Statistik erhalten.",
  "Delete raid":
    "Raid löschen",
  "Delete run":
    "Lauf löschen",
  "Delete this run with its check-ins and ratings? This cannot be undone.":
    "Diesen Lauf mit seinen Check-ins und Bewertungen löschen? Das kann nicht rückgängig gemacht werden.",
  "This raid is in the past. As a moderator you can still correct it — the date may stay in the past.":
    "Dieser Raid liegt in der Vergangenheit. Als Moderator kannst du ihn trotzdem korrigieren — das Datum darf in der Vergangenheit bleiben.",
  "Legend":
    "Legende",
  "Marks":
    "Markierungen",
  "more dates":
    "weitere Termine",
  "+{n} more dates in this window":
    "+{n} weitere Termine in diesem Zeitraum",
  "The raid lead went live — check in on the run page.":
    "Die Raidleitung ist live — auf der Laufseite einchecken.",
  "The same weekly raid repeats in this window.":
    "Derselbe wöchentliche Raid wiederholt sich in diesem Zeitraum.",
  "Hover or tap a raid for details.":
    "Für Details über einen Raid fahren oder darauf tippen.",
  // Commander tag, squad join, guild admin edit, account hint
  "Clear everything": "Alles entfernen",
  "Click a guild to see its page. As leader (👑) you manage its profile and recruitment there. You can post raids for any of them.": "Klick auf eine Gilde, um ihre Seite zu öffnen. Als Anführer (👑) verwaltest du dort Profil und Rekrutierung. Du kannst für jede davon Raids eintragen.",
  "Commander’s character name": "Charaktername des Kommandeurs",
  "Copied": "Kopiert",
  "Copy — paste it into the in-game chat to join the squad": "Kopieren — im Spiel in den Chat einfügen, um dem Trupp beizutreten",
  "Edit guild page (admin)": "Gildenseite bearbeiten (Admin)",
  "Locked until the relink": "Gesperrt bis zum Relink",
  "Now": "Jetzt",
  "Only players verified by API key to be on your team see this — with a copy button next to the raid on the calendar and map. Others never get it.": "Nur per API-Schlüssel bestätigte Spieler deines Teams sehen das — mit Kopier-Knopf am Raid in Kalender und Karte. Andere bekommen es nie.",
  "Open the guild page": "Gildenseite öffnen",
  "Remove every text, link and setting from this guild page? The leader can fill it in again.": "Alle Texte, Links und Einstellungen dieser Gildenseite entfernen? Der Anführer kann sie neu ausfüllen.",
  "Squad join (in-game)": "Trupp beitreten (im Spiel)",
  "Tag": "Tag",
  "Tag colour": "Tag-Farbe",
  "Tag shape": "Tag-Form",
  "The raid’s in-game commander tag (blue commander if none was picked).": "Das Kommandeur-Tag des Raids im Spiel (blauer Kommandeur, wenn keins gewählt wurde).",
  "The tag players look for in-game — shown on the calendar and the matchup map.": "Das Tag, nach dem Spieler im Spiel suchen — wird im Kalender und auf der Matchup-Karte angezeigt.",
  "You can change or remove anything the leader wrote. Name and tag come from the GW2 API — to take the whole page down, suspend it below.": "Du kannst alles ändern oder entfernen, was der Anführer geschrieben hat. Name und Kürzel kommen aus der GW2-API — um die ganze Seite zu entfernen, sperre sie unten.",
  "You lead this guild — open it to edit the guild page and recruitment": "Du leitest diese Gilde — öffne sie, um Gildenseite und Rekrutierung zu bearbeiten",
  "Your guilds": "Deine Gilden",
  "Your team only: tap to copy the in-game squad join command.": "Nur dein Team: antippen, um den Befehl zum Trupp-Beitritt zu kopieren.",
  "commander tag colour": "Kommandeur-Tag-Farbe",
  "optional": "optional",
  "{color} {shape} tag": "{shape}-Tag ({color})",
  "Blue": "Blau",
  "Cyan": "Cyan",
  "Green": "Grün",
  "Magenta": "Magenta",
  "Orange": "Orange",
  "Purple": "Lila",
  "Red": "Rot",
  "White": "Weiß",
  "Yellow": "Gelb",
  "Catmander": "Catmander",
  // Remembered devices / staying signed in
  "**Staying signed in:** your browser keeps the sign-in session (a Firebase refresh token) and — if you tick “Remember me” — a random device token, never your API key, so you can sign back in with one click. Both are strictly necessary for the login you asked for. Remove devices on the Account page or with “Sign out & forget this device”; unused device tokens expire after 400 days.": "**Angemeldet bleiben:** Dein Browser speichert die Anmeldesitzung (ein Firebase-Refresh-Token) und — wenn du „Angemeldet bleiben“ ankreuzt — ein zufälliges Geräte-Token, niemals deinen API-Schlüssel, damit du dich mit einem Klick wieder anmelden kannst. Beides ist für die von dir gewünschte Anmeldung unbedingt erforderlich. Geräte entfernst du auf der Konto-Seite oder mit „Abmelden & Gerät vergessen“; unbenutzte Geräte-Tokens laufen nach 400 Tagen ab.",
  "Continue": "Weiter",
  "Continue as {name}": "Weiter als {name}",
  "Forget": "Vergessen",
  "Forget all": "Alle vergessen",
  "Forget every device? Each one then needs the API key again.": "Alle Geräte vergessen? Jedes braucht dann wieder den API-Schlüssel.",
  "Forget this device": "Dieses Gerät vergessen",
  "Next time it’s one click — no need to look up your API key again. Untick on shared or public computers.": "Beim nächsten Mal reicht ein Klick — du musst deinen API-Schlüssel nicht wieder heraussuchen. Auf geteilten oder öffentlichen Computern nicht ankreuzen.",
  "No remembered devices.": "Keine gemerkten Geräte.",
  "Remember me on this device": "Auf diesem Gerät angemeldet bleiben",
  "Remembered devices": "Gemerkte Geräte",
  "Sign out & forget this device": "Abmelden & Gerät vergessen",
  "Signing in…": "Anmeldung läuft…",
  "The admin session is never remembered on a device — after signing out, enter the admin key again.": "Die Admin-Sitzung wird nie auf einem Gerät gemerkt — gib nach dem Abmelden den Admin-Schlüssel erneut ein.",
  "This device remembers you — no API key needed.": "Dieses Gerät kennt dich — kein API-Schlüssel nötig.",
  "This device stays remembered — one click to sign back in.": "Dieses Gerät bleibt gemerkt — ein Klick, um dich wieder anzumelden.",
  "Use a different API key": "Anderen API-Schlüssel verwenden",
  "Use this on shared or public computers.": "Nutze das auf geteilten oder öffentlichen Computern.",
  "Welcome back!": "Willkommen zurück!",
  "You stay signed in until you sign out. A remembered device can sign back in with one click — it holds a random device token, never your API key. Unused tokens expire after 400 days.": "Du bleibst angemeldet, bis du dich abmeldest. Ein gemerktes Gerät meldet dich mit einem Klick wieder an — es enthält ein zufälliges Geräte-Token, niemals deinen API-Schlüssel. Unbenutzte Tokens laufen nach 400 Tagen ab.",
  "last used {when}": "zuletzt genutzt {when}",
  "this device": "dieses Gerät",
  "“Delete my data” on the Account page removes your account, API key, remembered devices, check-ins, ratings and feedback and cancels your raids. Aggregated guild statistics stay. Objective claims (public game data) are only logged while a raid is live and purged after 30 days.": "„Meine Daten löschen“ auf der Konto-Seite entfernt dein Konto, deinen API-Schlüssel, gemerkte Geräte, Check-ins, Bewertungen und dein Feedback und sagt deine Raids ab. Aggregierte Gildenstatistiken bleiben bestehen. Beanspruchungen von Zielobjekten (öffentliche Spieldaten) werden nur während eines laufenden Raids protokolliert und nach 30 Tagen gelöscht.",
  // Share links (rich previews)
  "Copy a link that shows a rich preview in Discord, WhatsApp and other apps": "Link kopieren, der in Discord, WhatsApp und anderen Apps eine Vorschau zeigt",
  "Copy this link:": "Diesen Link kopieren:",
  "Link copied — paste it in Discord or any chat for a preview with time, map and tag.": "Link kopiert — füge ihn in Discord oder einen Chat ein, um eine Vorschau mit Zeit, Karte und Tag zu sehen.",
  "Link copied. This raid is team-only, so the preview shows no details — your team still gets to the raid.": "Link kopiert. Dieser Raid ist nur fürs Team sichtbar, daher zeigt die Vorschau keine Details — dein Team kommt trotzdem zum Raid.",
  "Share": "Teilen",
};

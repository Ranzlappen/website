/**
 * French UI strings. Keys are the English source text (see ./index.ts);
 * `{name}` placeholders and [link](targets) must be kept. `npm test` fails
 * when a string passed to t()/msg() has no entry here.
 */
export const fr: Record<string, string> = {
  // ── Navigation, layout, footer ─────────────────────────────────────────
  Home: 'Accueil',
  Calendar: 'Calendrier',
  Matchups: 'Matchups',
  Guilds: 'Guildes',
  'My raids': 'Mes raids',
  Moderation: 'Modération',
  Account: 'Compte',
  'Sign in': 'Se connecter',
  'Sign out': 'Se déconnecter',
  Menu: 'Menu',
  'Skip to content': 'Aller au contenu',
  'A community calendar for Guild Wars 2 World vs. World. Built for fun, not for profit.':
    'Un calendrier communautaire pour le McM de Guild Wars 2. Fait pour le plaisir, pas pour le profit.',
  'Support on Ko-fi': 'Soutenir sur Ko-fi',
  'How it works': 'Fonctionnement',
  'Community rules': 'Règles de la communauté',
  Privacy: 'Confidentialité',
  'Community Discord': 'Discord de la communauté',
  'Fan project, not affiliated with or endorsed by ArenaNet or NCSOFT. Guild Wars 2 and all related marks are trademarks of NCSOFT Corporation. Data from the official GW2 API.':
    'Projet de fan, non affilié à ArenaNet ni à NCSOFT et non approuvé par eux. Guild Wars 2 et toutes les marques associées sont des marques de NCSOFT Corporation. Données issues de l’API officielle de GW2.',
  'Legal notice': 'Mentions légales',
  'Loading…': 'Chargement…',
  Close: 'Fermer',
  days: 'jours',
  hrs: 'h',
  min: 'min',
  sec: 's',
  'Times in': 'Heures en',
  yours: 'la tienne',
  you: 'toi',
  yes: 'oui',
  no: 'non',

  // ── Shared option lists ────────────────────────────────────────────────
  'Eternal Battlegrounds': 'Champs de bataille éternels',
  'Red Borderlands': 'Frontière rouge',
  'Blue Borderlands': 'Frontière bleue',
  'Green Borderlands': 'Frontière verte',
  'Jumper — cross-map play': 'Jumper — multi-cartes',
  EBG: 'CBE',
  'Red BL': 'Front. rouge',
  'Blue BL': 'Front. bleue',
  'Green BL': 'Front. verte',
  Jumper: 'Jumper',
  // Colours are only used inside sentences, after a masculine noun ("le tiers rouge", "le camp bleu").
  red: 'rouge',
  blue: 'bleu',
  green: 'vert',
  'Zerg / blob': 'Zerg / blob',
  'Guild raid': 'Raid de guilde',
  Havoc: 'Havoc',
  Roaming: 'Roaming',
  'PPT / objective push': 'PPT / prise d’objectifs',
  'Defense / scouting': 'Défense / repérage',
  'Training / newcomer squad': 'Entraînement / escouade débutants',
  'GvG / fight night': 'GvG / soirée combats',
  Everyone: 'Tout le monde',
  'Only my team': 'Mon équipe uniquement',
  'Listed publicly (also on the matchup map) — voice, goals & notes stay team-only':
    'Listé publiquement (aussi sur la carte du matchup) — vocal, objectifs et notes restent réservés à l’équipe',
  'Hidden from other teams entirely': 'Totalement invisible pour les autres équipes',
  'Open tag — everyone welcome': 'Tag ouvert — tout le monde est bienvenu',
  'Guild members only': 'Membres de la guilde uniquement',
  'Invite / sign-up required': 'Sur invitation / inscription',
  Zerg: 'Zerg',
  'Fight guild': 'Guilde de combat',
  PPT: 'PPT',
  GvG: 'GvG',
  Casual: 'Détente',
  'Newcomer-friendly': 'Accueillant pour les débutants',
  Discord: 'Discord',
  TeamSpeak: 'TeamSpeak',
  Mumble: 'Mumble',
  Other: 'Autre',
  Organisation: 'Organisation',
  Communication: 'Communication',
  Fun: 'Plaisir',
  'Fake / impersonation': 'Faux / usurpation d’identité',
  Spam: 'Spam',
  'Harassment / toxicity': 'Harcèlement / toxicité',
  'Cheating / ToS violation': 'Triche / violation des CGU',
  'Spying / leaking comms': 'Espionnage / fuite de comms',
  'Inappropriate content': 'Contenu inapproprié',
  Sun: 'dim',
  Mon: 'lun',
  Tue: 'mar',
  Wed: 'mer',
  Thu: 'jeu',
  Fri: 'ven',
  Sat: 'sam',
  logs: 'logs',
  voice: 'vocal',
  checkins: 'check-ins',
  reported: 'déclaration du commandant',
  cancelled: 'annulé',
  'on hold': 'en pause',
  suspended: 'suspendu',
  'Schedule is required.': 'Un horaire est requis.',
  'Unknown time zone.': 'Fuseau horaire inconnu.',
  'Date must be YYYY-MM-DD.': 'La date doit être au format AAAA-MM-JJ.',
  'Time must be HH:MM (24h).': 'L’heure doit être au format HH:MM (24 h).',
  'Duration must be between 15 minutes and 12 hours.': 'La durée doit être comprise entre 15 minutes et 12 heures.',
  'Repeat must be none or weekly.': 'La répétition doit être « aucune » ou « hebdomadaire ».',
  'Pick at least one weekday.': 'Choisis au moins un jour de la semaine.',
  'End date must be YYYY-MM-DD.': 'La date de fin doit être au format AAAA-MM-JJ.',
  'End date is before the start date.': 'La date de fin est antérieure à la date de début.',

  // ── Community rules ────────────────────────────────────────────────────
  '**1. Be respectful.** No harassment, hate speech, slurs, threats or personal attacks — across *all* teams. Banter is fine; targeting people is not.':
    '**1. Sois respectueux.** Pas de harcèlement, de discours haineux, d’insultes, de menaces ni d’attaques personnelles — envers *toutes* les équipes. Chambrer, oui ; cibler quelqu’un, non.',
  '**2. No spying or comms leaking.** Don’t share another team’s raid details, voice channels or plans, and don’t join enemy comms. Team-only details stay with that team.':
    '**2. Pas d’espionnage ni de fuite de comms.** Ne partage pas les détails de raid, salons vocaux ou plans d’une autre équipe et ne rejoins pas les comms ennemies. Les détails réservés à une équipe restent dans cette équipe.',
  '**3. Follow ArenaNet’s rules.** No cheats, exploits, botting, account sharing/selling, or third-party tools ArenaNet prohibits. arcdps-style tools within ArenaNet’s policy are fine.':
    '**3. Respecte les règles d’ArenaNet.** Pas de triche, d’exploits, de bots, de partage/vente de compte ni d’outils tiers interdits par ArenaNet. Les outils type arcdps conformes à la politique d’ArenaNet sont autorisés.',
  '**4. No call-out or drama threads.** Problems with a guild or commander go to the report button on the WvW Hub or to a moderator — not into public channels.':
    '**4. Pas de dénonciation publique ni de drama.** Un problème avec une guilde ou un commandant passe par le bouton Signaler du WvW Hub ou par un modérateur — pas par les salons publics.',
  '**5. No doxxing, no account names.** Don’t post other people’s account names, real names, IPs or private info. The Hub only ever shows guild tags — keep it that way.':
    '**5. Pas de doxxing, pas de noms de compte.** Ne publie pas les noms de compte, vrais noms, IP ou infos privées d’autrui. Le Hub n’affiche que des tags de guilde — gardons-le ainsi.',
  '**6. Never post API keys.** Not yours, not anyone’s — a key is a login. Paste it only into the WvW Hub sign-in form.':
    '**6. Ne publie jamais de clé API.** Ni la tienne ni celle de quelqu’un d’autre — une clé est un identifiant. Colle-la uniquement dans le formulaire de connexion du WvW Hub.',
  '**7. No spam or advertising.** Recruit through your guild page, not raid posts. No unrelated links, selling, or RMT.':
    '**7. Pas de spam ni de publicité.** Recrute via ta page de guilde, pas via les raids. Pas de liens hors sujet, de vente ni de RMT.',
  '**8. Honest raid posts.** Only schedule raids you actually intend to lead, for a guild you actually lead for. Fake or impersonating posts get the guild page suspended.':
    '**8. Des raids honnêtes.** Ne planifie que des raids que tu comptes vraiment mener, pour une guilde pour laquelle tu mènes vraiment. Les faux raids ou usurpations entraînent la suspension de la page de guilde.',
  '**9. Tag your raid’s language honestly** so players know what to expect on comms.':
    '**9. Indique honnêtement la langue de ton raid** pour que chacun sache à quoi s’attendre en vocal.',
  '**10. Moderators have the final word.** Disagree? DM a moderator calmly. Ban evasion = permanent ban.':
    '**10. Les modérateurs ont le dernier mot.** Pas d’accord ? Écris calmement à un modérateur. Contourner un bannissement = bannissement définitif.',

  // ── Home ───────────────────────────────────────────────────────────────
  'Who’s tagging tonight?': 'Qui tagge ce soir ?',
  'Every planned WvW raid on every team — posted by API-verified players, shown in your time zone, on the matchup map or week by week from Friday reset.':
    'Tous les raids McM prévus de toutes les équipes — publiés par des joueurs vérifiés via l’API, affichés dans ton fuseau horaire, sur la carte du matchup ou semaine par semaine à partir du reset du vendredi.',
  'Open the calendar': 'Ouvrir le calendrier',
  'Sign in with your GW2 API key': 'Se connecter avec ta clé API GW2',
  'Post a raid': 'Publier un raid',
  '+ Post a raid': '+ Publier un raid',
  'Next relink ({region})': 'Prochain relink ({region})',
  'Weekly reset': 'Reset hebdomadaire',
  'Live now': 'En direct',
  'Nobody is live right now': 'Personne n’est en direct pour le moment',
  'Raid leads go live with the button on their raid page.': 'Les meneurs passent en direct avec le bouton de leur page de raid.',
  'Coming up (next 36h)': 'À venir (36 prochaines heures)',
  'Full calendar →': 'Calendrier complet →',
  'No raids scheduled yet': 'Aucun raid prévu pour l’instant',
  'Be the first: any verified guild member can post a raid.': 'Sois le premier : tout membre de guilde vérifié peut publier un raid.',
  'Details →': 'Détails →',
  'Tier {n}': 'Tier {n}',
  Map: 'Carte',
  'Recently finished': 'Terminés récemment',
  'No finished raids in the last 24h.': 'Aucun raid terminé ces dernières 24 h.',

  // ── Calendar + matchup map ─────────────────────────────────────────────
  'Raid calendar': 'Calendrier des raids',
  'Every planned raid — on the matchup map or week by week from reset. Voice and goals are visible to verified members of the same team.':
    'Tous les raids prévus — sur la carte du matchup ou semaine par semaine à partir du reset. Le vocal et les objectifs ne sont visibles que pour les membres vérifiés de la même équipe.',
  Day: 'Jour',
  Week: 'Semaine',
  Link: 'Link',
  Month: 'Mois',
  Matchup: 'Matchup',
  Team: 'Équipe',
  'All teams': 'Toutes les équipes',
  'My team': 'Mon équipe',
  Type: 'Type',
  'All types': 'Tous les types',
  Language: 'Langue',
  Any: 'Toutes',
  'All maps': 'Toutes les cartes',
  'No map filter': 'Aucun filtre de carte',
  'Cross-map play — hopping between maps': 'Multi-cartes — passe d’une carte à l’autre',
  'Shared centre map': 'Carte centrale commune',
  '{team}’s home': 'Base de {team}',
  'Home of the {color} team': 'Base du camp {color}',
  'Jumper — cross-map play.': 'Jumper — multi-cartes.',
  'The squad hops between maps wherever it’s needed (defending, chasing fights, map-hopping havoc). It shows in the Jumper section of the matchup map.':
    'L’escouade change de carte selon les besoins (défense, recherche de combats, havoc multi-cartes). Elle apparaît dans la section Jumper de la carte du matchup.',
  'On the matchup map your raid shows in the {color} third — the side of your team ({team}) this week.':
    'Sur la carte du matchup, ton raid apparaît dans le tiers {color} — le côté de ton équipe ({team}) cette semaine.',
  'On the matchup map your raid shows in the third of your team’s colour.': 'Sur la carte du matchup, ton raid apparaît dans le tiers de la couleur de ton équipe.',
  'Now + 3h': 'Maintenant + 3 h',
  Today: 'Aujourd’hui',
  'Until reset': 'Jusqu’au reset',
  'reset {time}': 'reset {time}',
  '{n} raid': '{n} raid',
  '{n} raids': '{n} raids',
  '+{n} more': '+{n} autres',
  LIVE: 'DIRECT',
  'Posted by the guild leader': 'Publié par le chef de guilde',
  'Team-only raid — hidden from other teams': 'Raid réservé à l’équipe — invisible pour les autres équipes',
  'A raid sits in the third of the team that organises it. 🔒 = only that team can see it.':
    'Un raid se place dans le tiers de l’équipe qui l’organise. 🔒 = seule cette équipe le voit.',
  'No jumper raids.': 'Aucun raid jumper.',
  'No matchup data yet': 'Pas encore de données de matchup',
  'The hub fills matchups from the GW2 API every 5 minutes.': 'Le hub récupère les matchups depuis l’API GW2 toutes les 5 minutes.',
  Previous: 'Précédent',
  Next: 'Suivant',
  'This week': 'Cette semaine',
  'This month': 'Ce mois-ci',
  'Link since {time}': 'Link depuis {time}',
  'Current link': 'Link actuel',
  'relink {time}': 'relink {time}',
  'from reset {time}': 'dès le reset {time}',
  'until reset {time}': 'jusqu’au reset {time}',
  'No raids.': 'Aucun raid.',
  'Before reset · old matchup': 'Avant le reset · ancien matchup',
  'After reset · new matchup': 'Après le reset · nouveau matchup',
  'until {time}': 'jusqu’à {time}',
  'from {time}': 'dès {time}',
  'Weekly reset {time} — new matchup': 'Reset hebdomadaire {time} — nouveau matchup',
  'Nothing planned this week for this filter': 'Rien de prévu cette semaine pour ce filtre',
  'Try “All teams”, another week — or post the first raid.': 'Essaie « Toutes les équipes », une autre semaine — ou publie le premier raid.',
  'Week {n}': 'Semaine {n}',
  'Reset {time}': 'Reset {time}',
  'current matchup': 'matchup actuel',
  'The start of this link is shown once the hub has observed a relink; until then the view starts at this week’s reset.':
    'Le début de ce link s’affiche dès que le hub a observé un relink ; d’ici là, la vue commence au reset de cette semaine.',
  'Add these raids to Google / Apple / Outlook Calendar': 'Ajouter ces raids à Google / Apple / Outlook Agenda',
  Subscribe: 'S’abonner',

  // ── Subscribe dialog ───────────────────────────────────────────────────
  'Subscribe: {scope}': 'S’abonner : {scope}',
  'This adds a live calendar feed to your own calendar app. New, changed and cancelled raids show up there automatically — and your calendar app sends the reminders. The website itself doesn’t send notifications.':
    'Cela ajoute un flux d’agenda en direct à ta propre application d’agenda. Les raids nouveaux, modifiés et annulés y apparaissent automatiquement — et c’est ton agenda qui envoie les rappels. Le site lui-même n’envoie pas de notifications.',
  Reminder: 'Rappel',
  'No reminder': 'Aucun rappel',
  '{n} minutes before': '{n} minutes avant',
  '1 hour before': '1 heure avant',
  '2 hours before': '2 heures avant',
  'Or copy the feed URL (any calendar app: “add calendar from URL”)': 'Ou copie l’URL du flux (toute appli d’agenda : « ajouter un agenda depuis une URL »)',
  Copy: 'Copier',
  'Feed URL copied.': 'URL du flux copiée.',
  'Copy failed — select the URL and copy it manually.': 'Échec de la copie — sélectionne l’URL et copie-la manuellement.',
  'Google Calendar ignores reminders inside feeds: open the calendar’s settings → “Event notifications” to add one. It refreshes subscribed calendars every few hours.':
    'Google Agenda ignore les rappels contenus dans les flux : ouvre les paramètres de l’agenda → « Notifications d’événements » pour en ajouter un. Il actualise les agendas abonnés toutes les quelques heures.',
  'Apple Calendar: keep “Remove alerts” unticked when subscribing, or the reminder is dropped.':
    'Apple Calendrier : laisse « Supprimer les alertes » décoché lors de l’abonnement, sinon le rappel est perdu.',
  'The feed only contains public raids (guild, time, map, type) — never voice links or team-only raids.':
    'Le flux ne contient que les raids publics (guilde, heure, carte, type) — jamais de liens vocaux ni de raids réservés à une équipe.',

  // ── Raid editor ────────────────────────────────────────────────────────
  'Edit raid': 'Modifier le raid',
  'Sign in with your GW2 API key to post raids.': 'Connecte-toi avec ta clé API GW2 pour publier des raids.',
  'Sign in →': 'Se connecter →',
  'Raid updated.': 'Raid mis à jour.',
  'Raid posted to the calendar!': 'Raid publié dans le calendrier !',
  'Public: guild, team, time, map, type, tag and languages. Team-only: squad join, voice, goals, size, builds and notes.':
    'Public : guilde, équipe, heure, carte, type, tag et langues. Réservé à l’équipe : rejoindre l’escouade, vocal, objectifs, taille, builds et notes.',
  Basics: 'Essentiel',
  Guild: 'Guilde',
  'You lead this guild — the raid shows as ✓ official.': 'Tu diriges cette guilde — le raid s’affiche comme ✓ officiel.',
  'Any guild member can post; only the guild leader’s raids carry the ✓ official badge.':
    'Tout membre de la guilde peut publier ; seuls les raids du chef de guilde portent le badge ✓ officiel.',
  Title: 'Titre',
  'Raid type': 'Type de raid',
  'Who can join': 'Qui peut rejoindre',
  'Who can see this raid': 'Qui peut voir ce raid',
  'Languages (max 4)': 'Langues (max. 4)',
  When: 'Quand',
  Weekly: 'Hebdomadaire',
  'One-off': 'Ponctuel',
  Starting: 'À partir du',
  Date: 'Date',
  'Start time': 'Heure de début',
  'Duration (min)': 'Durée (min)',
  'Your time zone': 'Ton fuseau horaire',
  Days: 'Jours',
  'Until (optional)': 'Jusqu’au (facultatif)',
  'Preview ({tz})': 'Aperçu ({tz})',
  'No dates in the next 30 days.': 'Aucune date dans les 30 prochains jours.',
  'Where — pick the map, or Jumper for cross-map play': 'Où — choisis la carte, ou Jumper pour du multi-cartes',
  'Selected:': 'Sélection :',
  'Team-only details': 'Réservé à l’équipe',
  'Expected squad size': 'Taille d’escouade prévue',
  'Voice platform': 'Plateforme vocale',
  'Voice link': 'Lien vocal',
  Goals: 'Objectifs',
  'Defend home BL, push SMC after reset, train new tags…': 'Défendre notre frontière, attaquer SMC après le reset, former de nouveaux tags…',
  'Builds / comp link': 'Lien builds / compo',
  Notes: 'Notes',
  'Meet at spawn 15 min early, mic optional…': 'Rendez-vous au spawn 15 min avant, micro facultatif…',
  Cancel: 'Annuler',
  'Saving…': 'Enregistrement…',
  'Save changes': 'Enregistrer',
  'Post raid': 'Publier le raid',

  // ── Raid page ──────────────────────────────────────────────────────────
  Raid: 'Raid',
  'This raid doesn’t exist anymore, or it’s a team-only raid of another team.': 'Ce raid n’existe plus, ou c’est un raid réservé à une autre équipe.',
  'Back to the calendar': 'Retour au calendrier',
  'You are live! Players on your team can now check in.': 'Tu es en direct ! Les joueurs de ton équipe peuvent maintenant faire leur check-in.',
  'Cancel this raid?': 'Annuler ce raid ?',
  'Raid cancelled.': 'Raid annulé.',
  'official guild raid': 'raid officiel de guilde',
  'Listed by the hub moderators from the guild’s public schedule. Any member of the guild can edit it and take it over.':
    'Ajouté par les modérateurs du hub d’après le planning public de la guilde. Tout membre de la guilde peut le modifier et le reprendre.',
  'listed by moderators': 'ajouté par les modérateurs',
  'member raid': 'raid de membre',
  'team only': 'équipe uniquement',
  'This raid is live right now —': 'Ce raid est en direct —',
  'open the run to check in': 'ouvre la session pour faire ton check-in',
  Where: 'Où',
  'Shows in the Jumper section of the matchup map, in the {color} column.': 'Apparaît dans la section Jumper de la carte du matchup, dans la colonne du camp {color}.',
  'Shows in the {color} third on the matchup map — the side of the organising team this week.':
    'Apparaît dans le tiers {color} de la carte du matchup — le côté de l’équipe organisatrice cette semaine.',
  'Not in a current matchup.': 'Dans aucun matchup actuel.',
  'Open the matchup map →': 'Ouvrir la carte du matchup →',
  'Next dates': 'Prochaines dates',
  'Add this date to your calendar': 'Ajouter cette date à ton agenda',
  'No upcoming dates.': 'Aucune date à venir.',
  'Subscribe to all [{tag}] raids': 'S’abonner à tous les raids [{tag}]',
  'Adds every public raid of this guild to your own calendar app, which then reminds you.':
    'Ajoute tous les raids publics de cette guilde à ton application d’agenda, qui te les rappellera.',
  'Voice channel, goals, expected squad size and notes are shown only to verified members of this raid’s team.':
    'Le salon vocal, les objectifs, la taille d’escouade prévue et les notes ne sont visibles que pour les membres vérifiés de l’équipe de ce raid.',
  'You’re verified on another team — these details stay with the raid’s own team.': 'Tu es vérifié dans une autre équipe — ces détails restent dans l’équipe du raid.',
  'Verify your GW2 account': 'Vérifie ton compte GW2',
  ' to see details for raids on your team.': ' pour voir les détails des raids de ton équipe.',
  'Expected squad': 'Escouade prévue',
  Voice: 'Vocal',
  join: 'rejoindre',
  'Builds / comp': 'Builds / compo',
  'Please don’t share these outside the team.': 'Merci de ne pas partager ces infos hors de l’équipe.',
  'Commander tools': 'Outils du commandant',
  'This raid was listed by the moderators. Editing it makes you its commander.': 'Ce raid a été ajouté par les modérateurs. En le modifiant, tu en deviens le commandant.',
  'Go live': 'Passer en direct',
  Edit: 'Modifier',
  'Cancel raid': 'Annuler le raid',

  // ── Cards ──────────────────────────────────────────────────────────────
  official: 'officiel',
  'Only visible to verified members of this team': 'Visible uniquement par les membres vérifiés de cette équipe',
  ended: 'terminé',
  'live for {d}': 'en direct depuis {d}',
  '{n} checked in': '{n} check-in',
  '{n} players': '{n} joueurs',

  // ── Account ────────────────────────────────────────────────────────────
  Open: 'Ouvre',
  'Name it': 'Nomme-la',
  copy: 'copier',
  'keys made for other tools aren’t accepted.': 'les clés créées pour d’autres outils ne sont pas acceptées.',
  'Tick account, guilds and wvw (nothing else is needed), create it and paste it below.':
    'Coche account, guilds et wvw (rien d’autre n’est nécessaire), crée-la et colle-la ci-dessous.',
  'GW2 API key': 'Clé API GW2',
  'Checking…': 'Vérification…',
  'Your stored key no longer works — paste a new key below to re-verify.': 'Ta clé enregistrée ne fonctionne plus — colle une nouvelle clé ci-dessous pour te revérifier.',
  'Re-checked with the GW2 API.': 'Revérifié auprès de l’API GW2.',
  'Your team changed.': 'Ton équipe a changé.',
  'Your Guild Wars 2 API key is your login — it also verifies your team, guilds and commander tag.':
    'Ta clé API Guild Wars 2 est ton identifiant — elle vérifie aussi ton équipe, tes guildes et ton tag de commandant.',
  'Signed in and verified!': 'Connecté et vérifié !',
  'The key is stored encrypted and only used to re-check your team after each relink. Your account name is never shown publicly — raids only show guild tags.':
    'La clé est stockée chiffrée et sert uniquement à revérifier ton équipe après chaque relink. Ton nom de compte n’est jamais affiché publiquement — les raids n’affichent que des tags de guilde.',
  'Your account record is missing — sign out and in again.': 'Ton profil est introuvable — déconnecte-toi puis reconnecte-toi.',
  'Admin session': 'Session admin',
  'Signed in with the admin access key.': 'Connecté avec la clé d’accès admin.',
  'You can see every team’s raids — including team-only raids with their voice and goals — and use the Moderation tools (reports, raid import, settings, moderators).':
    'Tu vois les raids de toutes les équipes — y compris ceux réservés à une équipe, avec vocal et objectifs — et tu peux utiliser les outils de modération (signalements, import de raids, paramètres, modérateurs).',
  'This session has no GW2 account, so it can’t post raids itself (use Moderation → Import to list raids). To post, sign out and sign in with your own API key — put your account name in WVW_SECRETS.adminAccounts to keep admin rights there too.':
    'Cette session n’a pas de compte GW2 et ne peut donc pas publier de raids elle-même (utilise Modération → Import pour en ajouter). Pour publier, déconnecte-toi et connecte-toi avec ta propre clé API — ajoute ton nom de compte à WVW_SECRETS.adminAccounts pour y garder les droits admin.',
  'Your account': 'Ton compte',
  'visible only to you': 'visible par toi seul',
  'A relink happened and we couldn’t re-check your team automatically (the stored key was removed or is invalid). Paste a key below to re-verify — until then your raids are on hold.':
    'Un relink a eu lieu et nous n’avons pas pu revérifier ton équipe automatiquement (la clé enregistrée a été supprimée ou est invalide). Colle une clé ci-dessous pour te revérifier — d’ici là, tes raids sont en pause.',
  'Your account isn’t on a WvW team right now (no recent WvW activity or no WvW guild selected). You can browse, but posting raids needs a team.':
    'Ton compte n’est dans aucune équipe McM pour le moment (pas d’activité McM récente ou aucune guilde McM choisie). Tu peux naviguer, mais publier des raids nécessite une équipe.',
  Verified: 'Vérifié',
  Verification: 'Vérification',
  'Ask the GW2 API again for your team, guilds and commander tag (uses your stored key).':
    'Redemander à l’API GW2 ton équipe, tes guildes et ton tag de commandant (avec ta clé enregistrée).',
  'Re-check my team now': 'Revérifier mon équipe maintenant',
  'Current team': 'Équipe actuelle',
  'checked {when}': 'vérifié {when}',
  'Commander tag': 'Tag de commandant',
  'After every relink the hub re-checks everyone automatically within about an hour and moves your raids to your new team. Use the button if you want it right now.':
    'Après chaque relink, le hub revérifie tout le monde automatiquement en une heure environ et déplace tes raids vers ta nouvelle équipe. Utilise le bouton si tu veux le faire tout de suite.',
  'Re-verify with a new key': 'Revérifier avec une nouvelle clé',
  'Re-verify': 'Revérifier',
  'Re-verified.': 'Revérifié.',
  Preferences: 'Préférences',
  'Default time zone for raids you post': 'Fuseau horaire par défaut de tes raids',
  'Use my browser ({tz})': 'Celui du navigateur ({tz})',
  'Saved.': 'Enregistré.',
  'Your data': 'Tes données',
  'Stored API key deleted.': 'Clé API enregistrée supprimée.',
  'Forget my API key': 'Oublier ma clé API',
  'Delete your WvW Hub account and data? Your raids are cancelled. This cannot be undone.':
    'Supprimer ton compte et tes données WvW Hub ? Tes raids seront annulés. Action irréversible.',
  'Your data was deleted.': 'Tes données ont été supprimées.',
  'Delete my data': 'Supprimer mes données',
  'Also delete the key on account.arena.net if you no longer use it.': 'Supprime aussi la clé sur account.arena.net si tu ne l’utilises plus.',
  'What we store': 'Ce que nous stockons',

  // ── Guilds ─────────────────────────────────────────────────────────────
  'Guild directory': 'Annuaire des guildes',
  'Active WvW guilds, from public objective claims and verified guild pages. Activity = objectives claimed in the last 4 weeks.':
    'Guildes McM actives, d’après les revendications publiques d’objectifs et les pages de guilde vérifiées. Activité = objectifs revendiqués ces 4 dernières semaines.',
  Search: 'Recherche',
  'Tag or name…': 'Tag ou nom…',
  Playstyle: 'Style de jeu',
  Recruiting: 'Recrute',
  Sort: 'Tri',
  'Sort: activity': 'Tri : activité',
  'Sort: holding now': 'Tri : détient actuellement',
  'Sort: upcoming raids': 'Tri : raids à venir',
  'Sort: tag A–Z': 'Tri : tag A–Z',
  'Could not load guilds: {error}': 'Impossible de charger les guildes : {error}',
  'No guilds match': 'Aucune guilde ne correspond',
  'The directory fills automatically from objective claims every few minutes.': 'L’annuaire se remplit automatiquement toutes les quelques minutes à partir des revendications d’objectifs.',
  'Claims (4w)': 'Revend. (4 sem.)',
  Holding: 'Détient',
  Raids: 'Raids',
  Style: 'Style',
  'Last seen': 'Vue pour la dernière fois',
  'Claimed by its verified guild leader': 'Revendiquée par son chef de guilde vérifié',
  recruiting: 'recrute',
  'Showing 300 of {n} — refine the filters.': '300 sur {n} affichées — affine les filtres.',
  'Objectives claimed per week (last 8 weeks)': 'Objectifs revendiqués par semaine (8 dernières semaines)',
  'Guild page saved.': 'Page de guilde enregistrée.',
  'Guild page (you lead this guild)': 'Page de guilde (tu diriges cette guilde)',
  'About the guild': 'À propos de la guilde',
  Playstyles: 'Styles de jeu',
  Languages: 'Langues',
  'Main time zone': 'Fuseau horaire principal',
  'We’re recruiting': 'Nous recrutons',
  'Public Discord invite': 'Invitation Discord publique',
  Website: 'Site web',
  'Save guild page': 'Enregistrer la page de guilde',
  'Every member of the guild can post raids for it; raids you post as leader show ✓ official.':
    'Chaque membre de la guilde peut publier des raids pour elle ; ceux que tu publies en tant que chef s’affichent ✓ officiels.',
  'Guild not found': 'Guilde introuvable',
  'It appears here once it claims an objective or a member verifies.': 'Elle apparaît ici dès qu’elle revendique un objectif ou qu’un membre se vérifie.',
  'leader verified': 'chef vérifié',
  'leader not signed in': 'chef non connecté',
  'last claim {when}': 'dernière revendication {when}',
  About: 'À propos',
  'Upcoming raids': 'Raids à venir',
  'No raids scheduled': 'Aucun raid prévu',
  'Recent runs': 'Sessions récentes',
  'No runs recorded yet': 'Aucune session enregistrée',
  Activity: 'Activité',
  'Claims (4 weeks)': 'Revendications (4 semaines)',
  'Holding now': 'Détient actuellement',
  'From public objective claims (GW2 API). Fight-focused guilds that rarely claim show low here.':
    'D’après les revendications publiques d’objectifs (API GW2). Les guildes axées sur le combat, qui revendiquent peu, apparaissent faibles ici.',
  'Raid stats (30 days)': 'Statistiques de raids (30 jours)',
  Runs: 'Sessions',
  'Avg duration': 'Durée moy.',
  'Avg squad': 'Escouade moy.',
  'Avg team K/D': 'K/D moy. de l’équipe',
  'on the raid’s map(s)': 'sur la/les carte(s) du raid',
  'Ratings (90 days)': 'Évaluations (90 jours)',
  'From {n} verified attendees who checked in. Each rater counts once.': 'Par {n} participants vérifiés ayant fait leur check-in. Chaque personne compte une fois.',
  'Ratings appear once {n} different verified attendees have rated this guild’s raids.':
    'Les évaluations apparaissent dès que {n} participants vérifiés différents ont évalué les raids de cette guilde.',
  'Guild Discord': 'Discord de la guilde',
  'You’re a member — you can post raids for this guild.': 'Tu es membre — tu peux publier des raids pour cette guilde.',

  // ── Matchups ───────────────────────────────────────────────────────────
  'ends {when}': 'se termine {when}',
  Score: 'Score',
  'Camps / towers / keeps / castle owned': 'Camps / tours / forts / château détenus',
  Owned: 'Détenus',
  'Distinct guilds holding a claim right now': 'Guildes distinctes détenant actuellement une revendication',
  Claims: 'Revend.',
  'Guilds that selected this team as their WvW team': 'Guildes ayant choisi cette équipe comme équipe McM',
  'Per map': 'Par carte',
  'Live from the GW2 API': 'En direct de l’API GW2',
  'updated {when}': 'mis à jour {when}',
  'Could not load matchups: {error}': 'Impossible de charger les matchups : {error}',
  'Next relink (team assignment)': 'Prochain relink (attribution des équipes)',
  'WvW guild selection lockout': 'Verrouillage du choix de guilde McM',

  // ── My raids ───────────────────────────────────────────────────────────
  'Verify first on your Account page.': 'Vérifie-toi d’abord sur ta page Compte.',
  'Raids you post appear on the calendar and the matchup map; voice, goals and notes only for your team. Go live from a raid page.':
    'Tes raids apparaissent dans le calendrier et sur la carte du matchup ; vocal, objectifs et notes uniquement pour ton équipe. Passe en direct depuis la page d’un raid.',
  'Live in your guilds': 'En direct dans tes guildes',
  'hidden by moderators': 'masqué par les modérateurs',
  'You haven’t posted any raids yet': 'Tu n’as encore publié aucun raid',
  'Post one — weekly raids only need to be set up once.': 'Publies-en un — les raids hebdomadaires ne se configurent qu’une fois.',

  // ── Runs ───────────────────────────────────────────────────────────────
  run: 'session',
  Run: 'Session',
  'Run not found.': 'Session introuvable.',
  'scheduled raid →': 'raid prévu →',
  'Started {when}': 'Commencée {when}',
  'Checked in': 'Check-ins',
  'objectives by the guild': 'objectifs par la guilde',
  Duration: 'Durée',
  Squad: 'Escouade',
  'from {source}': 'd’après {source}',
  Results: 'Résultats',
  'Team K/D on map': 'K/D de l’équipe sur la carte',
  '{k} K / {d} D (whole team)': '{k} K / {d} M (toute l’équipe)',
  'no samples': 'aucun échantillon',
  'Objectives claimed': 'Objectifs revendiqués',
  'by this guild': 'par cette guilde',
  Logs: 'Logs',
  '{n} min of fights': '{n} min de combats',
  'Squad kills': 'Éliminations de l’escouade',
  'Squad deaths': 'Morts de l’escouade',
  'Team K/D covers everyone on the team on that map during the window — context, not the squad’s own score. Squad numbers come from uploaded arcdps logs (player names are discarded).':
    'Le K/D de l’équipe couvre tous ses joueurs sur cette carte pendant la période — un contexte, pas le score propre de l’escouade. Les chiffres d’escouade viennent des logs arcdps envoyés (les noms des joueurs sont supprimés).',
  'Sign in and verify to check in to raids and rate them afterwards.': 'Connecte-toi et vérifie-toi pour faire ton check-in aux raids et les évaluer ensuite.',
  ' to check in.': ' pour faire ton check-in.',
  'Joining this raid?': 'Tu rejoins ce raid ?',
  'You’re checked in. You can rate the raid for {n}h after it ends.': 'Ton check-in est fait. Tu pourras évaluer le raid pendant {n} h après sa fin.',
  'Checked in ✋': 'Check-in fait ✋',
  'Check in': 'Check-in',
  'Check-in is for verified players on this raid’s team.': 'Le check-in est réservé aux joueurs vérifiés de l’équipe de ce raid.',
  'Your rating': 'Ton évaluation',
  'Rate this raid': 'Évaluer ce raid',
  'Thanks for rating!': 'Merci pour ton évaluation !',
  'Update rating': 'Mettre à jour l’évaluation',
  'Submit rating': 'Envoyer l’évaluation',
  'The rating window has closed.': 'La période d’évaluation est terminée.',
  'Anonymous. Shown only as guild averages once {n}+ attendees rated.': 'Anonyme. Affiché uniquement en moyenne de guilde dès que {n}+ participants ont évalué.',
  Commander: 'Commandant',
  'Peak squad size you saw': 'Taille d’escouade maximale observée',
  'dps.report links (space separated)': 'Liens dps.report (séparés par des espaces)',
  'Upload your arcdps WvW logs to dps.report — we only keep counts, never names.': 'Envoie tes logs McM arcdps sur dps.report — nous ne gardons que des chiffres, jamais de noms.',
  'Run ended — stats computed.': 'Session terminée — statistiques calculées.',
  'End run': 'Terminer la session',
  'Logs added.': 'Logs ajoutés.',
  'Add logs': 'Ajouter des logs',

  // ── Report dialog ──────────────────────────────────────────────────────
  'Report sent to the moderators. Thank you!': 'Signalement envoyé aux modérateurs. Merci !',
  Report: 'Signaler',
  'Report this raid': 'Signaler ce raid',
  'Report this guild': 'Signaler cette guilde',
  'Report this run': 'Signaler cette session',
  'Moderators review every report. They see the reason and your note — not who you are, and you never see who the commander is.':
    'Les modérateurs examinent chaque signalement. Ils voient le motif et ta note — pas qui tu es ; et tu ne vois jamais qui est le commandant.',
  Reason: 'Motif',
  'Details (optional)': 'Détails (facultatif)',
  'Sending…': 'Envoi…',
  'Send report': 'Envoyer le signalement',

  // ── Moderation + import ────────────────────────────────────────────────
  'Moderators only.': 'Réservé aux modérateurs.',
  Reports: 'Signalements',
  'Import raids': 'Importer des raids',
  Settings: 'Paramètres',
  'Seed the calendar from schedules guilds already publish (commander sheets, guild Discord / forum / Reddit posts). Imported raids show as “listed by moderators” — never ✓ official — follow their guild’s WvW team after relinks, and any verified member of the guild can edit one to take it over.':
    'Remplis le calendrier à partir des plannings que les guildes publient déjà (tableaux de commandants, Discord / forum / Reddit de guilde). Les raids importés s’affichent « ajouté par les modérateurs » — jamais ✓ officiels —, suivent l’équipe McM de leur guilde après les relinks, et tout membre vérifié de la guilde peut en modifier un pour le reprendre.',
  'Paste CSV': 'Coller un CSV',
  Template: 'Modèle',
  'Fill example': 'Remplir l’exemple',
  '{n} data rows · comma, semicolon or tab separated · max 300 rows': '{n} lignes de données · séparées par virgule, point-virgule ou tabulation · max. 300 lignes',
  Preview: 'Aperçu',
  'Import {n} raids': 'Importer {n} raids',
  'Imported: {c} new, {u} updated.': 'Importé : {c} nouveaux, {u} mis à jour.',
  '{n} new': '{n} nouveaux',
  '{n} updated': '{n} mis à jour',
  '{n} errors': '{n} erreurs',
  imported: 'importé',
  Status: 'Statut',
  new: 'nouveau',
  update: 'mise à jour',
  Columns: 'Colonnes',

  // ── Content pages ──────────────────────────────────────────────────────
  'Rules for everyone posting or rating raids on the WvW Hub.': 'Règles pour toutes celles et ceux qui publient ou évaluent des raids sur le WvW Hub.',
  'Spotted a problem? Use the 🚩 Report button on any raid, run or guild page (verified accounts).':
    'Un problème ? Utilise le bouton 🚩 Signaler sur n’importe quelle page de raid, de session ou de guilde (comptes vérifiés).',
  'How WvW Hub works': 'Comment fonctionne le WvW Hub',
  'A cross-guild, cross-team calendar for Guild Wars 2 World vs. World.': 'Un calendrier inter-guildes et inter-équipes pour le McM de Guild Wars 2.',
  'What WvW Hub stores, why, and how to delete it.': 'Ce que le WvW Hub stocke, pourquoi, et comment le supprimer.',
  'Not found': 'Introuvable',
  'This page fell off the cliffs of Stonemist.': 'Cette page est tombée des falaises de Brumepierre.',
  'Back home': 'Retour à l’accueil',

  // ── Relative times ─────────────────────────────────────────────────────
  now: 'maintenant',
  'in {d}': 'dans {d}',
  '{d} ago': 'il y a {d}',

  // ── Independent raids ──────────────────────────────────────────────────
  'Independent raid (no guild)': 'Raid indépendant (sans guilde)',
  independent: 'indépendant',
  'No guild (independent raid)': 'Aucune guilde (raid indépendant)',
  'Shown as an independent raid, without a guild tag. Your account name is never shown.':
    'Affiché comme raid indépendant, sans tag de guilde. Ton nom de compte n’est jamais affiché.',

  // ── Moderation: reports, settings ──────────────────────────────────────
  'Reports, raids, members & bans, raid import and settings.': 'Signalements, raids, membres et bannissements, import de raids et paramètres.',
  'You’re a moderator — you can handle reports and hide raids; members, bans, deleting, import and settings are admin-only.':
    'Tu es modérateur — tu peux traiter les signalements et masquer des raids ; membres, bannissements, suppression, import et paramètres sont réservés aux admins.',
  Members: 'Membres',
  'Done.': 'Fait.',
  'Open reports': 'Ouverts',
  Resolved: 'Résolus',
  Dismissed: 'Rejetés',
  'Nothing here 🎉': 'Rien ici 🎉',
  'Resolution: {text}': 'Résolution : {text}',
  'Note (optional)': 'Note (facultatif)',
  Dismiss: 'Rejeter',
  'Hide raid': 'Masquer le raid',
  'Suspend raid lead': 'Suspendre le meneur',
  'Suspend guild page': 'Suspendre la page de guilde',
  'Revert & reopen': 'Annuler et rouvrir',
  'Moderators never see who posted a raid: actions resolve the owner server-side and are reversible.':
    'Les modérateurs ne voient jamais qui a publié un raid : les actions identifient l’auteur côté serveur et sont réversibles.',
  'Settings saved.': 'Paramètres enregistrés.',
  'Site URL (for iCal links)': 'URL du site (pour les liens iCal)',
  'Community Discord invite (optional public link)': 'Invitation au Discord de la communauté (lien public facultatif)',
  'Site-wide announcement banner': 'Bannière d’annonce pour tout le site',
  'Team name overrides': 'Remplacement des noms d’équipe',
  'Leave empty to use the built-in name. Use this if ArenaNet renames a team.': 'Laisse vide pour utiliser le nom intégré. À utiliser si ArenaNet renomme une équipe.',
  'Save settings': 'Enregistrer les paramètres',

  // ── Moderation: raids ──────────────────────────────────────────────────
  All: 'Tout',
  'Title, guild, team or account…': 'Titre, guilde, équipe ou compte…',
  Show: 'Afficher',
  'All raids': 'Tous les raids',
  Hidden: 'Masqués',
  'Imported (seeded)': 'Importés',
  'Independent (no guild)': 'Indépendants (sans guilde)',
  'Team-only': 'Réservés à l’équipe',
  Refresh: 'Actualiser',
  '{n} selected': '{n} sélectionné(s)',
  'Delete selected': 'Supprimer la sélection',
  'Clear selection': 'Vider la sélection',
  'No raids match': 'Aucun raid ne correspond',
  'Select all': 'Tout sélectionner',
  Select: 'Sélectionner',
  'Posted by': 'Publié par',
  Actions: 'Actions',
  hidden: 'masqué',
  import: 'import',
  'Reason for hiding (shown to moderators only):': 'Motif du masquage (visible uniquement par les modérateurs) :',
  'Raid hidden.': 'Raid masqué.',
  'Raid visible again.': 'Raid de nouveau visible.',
  'Permanently delete {n} raid(s)? This cannot be undone.': 'Supprimer définitivement {n} raid(s) ? Action irréversible.',
  'Deleted.': 'Supprimé.',
  Unhide: 'Réafficher',
  Hide: 'Masquer',
  Delete: 'Supprimer',
  'Hide removes a raid from every public surface and can be undone; Cancel marks it cancelled (the poster can re-activate it by editing); Delete removes it permanently.':
    'Masquer retire un raid de toutes les pages publiques et peut être annulé ; Annuler le marque comme annulé (l’auteur peut le réactiver en le modifiant) ; Supprimer l’efface définitivement.',

  // ── Moderation: members & bans ─────────────────────────────────────────
  Newest: 'Plus récents',
  'Banned / suspended': 'Bannis / suspendus',
  Moderators: 'Modérateurs',
  'Find by GW2 account name (starts with, case-sensitive)': 'Rechercher par nom de compte GW2 (début du nom, sensible à la casse)',
  'No members found': 'Aucun membre trouvé',
  'joined {when}': 'inscrit {when}',
  banned: 'banni',
  'needs re-verify': 'doit se revérifier',
  Unban: 'Débannir',
  'Unbanned.': 'Débanni.',
  Ban: 'Bannir',
  'Banned.': 'Banni.',
  'Make moderator': 'Nommer modérateur',
  'Remove moderator': 'Retirer modérateur',
  'Updated.': 'Mis à jour.',
  'never signed in': 'jamais connecté',
  'Ban an account that hasn’t signed in yet': 'Bannir un compte qui ne s’est encore jamais connecté',
  'Admins come from WVW_SECRETS.adminAccounts. Moderators can hide raids and handle reports; banning, deleting and settings are admin-only.':
    'Les admins proviennent de WVW_SECRETS.adminAccounts. Les modérateurs peuvent masquer des raids et traiter les signalements ; bannir, supprimer et les paramètres sont réservés aux admins.',
  'Ban {name}': 'Bannir {name}',
  'The account can no longer sign in (blocked by GW2 account id and name), is signed out, and its stored API key is deleted. Account names are never shown publicly.':
    'Le compte ne peut plus se connecter (bloqué par identifiant et nom de compte GW2), est déconnecté, et sa clé API enregistrée est supprimée. Les noms de compte ne sont jamais affichés publiquement.',
  'Reason (moderators only)': 'Motif (visible par les modérateurs uniquement)',
  'Their raids': 'Ses raids',
  'Hide (restored on unban)': 'Masquer (rétablis au débannissement)',
  'Delete permanently': 'Supprimer définitivement',
  Admin: 'Admin',
  'Suspend this guild page? All its raids are hidden until it is restored.': 'Suspendre cette page de guilde ? Tous ses raids sont masqués jusqu’à son rétablissement.',
  'Guild page restored.': 'Page de guilde rétablie.',
  'Guild page suspended.': 'Page de guilde suspendue.',
  'Restore guild page': 'Rétablir la page de guilde',

  // ── About / Privacy prose ──────────────────────────────────────────────
  'For everyone': 'Pour tout le monde',
  'The [calendar](/calendar) opens on the **matchup map**: all four maps plus a Jumper section, with every raid of the three teams placed in the third of the team that organises it (a red-team raid on EBG sits in EBG’s red third). Day, Week, Link and Month views list the same raids week by week from reset, in your own time zone.':
    'Le [calendrier](/calendar) s’ouvre sur la **carte du matchup** : les quatre cartes plus une section Jumper, chaque raid des trois équipes étant placé dans le tiers de l’équipe qui l’organise (un raid de l’équipe rouge sur les CBE se trouve dans le tiers rouge). Les vues Jour, Semaine, Link et Mois listent les mêmes raids semaine par semaine à partir du reset, dans ton fuseau horaire.',
  '**Subscribe** adds a live feed for a region, team or guild to Google / Apple / Outlook Calendar — your calendar app then reminds you. The website itself sends no notifications.':
    '**S’abonner** ajoute un flux en direct pour une région, une équipe ou une guilde à Google / Apple / Outlook Agenda — c’est ensuite ton agenda qui te rappelle. Le site lui-même n’envoie aucune notification.',
  '[Matchups](/matchups), relink and reset countdowns and the [guild directory](/guilds) come straight from the official GW2 API — no sign-up needed. Guild activity is measured from public objective claims.':
    'Les [matchups](/matchups), les comptes à rebours de relink et de reset et l’[annuaire des guildes](/guilds) viennent directement de l’API officielle de GW2 — sans inscription. L’activité des guildes est mesurée à partir des revendications publiques d’objectifs.',
  'Sign in by pasting a GW2 API key named `WvW Hub` (account, guilds and wvw permissions). The name proves the key was made for us — keys made for other tools aren’t accepted.':
    'Connecte-toi en collant une clé API GW2 nommée `WvW Hub` (permissions account, guilds et wvw). Le nom prouve que la clé a été créée pour nous — les clés créées pour d’autres outils ne sont pas acceptées.',
  'We read your guilds, whether you lead a guild, whether you own a commander tag, and your current WvW team. After every relink everyone is re-checked automatically and raids move to their commander’s new team; “Re-check my team now” on the Account page does it instantly.':
    'Nous lisons tes guildes, si tu diriges une guilde, si tu possèdes un tag de commandant, et ton équipe McM actuelle. Après chaque relink, tout le monde est revérifié automatiquement et les raids suivent la nouvelle équipe de leur commandant ; « Revérifier mon équipe maintenant » sur la page Compte le fait instantanément.',
  '**Account names are never shown publicly.** Raids are identified only by guild tag — or shown as independent raids.':
    '**Les noms de compte ne sont jamais affichés publiquement.** Les raids ne sont identifiés que par le tag de guilde — ou affichés comme raids indépendants.',
  'Posting raids': 'Publier des raids',
  'Any verified member of a guild can post raids for it — the GW2 API confirms the membership. Raids posted by the guild’s in-game leader carry the “✓ official” badge. You can also post an **independent raid** without a guild.':
    'Tout membre vérifié d’une guilde peut publier des raids pour elle — l’API GW2 confirme l’adhésion. Les raids publiés par le chef de guilde en jeu portent le badge « ✓ officiel ». Tu peux aussi publier un **raid indépendant** sans guilde.',
  'Pick the map (EBG or a borderland) or “Jumper” for cross-map play. Where it shows on the matchup map follows from your team’s colour.':
    'Choisis la carte (CBE ou une frontière) ou « Jumper » pour du multi-cartes. Sa position sur la carte du matchup découle de la couleur de ton équipe.',
  'Choose who sees it: **Everyone** (time, map and guild are public; voice, goals and notes stay with your team) or **Only my team** (the raid is hidden from the other teams entirely).':
    'Choisis qui le voit : **Tout le monde** (heure, carte et guilde sont publiques ; vocal, objectifs et notes restent dans ton équipe) ou **Mon équipe uniquement** (le raid est totalement invisible pour les autres équipes).',
  'Stats & ratings': 'Statistiques et évaluations',
  'Each run records duration, check-ins and arcdps logs uploaded to dps.report — we keep counts only, never player names.':
    'Chaque session enregistre la durée, les check-ins et les logs arcdps envoyés sur dps.report — nous ne gardons que des chiffres, jamais de noms de joueurs.',
  'Only players who checked in to a run can rate it, for {hours} hours, on four aspects. No free-text reviews. Guild averages appear only after {raters} different raters, and each person counts once.':
    'Seuls les joueurs ayant fait leur check-in peuvent évaluer une session, pendant {hours} heures, sur quatre critères. Pas d’avis en texte libre. Les moyennes de guilde n’apparaissent qu’après {raters} évaluateurs différents, et chaque personne compte une fois.',
  Support: 'Soutenir',
  'WvW Hub is a non-commercial passion project. If it helps your community, you can [buy me a coffee on Ko-fi]({kofi}).':
    'Le WvW Hub est un projet passion non commercial. S’il aide ta communauté, tu peux [m’offrir un café sur Ko-fi]({kofi}).',
  'Come and say hi in the [community Discord]({discord}).': 'Viens dire bonjour sur le [Discord de la communauté]({discord}).',
  'Without an account': 'Sans compte',
  'Browsing is anonymous. Pages load data from our own Firebase backend (Google Cloud); your browser never contacts the GW2 API directly. We use no analytics or ad trackers. Your chosen display time zone and language are kept in your browser’s local storage.':
    'La navigation est anonyme. Les pages chargent les données depuis notre propre backend Firebase (Google Cloud) ; ton navigateur ne contacte jamais directement l’API GW2. Nous n’utilisons aucun outil d’analyse ni traceur publicitaire. Le fuseau horaire et la langue choisis sont conservés dans le stockage local de ton navigateur.',
  'With an account': 'Avec un compte',
  '**Guild Wars 2:** account id and name, guild memberships, guild-leader status, commander-tag ownership and current WvW team — read via the API key you sign in with. The account name is visible only to you (and to admins for moderation).':
    '**Guild Wars 2 :** identifiant et nom de compte, appartenance aux guildes, statut de chef de guilde, possession d’un tag de commandant et équipe McM actuelle — lus via la clé API avec laquelle tu te connectes. Le nom de compte n’est visible que par toi (et par les admins pour la modération).',
  '**API key:** stored encrypted (AES-256-GCM) and used only to re-check your team after relinks. Delete it any time on your Account page.':
    '**Clé API :** stockée chiffrée (AES-256-GCM) et utilisée uniquement pour revérifier ton équipe après les relinks. Supprime-la quand tu veux sur ta page Compte.',
  '**Activity:** raids you post, runs you check in to, and your ratings (stored without being shown individually; only guild averages are published).':
    '**Activité :** les raids que tu publies, les sessions où tu fais ton check-in et tes évaluations (jamais affichées individuellement ; seules les moyennes de guilde sont publiées).',
  '**Reports** you file are visible to moderators without your identity. If an account is banned for breaking the rules, its GW2 account id and name are kept on a block list.':
    'Les **signalements** que tu envoies sont visibles par les modérateurs sans ton identité. Si un compte est banni pour non-respect des règles, son identifiant et son nom de compte GW2 sont conservés sur une liste de blocage.',
  Deletion: 'Suppression',
  Legal: 'Mentions légales',

  // ── Feedback, legal notice, stored key, recruitment, past raids, map legend ──
  "**Feedback** you send from the Feedback tab (kind, text, replies) is stored with your account and read only by the hub admins.":
    "Les **retours** envoyés depuis l’onglet Avis (type, texte, réponses) sont stockés avec ton compte et lus uniquement par les admins du hub.",
  "**Recruitment contact:** if you lead a guild and mark it as recruiting, the contact account name you enter is shown publicly on the guild page — the only account name the hub ever shows.":
    "**Contact de recrutement :** si tu diriges une guilde et la marques comme recrutant, le nom de compte de contact saisi est affiché publiquement sur la page de guilde — le seul nom de compte que le hub affiche jamais.",
  "Operator and contact: see the [legal notice](/legal). Under the GDPR you can request access, correction or deletion at any time.":
    "Éditeur et contact : voir les [mentions légales](/legal). Conformément au RGPD, tu peux demander à tout moment l’accès, la rectification ou la suppression de tes données.",
  "Information according to § 5 DDG (German Digital Services Act).":
    "Informations selon le § 5 DDG (loi allemande sur les services numériques).",
  "Operator":
    "Éditeur",
  "Contact":
    "Contact",
  "Email":
    "E-mail",
  "Phone":
    "Téléphone",
  "Responsible for the content (§ 18 (2) MStV)":
    "Responsable du contenu (§ 18 al. 2 MStV)",
  "The operator details haven’t been filled in yet.":
    "Les informations sur l’éditeur n’ont pas encore été renseignées.",
  "Moderation → Settings → Legal notice":
    "Modération → Paramètres → Mentions légales",
  "Liability for content":
    "Responsabilité quant au contenu",
  "Raids, guild pages and other entries are posted by players. We check them only when we learn of a problem (report button, Feedback tab) and then remove unlawful content promptly. We can’t guarantee that schedules, team assignments or match data taken from the GW2 API are correct, complete or up to date.":
    "Les raids, pages de guilde et autres entrées sont publiés par des joueurs. Nous ne les vérifions que lorsqu’un problème nous est signalé (bouton Signaler, onglet Avis) et retirons alors rapidement tout contenu illicite. Nous ne garantissons pas l’exactitude, l’exhaustivité ni l’actualité des horaires, attributions d’équipes ou données de match issues de l’API GW2.",
  "Liability for links":
    "Responsabilité quant aux liens",
  "Raid and guild pages can link to external sites (voice servers, guild websites, Discord). Their operators are solely responsible for their content; we had no knowledge of unlawful content when a link was added and remove such links as soon as we become aware of them.":
    "Les pages de raid et de guilde peuvent renvoyer vers des sites externes (serveurs vocaux, sites de guilde, Discord). Leurs exploitants sont seuls responsables de leur contenu ; nous n’avions connaissance d’aucun contenu illicite lors de l’ajout d’un lien et retirons ces liens dès que nous en avons connaissance.",
  "Copyright and trademarks":
    "Droits d’auteur et marques",
  "WvW Hub is a non-commercial fan project and not affiliated with ArenaNet or NCSOFT. Guild Wars 2, its map art and all related marks are © ArenaNet, LLC / NCSOFT Corporation and used under ArenaNet’s content terms. Everything else on this site — code, texts and design — belongs to its operator unless stated otherwise.":
    "Le WvW Hub est un projet de fan non commercial, non affilié à ArenaNet ni à NCSOFT. Guild Wars 2, ses cartes et toutes les marques associées sont © ArenaNet, LLC / NCSOFT Corporation et utilisés conformément aux conditions de contenu d’ArenaNet. Tout le reste de ce site — code, textes et design — appartient à son éditeur, sauf mention contraire.",
  "The fastest way to reach the team is the [Feedback](/feedback) tab (verified members). Data protection: see the [privacy page](/privacy).":
    "Le moyen le plus rapide de joindre l’équipe est l’onglet [Avis](/feedback) (membres vérifiés). Protection des données : voir la [page de confidentialité](/privacy).",
  "Legal notice (Impressum)":
    "Mentions légales (Impressum)",
  "Shown on the public /legal page. Required for a site run from Germany (§ 5 DDG): name, a postal address where you can be served, and an email address. Stored in the database, not in the code.":
    "Affiché sur la page publique /legal. Obligatoire pour un site exploité depuis l’Allemagne (§ 5 DDG) : nom, adresse postale valable pour les significations et adresse e-mail. Stocké dans la base de données, pas dans le code.",
  "Name":
    "Nom",
  "Postal address":
    "Adresse postale",
  "Phone (optional)":
    "Téléphone (facultatif)",
  "Responsible for content (optional, if not you)":
    "Responsable du contenu (facultatif, si ce n’est pas toi)",
  "Additional information (optional)":
    "Informations complémentaires (facultatif)",
  "Feedback":
    "Avis",
  "Feedback is open to members verified with a GW2 API key.":
    "Les avis sont réservés aux membres vérifiés avec une clé API GW2.",
  "Found a bug, missing a feature, or just want to tell us what you think? We read everything and reply here.":
    "Un bug, une fonctionnalité qui manque, ou simplement envie de donner ton avis ? Nous lisons tout et répondons ici.",
  "My feedback":
    "Mes avis",
  "All feedback (admin)":
    "Tous les avis (admin)",
  "Send feedback":
    "Envoyer un avis",
  "Kind":
    "Type",
  "What happened, what would you like, what do you think? The more detail, the better.":
    "Que s’est-il passé, que souhaites-tu, qu’en penses-tu ? Plus il y a de détails, mieux c’est.",
  "Only the hub admins read this.":
    "Seuls les admins du hub lisent ceci.",
  "Send":
    "Envoyer",
  "Thanks! Your feedback was sent.":
    "Merci ! Ton avis a été envoyé.",
  "Your feedback":
    "Tes avis",
  "No feedback yet":
    "Aucun avis pour l’instant",
  "Your messages and the team’s replies show up here.":
    "Tes messages et les réponses de l’équipe apparaissent ici.",
  "new reply":
    "nouvelle réponse",
  "Reply":
    "Répondre",
  "Add a follow-up…":
    "Ajouter une précision…",
  "Delete this feedback thread?":
    "Supprimer ce fil d’avis ?",
  "WvW Hub team":
    "Équipe WvW Hub",
  "Author":
    "Auteur",
  "You":
    "Toi",
  "Text or account…":
    "Texte ou compte…",
  "{n} thread":
    "{n} fil",
  "{n} threads":
    "{n} fils",
  "{n} unread":
    "{n} non lus",
  "No feedback matches":
    "Aucun avis ne correspond",
  "unread":
    "non lu",
  "Delete this reply?":
    "Supprimer cette réponse ?",
  "Reply as the WvW Hub team (the author sees it on their Feedback tab)…":
    "Répondre au nom de l’équipe WvW Hub (l’auteur le voit dans son onglet Avis)…",
  "Mark read":
    "Marquer comme lu",
  "Delete thread":
    "Supprimer le fil",
  "Delete {n} feedback thread(s)?":
    "Supprimer {n} fil(s) d’avis ?",
  "Bug":
    "Bug",
  "Feature request":
    "Demande de fonctionnalité",
  "Like":
    "J’aime",
  "Dislike":
    "Je n’aime pas",
  "New":
    "Nouveau",
  "Acknowledged":
    "Pris en compte",
  "Planned":
    "Prévu",
  "Done":
    "Fait",
  "Declined":
    "Refusé",
  "Stored API key":
    "Clé API enregistrée",
  "none":
    "aucune",
  "rejected by ArenaNet":
    "refusée par ArenaNet",
  "working":
    "fonctionne",
  "No key is stored — after a relink you’ll need to paste one again. Re-verify below to store one.":
    "Aucune clé n’est enregistrée — après un relink, il faudra en coller une nouvelle. Revérifie-toi ci-dessous pour en enregistrer une.",
  "Key":
    "Clé",
  "Permissions":
    "Permissions",
  "Saved":
    "Enregistrée",
  "Last checked":
    "Dernière vérification",
  "A key is stored. Its details appear after the next re-check — press “Re-check my team now”.":
    "Une clé est enregistrée. Ses détails apparaissent après la prochaine vérification — clique sur « Revérifier mon équipe maintenant ».",
  "Encrypted on the server and only used to re-check your team after relinks — it is never sent back to your browser. You stay signed in on this device across refreshes until you sign out.":
    "Chiffrée sur le serveur et utilisée uniquement pour revérifier ton équipe après les relinks — elle n’est jamais renvoyée à ton navigateur. Sur cet appareil, tu restes connecté même après un rechargement, jusqu’à ta déconnexion.",
  "Recruitment contact (GW2 account name)":
    "Contact de recrutement (nom de compte GW2)",
  "Required while recruiting. Shown publicly on the guild page so players know whom to whisper in-game.":
    "Obligatoire pendant le recrutement. Affiché publiquement sur la page de guilde pour que les joueurs sachent à qui chuchoter en jeu.",
  "Interested? Whisper the recruitment contact in-game:":
    "Intéressé ? Chuchote au contact de recrutement en jeu :",
  "Copied.":
    "Copié.",
  "Upcoming & active":
    "À venir et en cours",
  "Past raids":
    "Raids passés",
  "Past raid — kept for the stats.":
    "Raid passé — conservé pour les statistiques.",
  "Delete raid":
    "Supprimer le raid",
  "Delete run":
    "Supprimer la session",
  "Delete this run with its check-ins and ratings? This cannot be undone.":
    "Supprimer cette session avec ses check-ins et évaluations ? Action irréversible.",
  "This raid is in the past. As a moderator you can still correct it — the date may stay in the past.":
    "Ce raid est passé. En tant que modérateur, tu peux encore le corriger — la date peut rester dans le passé.",
  "Legend":
    "Légende",
  "Marks":
    "Repères",
  "more dates":
    "autres dates",
  "+{n} more dates in this window":
    "+{n} autres dates dans cette période",
  "The raid lead went live — check in on the run page.":
    "Le meneur est en direct — fais ton check-in sur la page de la session.",
  "The same weekly raid repeats in this window.":
    "Le même raid hebdomadaire se répète dans cette période.",
  "Hover or tap a raid for details.":
    "Survole ou touche un raid pour les détails.",
  // Commander tag, squad join, guild admin edit, account hint
  "Clear everything": "Tout effacer",
  "Click a guild to see its page. As leader (👑) you manage its profile and recruitment there. You can post raids for any of them.": "Clique sur une guilde pour ouvrir sa page. En tant que chef (👑), tu y gères le profil et le recrutement. Tu peux publier des raids pour chacune.",
  "Commander’s character name": "Nom du personnage du commandant",
  "Copied": "Copié",
  "Copy — paste it into the in-game chat to join the squad": "Copier — à coller dans le chat en jeu pour rejoindre l’escouade",
  "Edit guild page (admin)": "Modifier la page de guilde (admin)",
  "Locked until the relink": "Verrouillé jusqu’au relink",
  "Now": "Maintenant",
  "Only players verified by API key to be on your team see this — with a copy button next to the raid on the calendar and map. Others never get it.": "Seuls les joueurs de ton équipe vérifiés par clé API voient ceci — avec un bouton de copie à côté du raid dans le calendrier et sur la carte. Les autres ne le reçoivent jamais.",
  "Open the guild page": "Ouvrir la page de guilde",
  "Remove every text, link and setting from this guild page? The leader can fill it in again.": "Supprimer tous les textes, liens et réglages de cette page de guilde ? Le chef pourra la remplir à nouveau.",
  "Squad join (in-game)": "Rejoindre l’escouade (en jeu)",
  "Tag": "Tag",
  "Tag colour": "Couleur du tag",
  "Tag shape": "Forme du tag",
  "The raid’s in-game commander tag (blue commander if none was picked).": "Le tag de commandant du raid en jeu (commandant bleu si aucun n’a été choisi).",
  "The tag players look for in-game — shown on the calendar and the matchup map.": "Le tag que les joueurs cherchent en jeu — affiché dans le calendrier et sur la carte du matchup.",
  "You can change or remove anything the leader wrote. Name and tag come from the GW2 API — to take the whole page down, suspend it below.": "Tu peux modifier ou supprimer tout ce que le chef a écrit. Le nom et le tag viennent de l’API GW2 — pour retirer toute la page, suspends-la ci-dessous.",
  "You lead this guild — open it to edit the guild page and recruitment": "Tu diriges cette guilde — ouvre-la pour modifier la page de guilde et le recrutement",
  "Your guilds": "Tes guildes",
  "Your team only: tap to copy the in-game squad join command.": "Ton équipe uniquement : touche pour copier la commande pour rejoindre l’escouade.",
  "commander tag colour": "couleur du tag de commandant",
  "optional": "facultatif",
  "{color} {shape} tag": "Tag {shape} ({color})",
  "Blue": "Bleu",
  "Cyan": "Cyan",
  "Green": "Vert",
  "Magenta": "Magenta",
  "Orange": "Orange",
  "Purple": "Violet",
  "Red": "Rouge",
  "White": "Blanc",
  "Yellow": "Jaune",
  "Catmander": "Catmander",
  // Remembered devices / staying signed in
  "**Staying signed in:** your browser keeps the sign-in session (a Firebase refresh token) and — if you tick “Remember me” — a random device token, never your API key, so you can sign back in with one click. Both are strictly necessary for the login you asked for. Remove devices on the Account page or with “Sign out & forget this device”; unused device tokens expire after 400 days.": "**Rester connecté :** ton navigateur garde la session de connexion (un jeton d’actualisation Firebase) et — si tu coches « Se souvenir de moi » — un jeton d’appareil aléatoire, jamais ta clé API, pour te reconnecter en un clic. Les deux sont strictement nécessaires à la connexion que tu as demandée. Supprime des appareils sur la page Compte ou avec « Se déconnecter et oublier cet appareil » ; les jetons inutilisés expirent après 400 jours.",
  "Continue": "Continuer",
  "Continue as {name}": "Continuer en tant que {name}",
  "Forget": "Oublier",
  "Forget all": "Tout oublier",
  "Forget every device? Each one then needs the API key again.": "Oublier tous les appareils ? Chacun aura de nouveau besoin de la clé API.",
  "Forget this device": "Oublier cet appareil",
  "Next time it’s one click — no need to look up your API key again. Untick on shared or public computers.": "La prochaine fois, un clic suffit — plus besoin de rechercher ta clé API. Décoche sur un ordinateur partagé ou public.",
  "No remembered devices.": "Aucun appareil mémorisé.",
  "Remember me on this device": "Se souvenir de moi sur cet appareil",
  "Remembered devices": "Appareils mémorisés",
  "Sign out & forget this device": "Se déconnecter et oublier cet appareil",
  "Signing in…": "Connexion…",
  "The admin session is never remembered on a device — after signing out, enter the admin key again.": "La session admin n’est jamais mémorisée sur un appareil — après la déconnexion, saisis de nouveau la clé admin.",
  "This device remembers you — no API key needed.": "Cet appareil te reconnaît — pas besoin de clé API.",
  "This device stays remembered — one click to sign back in.": "Cet appareil reste mémorisé — un clic pour te reconnecter.",
  "Use a different API key": "Utiliser une autre clé API",
  "Use this on shared or public computers.": "À utiliser sur un ordinateur partagé ou public.",
  "Welcome back!": "Bon retour !",
  "You stay signed in until you sign out. A remembered device can sign back in with one click — it holds a random device token, never your API key. Unused tokens expire after 400 days.": "Tu restes connecté jusqu’à ta déconnexion. Un appareil mémorisé peut te reconnecter en un clic — il garde un jeton d’appareil aléatoire, jamais ta clé API. Les jetons inutilisés expirent après 400 jours.",
  "last used {when}": "dernière utilisation {when}",
  "this device": "cet appareil",
  "“Delete my data” on the Account page removes your account, API key, remembered devices, check-ins, ratings and feedback and cancels your raids. Aggregated guild statistics stay. Objective claims (public game data) are only logged while a raid is live and purged after 30 days.": "« Supprimer mes données » sur la page Compte efface ton compte, ta clé API, tes appareils mémorisés, tes check-ins, tes évaluations et tes avis et annule tes raids. Les statistiques agrégées des guildes restent. Les revendications d’objectifs (données de jeu publiques) ne sont enregistrées que pendant un raid en cours et purgées au bout de 30 jours.",
  // Share links (rich previews)
  "Copy a link that shows a rich preview in Discord, WhatsApp and other apps": "Copier un lien qui affiche un aperçu dans Discord, WhatsApp et d’autres applis",
  "Copy this link:": "Copie ce lien :",
  "Link copied — paste it in Discord or any chat for a preview with time, map and tag.": "Lien copié — colle-le dans Discord ou n’importe quel chat pour un aperçu avec l’heure, la carte et le tag.",
  "Link copied. This raid is team-only, so the preview shows no details — your team still gets to the raid.": "Lien copié. Ce raid est réservé à l’équipe, l’aperçu n’affiche donc aucun détail — ton équipe accède quand même au raid.",
  "Share": "Partager",
};

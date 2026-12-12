/**
 * Spanish UI strings. Keys are the English source text (see ./index.ts);
 * `{name}` placeholders and [link](targets) must be kept. `npm test` fails
 * when a string passed to t()/msg() has no entry here.
 */
export const es: Record<string, string> = {
  // ── Navigation, layout, footer ─────────────────────────────────────────
  Home: 'Inicio',
  Calendar: 'Calendario',
  Matchups: 'Enfrentamientos',
  Guilds: 'Clanes',
  'My raids': 'Mis raids',
  Moderation: 'Moderación',
  Account: 'Cuenta',
  'Sign in': 'Iniciar sesión',
  'Sign out': 'Cerrar sesión',
  Menu: 'Menú',
  'Skip to content': 'Saltar al contenido',
  'A community calendar for Guild Wars 2 World vs. World. Built for fun, not for profit.':
    'Un calendario comunitario para el MvM de Guild Wars 2. Hecho por diversión, no por dinero.',
  'Support on Ko-fi': 'Apoyar en Ko-fi',
  'How it works': 'Cómo funciona',
  'Community rules': 'Normas de la comunidad',
  Privacy: 'Privacidad',
  'Community Discord': 'Discord de la comunidad',
  'Fan project, not affiliated with or endorsed by ArenaNet or NCSOFT. Guild Wars 2 and all related marks are trademarks of NCSOFT Corporation. Data from the official GW2 API.':
    'Proyecto de fans, sin relación ni respaldo de ArenaNet o NCSOFT. Guild Wars 2 y todas las marcas relacionadas son marcas registradas de NCSOFT Corporation. Datos de la API oficial de GW2.',
  'Legal notice': 'Aviso legal',
  'Loading…': 'Cargando…',
  Close: 'Cerrar',
  days: 'días',
  hrs: 'h',
  min: 'min',
  sec: 's',
  'Times in': 'Horas en',
  yours: 'la tuya',
  you: 'tú',
  yes: 'sí',
  no: 'no',

  // ── Shared option lists ────────────────────────────────────────────────
  'Eternal Battlegrounds': 'Campos de Batalla Eternos',
  'Red Borderlands': 'Tierras Fronterizas Rojas',
  'Blue Borderlands': 'Tierras Fronterizas Azules',
  'Green Borderlands': 'Tierras Fronterizas Verdes',
  'Jumper — cross-map play': 'Jumper — entre mapas',
  EBG: 'CBE',
  'Red BL': 'TF Rojas',
  'Blue BL': 'TF Azules',
  'Green BL': 'TF Verdes',
  Jumper: 'Jumper',
  // Colours are only used inside sentences, after a masculine noun ("el tercio rojo", "el equipo azul").
  red: 'rojo',
  blue: 'azul',
  green: 'verde',
  'Zerg / blob': 'Zerg / blob',
  'Guild raid': 'Raid de clan',
  Havoc: 'Havoc',
  Roaming: 'Roaming',
  'PPT / objective push': 'PPT / toma de objetivos',
  'Defense / scouting': 'Defensa / exploración',
  'Training / newcomer squad': 'Entrenamiento / escuadra de novatos',
  'GvG / fight night': 'GvG / noche de combates',
  Everyone: 'Todos',
  'Only my team': 'Solo mi equipo',
  'Listed publicly (also on the matchup map) — voice, goals & notes stay team-only':
    'Público (también en el mapa del enfrentamiento) — voz, objetivos y notas quedan solo para el equipo',
  'Hidden from other teams entirely': 'Totalmente oculto para los demás equipos',
  'Open tag — everyone welcome': 'Tag abierto — todos bienvenidos',
  'Guild members only': 'Solo miembros del clan',
  'Invite / sign-up required': 'Con invitación / inscripción',
  Zerg: 'Zerg',
  'Fight guild': 'Clan de combate',
  PPT: 'PPT',
  GvG: 'GvG',
  Casual: 'Casual',
  'Newcomer-friendly': 'Apto para novatos',
  Discord: 'Discord',
  TeamSpeak: 'TeamSpeak',
  Mumble: 'Mumble',
  Other: 'Otro',
  Organisation: 'Organización',
  Communication: 'Comunicación',
  Fun: 'Diversión',
  'Fake / impersonation': 'Falso / suplantación',
  Spam: 'Spam',
  'Harassment / toxicity': 'Acoso / toxicidad',
  'Cheating / ToS violation': 'Trampas / incumplimiento de las condiciones',
  'Spying / leaking comms': 'Espionaje / filtración de comms',
  'Inappropriate content': 'Contenido inapropiado',
  Sun: 'dom',
  Mon: 'lun',
  Tue: 'mar',
  Wed: 'mié',
  Thu: 'jue',
  Fri: 'vie',
  Sat: 'sáb',
  logs: 'logs',
  voice: 'voz',
  checkins: 'check-ins',
  reported: 'dato del comandante',
  cancelled: 'cancelado',
  'on hold': 'en pausa',
  suspended: 'suspendido',
  'Schedule is required.': 'Se necesita un horario.',
  'Unknown time zone.': 'Zona horaria desconocida.',
  'Date must be YYYY-MM-DD.': 'La fecha debe tener el formato AAAA-MM-DD.',
  'Time must be HH:MM (24h).': 'La hora debe tener el formato HH:MM (24 h).',
  'Duration must be between 15 minutes and 12 hours.': 'La duración debe estar entre 15 minutos y 12 horas.',
  'Repeat must be none or weekly.': 'La repetición debe ser «ninguna» o «semanal».',
  'Pick at least one weekday.': 'Elige al menos un día de la semana.',
  'End date must be YYYY-MM-DD.': 'La fecha de fin debe tener el formato AAAA-MM-DD.',
  'End date is before the start date.': 'La fecha de fin es anterior a la de inicio.',

  // ── Community rules ────────────────────────────────────────────────────
  '**1. Be respectful.** No harassment, hate speech, slurs, threats or personal attacks — across *all* teams. Banter is fine; targeting people is not.':
    '**1. Sé respetuoso.** Nada de acoso, discursos de odio, insultos, amenazas ni ataques personales — hacia *todos* los equipos. Las bromas están bien; ir a por alguien, no.',
  '**2. No spying or comms leaking.** Don’t share another team’s raid details, voice channels or plans, and don’t join enemy comms. Team-only details stay with that team.':
    '**2. Nada de espionaje ni filtraciones.** No compartas detalles de raids, canales de voz o planes de otro equipo y no entres en las comms enemigas. Lo que es solo del equipo se queda en el equipo.',
  '**3. Follow ArenaNet’s rules.** No cheats, exploits, botting, account sharing/selling, or third-party tools ArenaNet prohibits. arcdps-style tools within ArenaNet’s policy are fine.':
    '**3. Respeta las normas de ArenaNet.** Nada de trampas, exploits, bots, compartir/vender cuentas ni herramientas de terceros que ArenaNet prohíba. Las herramientas tipo arcdps dentro de su política están permitidas.',
  '**4. No call-out or drama threads.** Problems with a guild or commander go to the report button on the WvW Hub or to a moderator — not into public channels.':
    '**4. Nada de señalamientos ni dramas.** Los problemas con un clan o comandante van al botón Denunciar del WvW Hub o a un moderador — no a los canales públicos.',
  '**5. No doxxing, no account names.** Don’t post other people’s account names, real names, IPs or private info. The Hub only ever shows guild tags — keep it that way.':
    '**5. Nada de doxxing ni nombres de cuenta.** No publiques nombres de cuenta, nombres reales, IP ni datos privados de otros. El Hub solo muestra tags de clan — que siga así.',
  '**6. Never post API keys.** Not yours, not anyone’s — a key is a login. Paste it only into the WvW Hub sign-in form.':
    '**6. Nunca publiques claves API.** Ni la tuya ni la de nadie — una clave es un acceso. Pégala solo en el formulario de inicio de sesión del WvW Hub.',
  '**7. No spam or advertising.** Recruit through your guild page, not raid posts. No unrelated links, selling, or RMT.':
    '**7. Nada de spam ni publicidad.** Recluta desde la página de tu clan, no en las raids. Nada de enlaces ajenos, ventas ni RMT.',
  '**8. Honest raid posts.** Only schedule raids you actually intend to lead, for a guild you actually lead for. Fake or impersonating posts get the guild page suspended.':
    '**8. Raids honestas.** Programa solo raids que de verdad vayas a liderar, para un clan para el que de verdad lideras. Las raids falsas o suplantaciones suponen la suspensión de la página del clan.',
  '**9. Tag your raid’s language honestly** so players know what to expect on comms.':
    '**9. Indica con honestidad el idioma de tu raid** para que todos sepan qué esperar en la voz.',
  '**10. Moderators have the final word.** Disagree? DM a moderator calmly. Ban evasion = permanent ban.':
    '**10. Los moderadores tienen la última palabra.** ¿No estás de acuerdo? Escribe con calma a un moderador. Evadir un baneo = baneo permanente.',

  // ── Home ───────────────────────────────────────────────────────────────
  'Who’s tagging tonight?': '¿Quién taguea esta noche?',
  'Every planned WvW raid on every team — posted by API-verified players, shown in your time zone, on the matchup map or week by week from Friday reset.':
    'Todas las raids de MvM planificadas de todos los equipos — publicadas por jugadores verificados con la API, en tu zona horaria, en el mapa del enfrentamiento o semana a semana desde el reset del viernes.',
  'Open the calendar': 'Abrir el calendario',
  'Sign in with your GW2 API key': 'Inicia sesión con tu clave API de GW2',
  'Post a raid': 'Publicar una raid',
  '+ Post a raid': '+ Publicar una raid',
  'Next relink ({region})': 'Próximo relink ({region})',
  'Weekly reset': 'Reset semanal',
  'Live now': 'En directo',
  'Nobody is live right now': 'Nadie está en directo ahora mismo',
  'Raid leads go live with the button on their raid page.': 'Los líderes salen en directo con el botón de su página de raid.',
  'Coming up (next 36h)': 'Próximamente (36 h)',
  'Full calendar →': 'Calendario completo →',
  'No raids scheduled yet': 'Aún no hay raids programadas',
  'Be the first: any verified guild member can post a raid.': 'Sé el primero: cualquier miembro de clan verificado puede publicar una raid.',
  'Details →': 'Detalles →',
  'Tier {n}': 'Tier {n}',
  Map: 'Mapa',
  'Recently finished': 'Terminadas recientemente',
  'No finished raids in the last 24h.': 'Ninguna raid terminada en las últimas 24 h.',

  // ── Calendar + matchup map ─────────────────────────────────────────────
  'Raid calendar': 'Calendario de raids',
  'Every planned raid — on the matchup map or week by week from reset. Voice and goals are visible to verified members of the same team.':
    'Todas las raids planificadas — en el mapa del enfrentamiento o semana a semana desde el reset. La voz y los objetivos solo los ven los miembros verificados del mismo equipo.',
  Day: 'Día',
  Week: 'Semana',
  Link: 'Link',
  Month: 'Mes',
  Matchup: 'Enfrentamiento',
  Team: 'Equipo',
  'All teams': 'Todos los equipos',
  'My team': 'Mi equipo',
  Type: 'Tipo',
  'All types': 'Todos los tipos',
  Language: 'Idioma',
  Any: 'Cualquiera',
  'All maps': 'Todos los mapas',
  'No map filter': 'Sin filtro de mapa',
  'Cross-map play — hopping between maps': 'Entre mapas — salta de un mapa a otro',
  'Shared centre map': 'Mapa central compartido',
  '{team}’s home': 'Casa de {team}',
  'Home of the {color} team': 'Casa del equipo {color}',
  'Jumper — cross-map play.': 'Jumper — entre mapas.',
  'The squad hops between maps wherever it’s needed (defending, chasing fights, map-hopping havoc). It shows in the Jumper section of the matchup map.':
    'La escuadra cambia de mapa según haga falta (defender, buscar peleas, havoc entre mapas). Aparece en la sección Jumper del mapa del enfrentamiento.',
  'On the matchup map your raid shows in the {color} third — the side of your team ({team}) this week.':
    'En el mapa del enfrentamiento tu raid aparece en el tercio {color} — el lado de tu equipo ({team}) esta semana.',
  'On the matchup map your raid shows in the third of your team’s colour.': 'En el mapa del enfrentamiento tu raid aparece en el tercio del color de tu equipo.',
  'Now + 3h': 'Ahora + 3 h',
  Today: 'Hoy',
  'Until reset': 'Hasta el reset',
  'reset {time}': 'reset {time}',
  '{n} raid': '{n} raid',
  '{n} raids': '{n} raids',
  '+{n} more': '+{n} más',
  LIVE: 'EN VIVO',
  'Posted by the guild leader': 'Publicada por el líder del clan',
  'Team-only raid — hidden from other teams': 'Raid solo para el equipo — oculta para los demás equipos',
  'A raid sits in the third of the team that organises it. 🔒 = only that team can see it.':
    'Cada raid se coloca en el tercio del equipo que la organiza. 🔒 = solo ese equipo la ve.',
  'No jumper raids.': 'Sin raids jumper.',
  'No matchup data yet': 'Aún no hay datos de enfrentamientos',
  'The hub fills matchups from the GW2 API every 5 minutes.': 'El hub obtiene los enfrentamientos de la API de GW2 cada 5 minutos.',
  Previous: 'Anterior',
  Next: 'Siguiente',
  'This week': 'Esta semana',
  'This month': 'Este mes',
  'Link since {time}': 'Link desde {time}',
  'Current link': 'Link actual',
  'relink {time}': 'relink {time}',
  'from reset {time}': 'desde el reset {time}',
  'until reset {time}': 'hasta el reset {time}',
  'No raids.': 'Sin raids.',
  'Before reset · old matchup': 'Antes del reset · enfrentamiento anterior',
  'After reset · new matchup': 'Después del reset · nuevo enfrentamiento',
  'until {time}': 'hasta {time}',
  'from {time}': 'desde {time}',
  'Weekly reset {time} — new matchup': 'Reset semanal {time} — nuevo enfrentamiento',
  'Nothing planned this week for this filter': 'Nada planificado esta semana para este filtro',
  'Try “All teams”, another week — or post the first raid.': 'Prueba «Todos los equipos», otra semana — o publica la primera raid.',
  'Week {n}': 'Semana {n}',
  'Reset {time}': 'Reset {time}',
  'current matchup': 'enfrentamiento actual',
  'The start of this link is shown once the hub has observed a relink; until then the view starts at this week’s reset.':
    'El inicio de este link se muestra en cuanto el hub observe un relink; hasta entonces la vista empieza en el reset de esta semana.',
  'Add these raids to Google / Apple / Outlook Calendar': 'Añadir estas raids a Google / Apple / Outlook Calendar',
  Subscribe: 'Suscribirse',

  // ── Subscribe dialog ───────────────────────────────────────────────────
  'Subscribe: {scope}': 'Suscribirse: {scope}',
  'This adds a live calendar feed to your own calendar app. New, changed and cancelled raids show up there automatically — and your calendar app sends the reminders. The website itself doesn’t send notifications.':
    'Esto añade un feed de calendario en directo a tu propia app de calendario. Las raids nuevas, modificadas y canceladas aparecen ahí automáticamente — y es tu calendario quien envía los recordatorios. La web no envía notificaciones.',
  Reminder: 'Recordatorio',
  'No reminder': 'Sin recordatorio',
  '{n} minutes before': '{n} minutos antes',
  '1 hour before': '1 hora antes',
  '2 hours before': '2 horas antes',
  'Or copy the feed URL (any calendar app: “add calendar from URL”)': 'O copia la URL del feed (cualquier app: «añadir calendario desde URL»)',
  Copy: 'Copiar',
  'Feed URL copied.': 'URL del feed copiada.',
  'Copy failed — select the URL and copy it manually.': 'No se pudo copiar — selecciona la URL y cópiala a mano.',
  'Google Calendar ignores reminders inside feeds: open the calendar’s settings → “Event notifications” to add one. It refreshes subscribed calendars every few hours.':
    'Google Calendar ignora los recordatorios de los feeds: abre la configuración del calendario → «Notificaciones de eventos» para añadir uno. Actualiza los calendarios suscritos cada pocas horas.',
  'Apple Calendar: keep “Remove alerts” unticked when subscribing, or the reminder is dropped.':
    'Calendario de Apple: deja sin marcar «Eliminar alertas» al suscribirte, o se perderá el recordatorio.',
  'The feed only contains public raids (guild, time, map, type) — never voice links or team-only raids.':
    'El feed solo contiene raids públicas (clan, hora, mapa, tipo) — nunca enlaces de voz ni raids solo para el equipo.',

  // ── Raid editor ────────────────────────────────────────────────────────
  'Edit raid': 'Editar raid',
  'Sign in with your GW2 API key to post raids.': 'Inicia sesión con tu clave API de GW2 para publicar raids.',
  'Sign in →': 'Iniciar sesión →',
  'Raid updated.': 'Raid actualizada.',
  'Raid posted to the calendar!': '¡Raid publicada en el calendario!',
  'Public: guild, team, time, map, type, tag and languages. Team-only: squad join, voice, goals, size, builds and notes.':
    'Público: clan, equipo, hora, mapa, tipo, etiqueta e idiomas. Solo para el equipo: unirse al escuadrón, voz, objetivos, tamaño, builds y notas.',
  Basics: 'Lo básico',
  Guild: 'Clan',
  'You lead this guild — the raid shows as ✓ official.': 'Lideras este clan — la raid aparece como ✓ oficial.',
  'Any guild member can post; only the guild leader’s raids carry the ✓ official badge.':
    'Cualquier miembro del clan puede publicar; solo las raids del líder llevan la insignia ✓ oficial.',
  Title: 'Título',
  'Raid type': 'Tipo de raid',
  'Who can join': 'Quién puede unirse',
  'Who can see this raid': 'Quién puede ver esta raid',
  'Languages (max 4)': 'Idiomas (máx. 4)',
  When: 'Cuándo',
  Weekly: 'Semanal',
  'One-off': 'Puntual',
  Starting: 'A partir del',
  Date: 'Fecha',
  'Start time': 'Hora de inicio',
  'Duration (min)': 'Duración (min)',
  'Your time zone': 'Tu zona horaria',
  Days: 'Días',
  'Until (optional)': 'Hasta (opcional)',
  'Preview ({tz})': 'Vista previa ({tz})',
  'No dates in the next 30 days.': 'No hay fechas en los próximos 30 días.',
  'Where — pick the map, or Jumper for cross-map play': 'Dónde — elige el mapa, o Jumper para jugar entre mapas',
  'Selected:': 'Seleccionado:',
  'Team-only details': 'Solo para el equipo',
  'Expected squad size': 'Tamaño de escuadra previsto',
  'Voice platform': 'Plataforma de voz',
  'Voice link': 'Enlace de voz',
  Goals: 'Objetivos',
  'Defend home BL, push SMC after reset, train new tags…': 'Defender nuestras TF, atacar SMC tras el reset, formar nuevos tags…',
  'Builds / comp link': 'Enlace de builds / composición',
  Notes: 'Notas',
  'Meet at spawn 15 min early, mic optional…': 'Quedamos en el spawn 15 min antes, micro opcional…',
  Cancel: 'Cancelar',
  'Saving…': 'Guardando…',
  'Save changes': 'Guardar cambios',
  'Post raid': 'Publicar raid',

  // ── Raid page ──────────────────────────────────────────────────────────
  Raid: 'Raid',
  'This raid doesn’t exist anymore, or it’s a team-only raid of another team.': 'Esta raid ya no existe, o es una raid solo para otro equipo.',
  'Back to the calendar': 'Volver al calendario',
  'You are live! Players on your team can now check in.': '¡Estás en directo! Los jugadores de tu equipo ya pueden hacer check-in.',
  'Cancel this raid?': '¿Cancelar esta raid?',
  'Raid cancelled.': 'Raid cancelada.',
  'official guild raid': 'raid oficial del clan',
  'Listed by the hub moderators from the guild’s public schedule. Any member of the guild can edit it and take it over.':
    'Añadida por los moderadores del hub a partir del horario público del clan. Cualquier miembro del clan puede editarla y hacerse cargo.',
  'listed by moderators': 'añadida por moderadores',
  'member raid': 'raid de miembro',
  'team only': 'solo equipo',
  'This raid is live right now —': 'Esta raid está en directo —',
  'open the run to check in': 'abre la sesión para hacer check-in',
  Where: 'Dónde',
  'Shows in the Jumper section of the matchup map, in the {color} column.': 'Aparece en la sección Jumper del mapa del enfrentamiento, en la columna del equipo {color}.',
  'Shows in the {color} third on the matchup map — the side of the organising team this week.':
    'Aparece en el tercio {color} del mapa del enfrentamiento — el lado del equipo organizador esta semana.',
  'Not in a current matchup.': 'No está en ningún enfrentamiento actual.',
  'Open the matchup map →': 'Abrir el mapa del enfrentamiento →',
  'Next dates': 'Próximas fechas',
  'Add this date to your calendar': 'Añadir esta fecha a tu calendario',
  'No upcoming dates.': 'No hay fechas próximas.',
  'Subscribe to all [{tag}] raids': 'Suscribirse a todas las raids de [{tag}]',
  'Adds every public raid of this guild to your own calendar app, which then reminds you.':
    'Añade todas las raids públicas de este clan a tu app de calendario, que luego te las recordará.',
  'Voice channel, goals, expected squad size and notes are shown only to verified members of this raid’s team.':
    'El canal de voz, los objetivos, el tamaño de escuadra previsto y las notas solo los ven los miembros verificados del equipo de esta raid.',
  'You’re verified on another team — these details stay with the raid’s own team.': 'Estás verificado en otro equipo — estos detalles se quedan en el equipo de la raid.',
  'Verify your GW2 account': 'Verifica tu cuenta de GW2',
  ' to see details for raids on your team.': ' para ver los detalles de las raids de tu equipo.',
  'Expected squad': 'Escuadra prevista',
  Voice: 'Voz',
  join: 'unirse',
  'Builds / comp': 'Builds / composición',
  'Please don’t share these outside the team.': 'Por favor, no compartas esto fuera del equipo.',
  'Commander tools': 'Herramientas del comandante',
  'This raid was listed by the moderators. Editing it makes you its commander.': 'Los moderadores añadieron esta raid. Si la editas, pasas a ser su comandante.',
  'Go live': 'Salir en directo',
  Edit: 'Editar',
  'Cancel raid': 'Cancelar raid',

  // ── Cards ──────────────────────────────────────────────────────────────
  official: 'oficial',
  'Only visible to verified members of this team': 'Solo visible para miembros verificados de este equipo',
  ended: 'terminada',
  'live for {d}': 'en directo desde hace {d}',
  '{n} checked in': '{n} con check-in',
  '{n} players': '{n} jugadores',

  // ── Account ────────────────────────────────────────────────────────────
  Open: 'Abre',
  'Name it': 'Llámala',
  copy: 'copiar',
  'keys made for other tools aren’t accepted.': 'no se aceptan claves creadas para otras herramientas.',
  'Tick account, guilds and wvw (nothing else is needed), create it and paste it below.':
    'Marca account, guilds y wvw (no hace falta nada más), créala y pégala abajo.',
  'GW2 API key': 'Clave API de GW2',
  'Checking…': 'Comprobando…',
  'Your stored key no longer works — paste a new key below to re-verify.': 'Tu clave guardada ya no funciona — pega una nueva abajo para volver a verificarte.',
  'Re-checked with the GW2 API.': 'Comprobado de nuevo con la API de GW2.',
  'Your team changed.': 'Tu equipo ha cambiado.',
  'Your Guild Wars 2 API key is your login — it also verifies your team, guilds and commander tag.':
    'Tu clave API de Guild Wars 2 es tu inicio de sesión — también verifica tu equipo, tus clanes y tu tag de comandante.',
  'Signed in and verified!': '¡Sesión iniciada y verificada!',
  'The key is stored encrypted and only used to re-check your team after each relink. Your account name is never shown publicly — raids only show guild tags.':
    'La clave se guarda cifrada y solo se usa para volver a comprobar tu equipo tras cada relink. Tu nombre de cuenta nunca se muestra públicamente — las raids solo muestran tags de clan.',
  'Your account record is missing — sign out and in again.': 'No se encuentra tu perfil — cierra sesión y vuelve a entrar.',
  'Admin session': 'Sesión de administrador',
  'Signed in with the admin access key.': 'Sesión iniciada con la clave de acceso de administrador.',
  'You can see every team’s raids — including team-only raids with their voice and goals — and use the Moderation tools (reports, raid import, settings, moderators).':
    'Ves las raids de todos los equipos — incluidas las de solo equipo, con voz y objetivos — y puedes usar las herramientas de moderación (denuncias, importación de raids, ajustes, moderadores).',
  'This session has no GW2 account, so it can’t post raids itself (use Moderation → Import to list raids). To post, sign out and sign in with your own API key — put your account name in WVW_SECRETS.adminAccounts to keep admin rights there too.':
    'Esta sesión no tiene cuenta de GW2, así que no puede publicar raids por sí misma (usa Moderación → Importar para añadirlas). Para publicar, cierra sesión y entra con tu propia clave API — pon tu nombre de cuenta en WVW_SECRETS.adminAccounts para conservar ahí los permisos de administrador.',
  'Your account': 'Tu cuenta',
  'visible only to you': 'solo visible para ti',
  'A relink happened and we couldn’t re-check your team automatically (the stored key was removed or is invalid). Paste a key below to re-verify — until then your raids are on hold.':
    'Hubo un relink y no pudimos comprobar tu equipo automáticamente (la clave guardada se borró o no es válida). Pega una clave abajo para volver a verificarte — hasta entonces tus raids quedan en pausa.',
  'Your account isn’t on a WvW team right now (no recent WvW activity or no WvW guild selected). You can browse, but posting raids needs a team.':
    'Tu cuenta no está ahora en ningún equipo de MvM (sin actividad reciente o sin clan de MvM elegido). Puedes navegar, pero para publicar raids necesitas un equipo.',
  Verified: 'Verificado',
  Verification: 'Verificación',
  'Ask the GW2 API again for your team, guilds and commander tag (uses your stored key).':
    'Volver a pedir a la API de GW2 tu equipo, tus clanes y tu tag de comandante (con tu clave guardada).',
  'Re-check my team now': 'Comprobar mi equipo ahora',
  'Current team': 'Equipo actual',
  'checked {when}': 'comprobado {when}',
  'Commander tag': 'Tag de comandante',
  'After every relink the hub re-checks everyone automatically within about an hour and moves your raids to your new team. Use the button if you want it right now.':
    'Tras cada relink el hub vuelve a comprobar a todos automáticamente en aproximadamente una hora y mueve tus raids a tu nuevo equipo. Usa el botón si lo quieres ya.',
  'Re-verify with a new key': 'Volver a verificar con una clave nueva',
  'Re-verify': 'Volver a verificar',
  'Re-verified.': 'Verificado de nuevo.',
  Preferences: 'Preferencias',
  'Default time zone for raids you post': 'Zona horaria por defecto de tus raids',
  'Use my browser ({tz})': 'La del navegador ({tz})',
  'Saved.': 'Guardado.',
  'Your data': 'Tus datos',
  'Stored API key deleted.': 'Clave API guardada eliminada.',
  'Forget my API key': 'Olvidar mi clave API',
  'Delete your WvW Hub account and data? Your raids are cancelled. This cannot be undone.':
    '¿Eliminar tu cuenta y tus datos del WvW Hub? Tus raids se cancelarán. No se puede deshacer.',
  'Your data was deleted.': 'Tus datos se han eliminado.',
  'Delete my data': 'Eliminar mis datos',
  'Also delete the key on account.arena.net if you no longer use it.': 'Borra también la clave en account.arena.net si ya no la usas.',
  'What we store': 'Qué guardamos',

  // ── Guilds ─────────────────────────────────────────────────────────────
  'Guild directory': 'Directorio de clanes',
  'Active WvW guilds, from public objective claims and verified guild pages. Activity = objectives claimed in the last 4 weeks.':
    'Clanes de MvM activos, según las reclamaciones públicas de objetivos y las páginas de clan verificadas. Actividad = objetivos reclamados en las últimas 4 semanas.',
  Search: 'Buscar',
  'Tag or name…': 'Tag o nombre…',
  Playstyle: 'Estilo de juego',
  Recruiting: 'Reclutando',
  Sort: 'Orden',
  'Sort: activity': 'Orden: actividad',
  'Sort: holding now': 'Orden: en posesión ahora',
  'Sort: upcoming raids': 'Orden: próximas raids',
  'Sort: tag A–Z': 'Orden: tag A–Z',
  'Could not load guilds: {error}': 'No se pudieron cargar los clanes: {error}',
  'No guilds match': 'Ningún clan coincide',
  'The directory fills automatically from objective claims every few minutes.': 'El directorio se rellena automáticamente cada pocos minutos a partir de las reclamaciones de objetivos.',
  'Claims (4w)': 'Reclam. (4 sem.)',
  Holding: 'En posesión',
  Raids: 'Raids',
  Style: 'Estilo',
  'Last seen': 'Visto por última vez',
  'Claimed by its verified guild leader': 'Reclamado por su líder de clan verificado',
  recruiting: 'reclutando',
  'Showing 300 of {n} — refine the filters.': 'Mostrando 300 de {n} — afina los filtros.',
  'Objectives claimed per week (last 8 weeks)': 'Objetivos reclamados por semana (últimas 8 semanas)',
  'Guild page saved.': 'Página del clan guardada.',
  'Guild page (you lead this guild)': 'Página del clan (lideras este clan)',
  'About the guild': 'Sobre el clan',
  Playstyles: 'Estilos de juego',
  Languages: 'Idiomas',
  'Main time zone': 'Zona horaria principal',
  'We’re recruiting': 'Estamos reclutando',
  'Public Discord invite': 'Invitación pública de Discord',
  Website: 'Web',
  'Save guild page': 'Guardar página del clan',
  'Every member of the guild can post raids for it; raids you post as leader show ✓ official.':
    'Cualquier miembro del clan puede publicar raids para él; las que publiques como líder aparecen como ✓ oficiales.',
  'Guild not found': 'Clan no encontrado',
  'It appears here once it claims an objective or a member verifies.': 'Aparecerá aquí en cuanto reclame un objetivo o un miembro se verifique.',
  'leader verified': 'líder verificado',
  'leader not signed in': 'líder sin sesión iniciada',
  'last claim {when}': 'última reclamación {when}',
  About: 'Acerca de',
  'Upcoming raids': 'Próximas raids',
  'No raids scheduled': 'No hay raids programadas',
  'Recent runs': 'Sesiones recientes',
  'No runs recorded yet': 'Aún no hay sesiones registradas',
  Activity: 'Actividad',
  'Claims (4 weeks)': 'Reclamaciones (4 semanas)',
  'Holding now': 'En posesión ahora',
  'From public objective claims (GW2 API). Fight-focused guilds that rarely claim show low here.':
    'Según las reclamaciones públicas de objetivos (API de GW2). Los clanes centrados en el combate, que reclaman poco, aparecen bajos aquí.',
  'Raid stats (30 days)': 'Estadísticas de raids (30 días)',
  Runs: 'Sesiones',
  'Avg duration': 'Duración media',
  'Avg squad': 'Escuadra media',
  'Avg team K/D': 'K/D medio del equipo',
  'on the raid’s map(s)': 'en el/los mapa(s) de la raid',
  'Ratings (90 days)': 'Valoraciones (90 días)',
  'From {n} verified attendees who checked in. Each rater counts once.': 'De {n} asistentes verificados que hicieron check-in. Cada persona cuenta una vez.',
  'Ratings appear once {n} different verified attendees have rated this guild’s raids.':
    'Las valoraciones aparecen cuando {n} asistentes verificados distintos han valorado las raids de este clan.',
  'Guild Discord': 'Discord del clan',
  'You’re a member — you can post raids for this guild.': 'Eres miembro — puedes publicar raids para este clan.',

  // ── Matchups ───────────────────────────────────────────────────────────
  'ends {when}': 'termina {when}',
  Score: 'Puntuación',
  'Camps / towers / keeps / castle owned': 'Campamentos / torres / fortalezas / castillo en posesión',
  Owned: 'En posesión',
  'Distinct guilds holding a claim right now': 'Clanes distintos con una reclamación ahora mismo',
  Claims: 'Reclam.',
  'Guilds that selected this team as their WvW team': 'Clanes que eligieron este equipo como su equipo de MvM',
  'Per map': 'Por mapa',
  'Live from the GW2 API': 'En directo desde la API de GW2',
  'updated {when}': 'actualizado {when}',
  'Could not load matchups: {error}': 'No se pudieron cargar los enfrentamientos: {error}',
  'Next relink (team assignment)': 'Próximo relink (asignación de equipos)',
  'WvW guild selection lockout': 'Bloqueo de la elección de clan de MvM',

  // ── My raids ───────────────────────────────────────────────────────────
  'Verify first on your Account page.': 'Verifícate primero en tu página de cuenta.',
  'Raids you post appear on the calendar and the matchup map; voice, goals and notes only for your team. Go live from a raid page.':
    'Tus raids aparecen en el calendario y en el mapa del enfrentamiento; voz, objetivos y notas solo para tu equipo. Sal en directo desde la página de una raid.',
  'Live in your guilds': 'En directo en tus clanes',
  'hidden by moderators': 'oculta por moderadores',
  'You haven’t posted any raids yet': 'Aún no has publicado ninguna raid',
  'Post one — weekly raids only need to be set up once.': 'Publica una — las raids semanales solo se configuran una vez.',

  // ── Runs ───────────────────────────────────────────────────────────────
  run: 'sesión',
  Run: 'Sesión',
  'Run not found.': 'Sesión no encontrada.',
  'scheduled raid →': 'raid programada →',
  'Started {when}': 'Empezó {when}',
  'Checked in': 'Check-ins',
  'objectives by the guild': 'objetivos del clan',
  Duration: 'Duración',
  Squad: 'Escuadra',
  'from {source}': 'según {source}',
  Results: 'Resultados',
  'Team K/D on map': 'K/D del equipo en el mapa',
  '{k} K / {d} D (whole team)': '{k} K / {d} M (todo el equipo)',
  'no samples': 'sin muestras',
  'Objectives claimed': 'Objetivos reclamados',
  'by this guild': 'por este clan',
  Logs: 'Logs',
  '{n} min of fights': '{n} min de combate',
  'Squad kills': 'Bajas de la escuadra',
  'Squad deaths': 'Muertes de la escuadra',
  'Team K/D covers everyone on the team on that map during the window — context, not the squad’s own score. Squad numbers come from uploaded arcdps logs (player names are discarded).':
    'El K/D del equipo incluye a todos sus jugadores en ese mapa durante el periodo — es contexto, no la puntuación propia de la escuadra. Las cifras de la escuadra salen de los logs de arcdps subidos (los nombres de los jugadores se descartan).',
  'Sign in and verify to check in to raids and rate them afterwards.': 'Inicia sesión y verifícate para hacer check-in en las raids y valorarlas después.',
  ' to check in.': ' para hacer check-in.',
  'Joining this raid?': '¿Te unes a esta raid?',
  'You’re checked in. You can rate the raid for {n}h after it ends.': 'Tienes el check-in hecho. Puedes valorar la raid durante {n} h después de que termine.',
  'Checked in ✋': 'Check-in hecho ✋',
  'Check in': 'Hacer check-in',
  'Check-in is for verified players on this raid’s team.': 'El check-in es para jugadores verificados del equipo de esta raid.',
  'Your rating': 'Tu valoración',
  'Rate this raid': 'Valorar esta raid',
  'Thanks for rating!': '¡Gracias por valorar!',
  'Update rating': 'Actualizar valoración',
  'Submit rating': 'Enviar valoración',
  'The rating window has closed.': 'El periodo de valoración ha terminado.',
  'Anonymous. Shown only as guild averages once {n}+ attendees rated.': 'Anónimo. Solo se muestra como media del clan cuando han valorado {n}+ asistentes.',
  Commander: 'Comandante',
  'Peak squad size you saw': 'Tamaño máximo de escuadra que viste',
  'dps.report links (space separated)': 'Enlaces de dps.report (separados por espacios)',
  'Upload your arcdps WvW logs to dps.report — we only keep counts, never names.': 'Sube tus logs de MvM de arcdps a dps.report — solo guardamos cifras, nunca nombres.',
  'Run ended — stats computed.': 'Sesión terminada — estadísticas calculadas.',
  'End run': 'Terminar sesión',
  'Logs added.': 'Logs añadidos.',
  'Add logs': 'Añadir logs',

  // ── Report dialog ──────────────────────────────────────────────────────
  'Report sent to the moderators. Thank you!': 'Denuncia enviada a los moderadores. ¡Gracias!',
  Report: 'Denunciar',
  'Report this raid': 'Denunciar esta raid',
  'Report this guild': 'Denunciar este clan',
  'Report this run': 'Denunciar esta sesión',
  'Moderators review every report. They see the reason and your note — not who you are, and you never see who the commander is.':
    'Los moderadores revisan cada denuncia. Ven el motivo y tu nota — no quién eres; y tú nunca ves quién es el comandante.',
  Reason: 'Motivo',
  'Details (optional)': 'Detalles (opcional)',
  'Sending…': 'Enviando…',
  'Send report': 'Enviar denuncia',

  // ── Moderation + import ────────────────────────────────────────────────
  'Moderators only.': 'Solo para moderadores.',
  Reports: 'Denuncias',
  'Import raids': 'Importar raids',
  Settings: 'Ajustes',
  'Seed the calendar from schedules guilds already publish (commander sheets, guild Discord / forum / Reddit posts). Imported raids show as “listed by moderators” — never ✓ official — follow their guild’s WvW team after relinks, and any verified member of the guild can edit one to take it over.':
    'Llena el calendario con los horarios que los clanes ya publican (hojas de comandantes, Discord / foro / Reddit del clan). Las raids importadas aparecen como «añadida por moderadores» — nunca ✓ oficiales —, siguen al equipo de MvM de su clan tras los relinks, y cualquier miembro verificado del clan puede editar una para hacerse cargo.',
  'Paste CSV': 'Pegar CSV',
  Template: 'Plantilla',
  'Fill example': 'Rellenar ejemplo',
  '{n} data rows · comma, semicolon or tab separated · max 300 rows': '{n} filas de datos · separadas por coma, punto y coma o tabulador · máx. 300 filas',
  Preview: 'Vista previa',
  'Import {n} raids': 'Importar {n} raids',
  'Imported: {c} new, {u} updated.': 'Importado: {c} nuevas, {u} actualizadas.',
  '{n} new': '{n} nuevas',
  '{n} updated': '{n} actualizadas',
  '{n} errors': '{n} errores',
  imported: 'importado',
  Status: 'Estado',
  new: 'nueva',
  update: 'actualización',
  Columns: 'Columnas',

  // ── Content pages ──────────────────────────────────────────────────────
  'Rules for everyone posting or rating raids on the WvW Hub.': 'Normas para todos los que publican o valoran raids en el WvW Hub.',
  'Spotted a problem? Use the 🚩 Report button on any raid, run or guild page (verified accounts).':
    '¿Has visto un problema? Usa el botón 🚩 Denunciar en cualquier página de raid, sesión o clan (cuentas verificadas).',
  'How WvW Hub works': 'Cómo funciona el WvW Hub',
  'A cross-guild, cross-team calendar for Guild Wars 2 World vs. World.': 'Un calendario entre clanes y equipos para el MvM de Guild Wars 2.',
  'What WvW Hub stores, why, and how to delete it.': 'Qué guarda el WvW Hub, por qué y cómo borrarlo.',
  'Not found': 'No encontrado',
  'This page fell off the cliffs of Stonemist.': 'Esta página se ha caído de los acantilados de Piedraniebla.',
  'Back home': 'Volver al inicio',

  // ── Relative times ─────────────────────────────────────────────────────
  now: 'ahora',
  'in {d}': 'en {d}',
  '{d} ago': 'hace {d}',

  // ── Independent raids ──────────────────────────────────────────────────
  'Independent raid (no guild)': 'Raid independiente (sin clan)',
  independent: 'independiente',
  'No guild (independent raid)': 'Sin clan (raid independiente)',
  'Shown as an independent raid, without a guild tag. Your account name is never shown.':
    'Se muestra como raid independiente, sin tag de clan. Tu nombre de cuenta nunca se muestra.',

  // ── Moderation: reports, settings ──────────────────────────────────────
  'Reports, raids, members & bans, raid import and settings.': 'Denuncias, raids, miembros y baneos, importación de raids y ajustes.',
  'You’re a moderator — you can handle reports and hide raids; members, bans, deleting, import and settings are admin-only.':
    'Eres moderador — puedes gestionar denuncias y ocultar raids; miembros, baneos, borrado, importación y ajustes son solo para administradores.',
  Members: 'Miembros',
  'Done.': 'Hecho.',
  'Open reports': 'Abiertas',
  Resolved: 'Resueltas',
  Dismissed: 'Descartadas',
  'Nothing here 🎉': 'Nada por aquí 🎉',
  'Resolution: {text}': 'Resolución: {text}',
  'Note (optional)': 'Nota (opcional)',
  Dismiss: 'Descartar',
  'Hide raid': 'Ocultar raid',
  'Suspend raid lead': 'Suspender al líder',
  'Suspend guild page': 'Suspender la página del clan',
  'Revert & reopen': 'Revertir y reabrir',
  'Moderators never see who posted a raid: actions resolve the owner server-side and are reversible.':
    'Los moderadores nunca ven quién publicó una raid: las acciones identifican al autor en el servidor y son reversibles.',
  'Settings saved.': 'Ajustes guardados.',
  'Site URL (for iCal links)': 'URL del sitio (para enlaces iCal)',
  'Community Discord invite (optional public link)': 'Invitación al Discord de la comunidad (enlace público opcional)',
  'Site-wide announcement banner': 'Banner de anuncios para todo el sitio',
  'Team name overrides': 'Sustituir nombres de equipo',
  'Leave empty to use the built-in name. Use this if ArenaNet renames a team.': 'Déjalo vacío para usar el nombre integrado. Úsalo si ArenaNet cambia el nombre de un equipo.',
  'Save settings': 'Guardar ajustes',

  // ── Moderation: raids ──────────────────────────────────────────────────
  All: 'Todo',
  'Title, guild, team or account…': 'Título, clan, equipo o cuenta…',
  Show: 'Mostrar',
  'All raids': 'Todas las raids',
  Hidden: 'Ocultas',
  'Imported (seeded)': 'Importadas',
  'Independent (no guild)': 'Independientes (sin clan)',
  'Team-only': 'Solo equipo',
  Refresh: 'Actualizar',
  '{n} selected': '{n} seleccionada(s)',
  'Delete selected': 'Eliminar selección',
  'Clear selection': 'Quitar selección',
  'No raids match': 'Ninguna raid coincide',
  'Select all': 'Seleccionar todo',
  Select: 'Seleccionar',
  'Posted by': 'Publicada por',
  Actions: 'Acciones',
  hidden: 'oculta',
  import: 'importación',
  'Reason for hiding (shown to moderators only):': 'Motivo para ocultarla (solo lo ven los moderadores):',
  'Raid hidden.': 'Raid oculta.',
  'Raid visible again.': 'Raid visible de nuevo.',
  'Permanently delete {n} raid(s)? This cannot be undone.': '¿Eliminar definitivamente {n} raid(s)? No se puede deshacer.',
  'Deleted.': 'Eliminado.',
  Unhide: 'Mostrar',
  Hide: 'Ocultar',
  Delete: 'Eliminar',
  'Hide removes a raid from every public surface and can be undone; Cancel marks it cancelled (the poster can re-activate it by editing); Delete removes it permanently.':
    'Ocultar quita una raid de todas las páginas públicas y se puede deshacer; Cancelar la marca como cancelada (el autor puede reactivarla editándola); Eliminar la borra definitivamente.',

  // ── Moderation: members & bans ─────────────────────────────────────────
  Newest: 'Más recientes',
  'Banned / suspended': 'Baneados / suspendidos',
  Moderators: 'Moderadores',
  'Find by GW2 account name (starts with, case-sensitive)': 'Buscar por nombre de cuenta de GW2 (empieza por, distingue mayúsculas)',
  'No members found': 'No se encontraron miembros',
  'joined {when}': 'se unió {when}',
  banned: 'baneado',
  'needs re-verify': 'debe volver a verificarse',
  Unban: 'Desbanear',
  'Unbanned.': 'Desbaneado.',
  Ban: 'Banear',
  'Banned.': 'Baneado.',
  'Make moderator': 'Hacer moderador',
  'Remove moderator': 'Quitar moderador',
  'Updated.': 'Actualizado.',
  'never signed in': 'nunca ha iniciado sesión',
  'Ban an account that hasn’t signed in yet': 'Banear una cuenta que aún no ha iniciado sesión',
  'Admins come from WVW_SECRETS.adminAccounts. Moderators can hide raids and handle reports; banning, deleting and settings are admin-only.':
    'Los administradores vienen de WVW_SECRETS.adminAccounts. Los moderadores pueden ocultar raids y gestionar denuncias; banear, eliminar y los ajustes son solo para administradores.',
  'Ban {name}': 'Banear a {name}',
  'The account can no longer sign in (blocked by GW2 account id and name), is signed out, and its stored API key is deleted. Account names are never shown publicly.':
    'La cuenta ya no puede iniciar sesión (bloqueada por ID y nombre de cuenta de GW2), se cierra su sesión y se borra su clave API guardada. Los nombres de cuenta nunca se muestran públicamente.',
  'Reason (moderators only)': 'Motivo (solo para moderadores)',
  'Their raids': 'Sus raids',
  'Hide (restored on unban)': 'Ocultar (se restauran al desbanear)',
  'Delete permanently': 'Eliminar definitivamente',
  Admin: 'Admin',
  'Suspend this guild page? All its raids are hidden until it is restored.': '¿Suspender esta página de clan? Todas sus raids quedan ocultas hasta que se restaure.',
  'Guild page restored.': 'Página del clan restaurada.',
  'Guild page suspended.': 'Página del clan suspendida.',
  'Restore guild page': 'Restaurar la página del clan',

  // ── About / Privacy prose ──────────────────────────────────────────────
  'For everyone': 'Para todos',
  'The [calendar](/calendar) opens on the **matchup map**: all four maps plus a Jumper section, with every raid of the three teams placed in the third of the team that organises it (a red-team raid on EBG sits in EBG’s red third). Day, Week, Link and Month views list the same raids week by week from reset, in your own time zone.':
    'El [calendario](/calendar) se abre en el **mapa del enfrentamiento**: los cuatro mapas más una sección Jumper, con cada raid de los tres equipos en el tercio del equipo que la organiza (una raid del equipo rojo en los CBE está en el tercio rojo). Las vistas Día, Semana, Link y Mes muestran las mismas raids semana a semana desde el reset, en tu zona horaria.',
  '**Subscribe** adds a live feed for a region, team or guild to Google / Apple / Outlook Calendar — your calendar app then reminds you. The website itself sends no notifications.':
    '**Suscribirse** añade un feed en directo de una región, equipo o clan a Google / Apple / Outlook Calendar — y es tu calendario quien te avisa. La web no envía notificaciones.',
  '[Matchups](/matchups), relink and reset countdowns and the [guild directory](/guilds) come straight from the official GW2 API — no sign-up needed. Guild activity is measured from public objective claims.':
    'Los [enfrentamientos](/matchups), las cuentas atrás de relink y reset y el [directorio de clanes](/guilds) vienen directamente de la API oficial de GW2 — sin registro. La actividad de los clanes se mide a partir de las reclamaciones públicas de objetivos.',
  'Sign in by pasting a GW2 API key named `WvW Hub` (account, guilds and wvw permissions). The name proves the key was made for us — keys made for other tools aren’t accepted.':
    'Inicia sesión pegando una clave API de GW2 llamada `WvW Hub` (permisos account, guilds y wvw). El nombre demuestra que la clave se creó para nosotros — no se aceptan claves de otras herramientas.',
  'We read your guilds, whether you lead a guild, whether you own a commander tag, and your current WvW team. After every relink everyone is re-checked automatically and raids move to their commander’s new team; “Re-check my team now” on the Account page does it instantly.':
    'Leemos tus clanes, si lideras alguno, si tienes tag de comandante y tu equipo de MvM actual. Tras cada relink se vuelve a comprobar a todos automáticamente y las raids pasan al nuevo equipo de su comandante; «Comprobar mi equipo ahora» en la página de cuenta lo hace al instante.',
  '**Account names are never shown publicly.** Raids are identified only by guild tag — or shown as independent raids.':
    '**Los nombres de cuenta nunca se muestran públicamente.** Las raids solo se identifican por el tag del clan — o se muestran como raids independientes.',
  'Posting raids': 'Publicar raids',
  'Any verified member of a guild can post raids for it — the GW2 API confirms the membership. Raids posted by the guild’s in-game leader carry the “✓ official” badge. You can also post an **independent raid** without a guild.':
    'Cualquier miembro verificado de un clan puede publicar raids para él — la API de GW2 confirma la pertenencia. Las raids del líder del clan llevan la insignia «✓ oficial». También puedes publicar una **raid independiente** sin clan.',
  'Pick the map (EBG or a borderland) or “Jumper” for cross-map play. Where it shows on the matchup map follows from your team’s colour.':
    'Elige el mapa (CBE o unas Tierras Fronterizas) o «Jumper» para jugar entre mapas. Dónde aparece en el mapa del enfrentamiento depende del color de tu equipo.',
  'Choose who sees it: **Everyone** (time, map and guild are public; voice, goals and notes stay with your team) or **Only my team** (the raid is hidden from the other teams entirely).':
    'Elige quién la ve: **Todos** (hora, mapa y clan son públicos; voz, objetivos y notas quedan en tu equipo) o **Solo mi equipo** (la raid es totalmente invisible para los demás equipos).',
  'Stats & ratings': 'Estadísticas y valoraciones',
  'Each run records duration, check-ins and arcdps logs uploaded to dps.report — we keep counts only, never player names.':
    'Cada sesión registra duración, check-ins y logs de arcdps subidos a dps.report — solo guardamos cifras, nunca nombres de jugadores.',
  'Only players who checked in to a run can rate it, for {hours} hours, on four aspects. No free-text reviews. Guild averages appear only after {raters} different raters, and each person counts once.':
    'Solo quien hizo check-in en una sesión puede valorarla, durante {hours} horas, en cuatro aspectos. Sin reseñas de texto libre. Las medias del clan solo aparecen tras {raters} valoraciones de personas distintas, y cada persona cuenta una vez.',
  Support: 'Apoyar',
  'WvW Hub is a non-commercial passion project. If it helps your community, you can [buy me a coffee on Ko-fi]({kofi}).':
    'El WvW Hub es un proyecto personal sin ánimo de lucro. Si ayuda a tu comunidad, puedes [invitarme a un café en Ko-fi]({kofi}).',
  'Come and say hi in the [community Discord]({discord}).': 'Pásate a saludar por el [Discord de la comunidad]({discord}).',
  'Without an account': 'Sin cuenta',
  'Browsing is anonymous. Pages load data from our own Firebase backend (Google Cloud); your browser never contacts the GW2 API directly. We use no analytics or ad trackers. Your chosen display time zone and language are kept in your browser’s local storage.':
    'La navegación es anónima. Las páginas cargan datos desde nuestro propio backend de Firebase (Google Cloud); tu navegador nunca contacta directamente con la API de GW2. No usamos analítica ni rastreadores publicitarios. La zona horaria y el idioma elegidos se guardan en el almacenamiento local de tu navegador.',
  'With an account': 'Con cuenta',
  '**Guild Wars 2:** account id and name, guild memberships, guild-leader status, commander-tag ownership and current WvW team — read via the API key you sign in with. The account name is visible only to you (and to admins for moderation).':
    '**Guild Wars 2:** ID y nombre de cuenta, clanes, si eres líder de clan, si tienes tag de comandante y tu equipo de MvM actual — leídos con la clave API con la que inicias sesión. El nombre de cuenta solo lo ves tú (y los administradores para moderar).',
  '**API key:** stored encrypted (AES-256-GCM) and used only to re-check your team after relinks. Delete it any time on your Account page.':
    '**Clave API:** guardada cifrada (AES-256-GCM) y usada solo para volver a comprobar tu equipo tras los relinks. Bórrala cuando quieras en tu página de cuenta.',
  '**Activity:** raids you post, runs you check in to, and your ratings (stored without being shown individually; only guild averages are published).':
    '**Actividad:** las raids que publicas, las sesiones en las que haces check-in y tus valoraciones (nunca se muestran individualmente; solo se publican medias del clan).',
  '**Reports** you file are visible to moderators without your identity. If an account is banned for breaking the rules, its GW2 account id and name are kept on a block list.':
    'Las **denuncias** que envías las ven los moderadores sin tu identidad. Si una cuenta es baneada por incumplir las normas, su ID y nombre de cuenta de GW2 se guardan en una lista de bloqueo.',
  Deletion: 'Eliminación',
  Legal: 'Legal',

  // ── Feedback, legal notice, stored key, recruitment, past raids, map legend ──
  "**Feedback** you send from the Feedback tab (kind, text, replies) is stored with your account and read only by the hub admins.":
    "Los **comentarios** que envías desde la pestaña Opiniones (tipo, texto, respuestas) se guardan con tu cuenta y solo los leen los administradores del hub.",
  "**Recruitment contact:** if you lead a guild and mark it as recruiting, the contact account name you enter is shown publicly on the guild page — the only account name the hub ever shows.":
    "**Contacto de reclutamiento:** si lideras un clan y lo marcas como reclutando, el nombre de cuenta de contacto que indiques se muestra públicamente en la página del clan — el único nombre de cuenta que el hub muestra.",
  "Operator and contact: see the [legal notice](/legal). Under the GDPR you can request access, correction or deletion at any time.":
    "Responsable y contacto: consulta el [aviso legal](/legal). Según el RGPD puedes solicitar en cualquier momento el acceso, la rectificación o la supresión de tus datos.",
  "Information according to § 5 DDG (German Digital Services Act).":
    "Información según el § 5 DDG (ley alemana de servicios digitales).",
  "Operator":
    "Responsable",
  "Contact":
    "Contacto",
  "Email":
    "Correo electrónico",
  "Phone":
    "Teléfono",
  "Responsible for the content (§ 18 (2) MStV)":
    "Responsable del contenido (§ 18 apdo. 2 MStV)",
  "The operator details haven’t been filled in yet.":
    "Aún no se han indicado los datos del responsable.",
  "Moderation → Settings → Legal notice":
    "Moderación → Ajustes → Aviso legal",
  "Liability for content":
    "Responsabilidad por los contenidos",
  "Raids, guild pages and other entries are posted by players. We check them only when we learn of a problem (report button, Feedback tab) and then remove unlawful content promptly. We can’t guarantee that schedules, team assignments or match data taken from the GW2 API are correct, complete or up to date.":
    "Las raids, páginas de clan y demás entradas las publican los jugadores. Solo las revisamos cuando nos enteramos de un problema (botón Denunciar, pestaña Opiniones) y entonces retiramos de inmediato el contenido ilícito. No garantizamos que los horarios, las asignaciones de equipo o los datos de enfrentamientos de la API de GW2 sean correctos, completos o actuales.",
  "Liability for links":
    "Responsabilidad por los enlaces",
  "Raid and guild pages can link to external sites (voice servers, guild websites, Discord). Their operators are solely responsible for their content; we had no knowledge of unlawful content when a link was added and remove such links as soon as we become aware of them.":
    "Las páginas de raids y clanes pueden enlazar a sitios externos (servidores de voz, webs de clan, Discord). Sus responsables son los únicos responsables de su contenido; no teníamos constancia de contenido ilícito al añadir un enlace y retiramos esos enlaces en cuanto lo sabemos.",
  "Copyright and trademarks":
    "Derechos de autor y marcas",
  "WvW Hub is a non-commercial fan project and not affiliated with ArenaNet or NCSOFT. Guild Wars 2, its map art and all related marks are © ArenaNet, LLC / NCSOFT Corporation and used under ArenaNet’s content terms. Everything else on this site — code, texts and design — belongs to its operator unless stated otherwise.":
    "El WvW Hub es un proyecto de fans sin ánimo de lucro, sin relación con ArenaNet ni NCSOFT. Guild Wars 2, sus mapas y todas las marcas relacionadas son © ArenaNet, LLC / NCSOFT Corporation y se usan conforme a las condiciones de contenido de ArenaNet. Todo lo demás de este sitio — código, textos y diseño — pertenece a su responsable, salvo que se indique lo contrario.",
  "The fastest way to reach the team is the [Feedback](/feedback) tab (verified members). Data protection: see the [privacy page](/privacy).":
    "La forma más rápida de contactar con el equipo es la pestaña [Opiniones](/feedback) (miembros verificados). Protección de datos: consulta la [página de privacidad](/privacy).",
  "Legal notice (Impressum)":
    "Aviso legal (Impressum)",
  "Shown on the public /legal page. Required for a site run from Germany (§ 5 DDG): name, a postal address where you can be served, and an email address. Stored in the database, not in the code.":
    "Se muestra en la página pública /legal. Obligatorio para un sitio gestionado desde Alemania (§ 5 DDG): nombre, una dirección postal válida para notificaciones y un correo electrónico. Se guarda en la base de datos, no en el código.",
  "Name":
    "Nombre",
  "Postal address":
    "Dirección postal",
  "Phone (optional)":
    "Teléfono (opcional)",
  "Responsible for content (optional, if not you)":
    "Responsable del contenido (opcional, si no eres tú)",
  "Additional information (optional)":
    "Información adicional (opcional)",
  "Feedback":
    "Opiniones",
  "Feedback is open to members verified with a GW2 API key.":
    "Las opiniones están abiertas a miembros verificados con una clave API de GW2.",
  "Found a bug, missing a feature, or just want to tell us what you think? We read everything and reply here.":
    "¿Has encontrado un bug, echas en falta algo o simplemente quieres decirnos qué piensas? Lo leemos todo y respondemos aquí.",
  "My feedback":
    "Mis opiniones",
  "All feedback (admin)":
    "Todas las opiniones (admin)",
  "Send feedback":
    "Enviar opinión",
  "Kind":
    "Tipo",
  "What happened, what would you like, what do you think? The more detail, the better.":
    "¿Qué ha pasado, qué te gustaría, qué opinas? Cuantos más detalles, mejor.",
  "Only the hub admins read this.":
    "Solo lo leen los administradores del hub.",
  "Send":
    "Enviar",
  "Thanks! Your feedback was sent.":
    "¡Gracias! Tu opinión se ha enviado.",
  "Your feedback":
    "Tus opiniones",
  "No feedback yet":
    "Aún no hay opiniones",
  "Your messages and the team’s replies show up here.":
    "Tus mensajes y las respuestas del equipo aparecen aquí.",
  "new reply":
    "nueva respuesta",
  "Reply":
    "Responder",
  "Add a follow-up…":
    "Añadir algo más…",
  "Delete this feedback thread?":
    "¿Eliminar este hilo de opinión?",
  "WvW Hub team":
    "Equipo del WvW Hub",
  "Author":
    "Autor",
  "You":
    "Tú",
  "Text or account…":
    "Texto o cuenta…",
  "{n} thread":
    "{n} hilo",
  "{n} threads":
    "{n} hilos",
  "{n} unread":
    "{n} sin leer",
  "No feedback matches":
    "Ninguna opinión coincide",
  "unread":
    "sin leer",
  "Delete this reply?":
    "¿Eliminar esta respuesta?",
  "Reply as the WvW Hub team (the author sees it on their Feedback tab)…":
    "Responder como equipo del WvW Hub (el autor lo ve en su pestaña Opiniones)…",
  "Mark read":
    "Marcar como leído",
  "Delete thread":
    "Eliminar hilo",
  "Delete {n} feedback thread(s)?":
    "¿Eliminar {n} hilo(s) de opinión?",
  "Bug":
    "Bug",
  "Feature request":
    "Petición de función",
  "Like":
    "Me gusta",
  "Dislike":
    "No me gusta",
  "New":
    "Nuevo",
  "Acknowledged":
    "Visto",
  "Planned":
    "Planificado",
  "Done":
    "Hecho",
  "Declined":
    "Rechazado",
  "Stored API key":
    "Clave API guardada",
  "none":
    "ninguna",
  "rejected by ArenaNet":
    "rechazada por ArenaNet",
  "working":
    "funciona",
  "No key is stored — after a relink you’ll need to paste one again. Re-verify below to store one.":
    "No hay ninguna clave guardada — tras un relink tendrás que pegar una de nuevo. Vuelve a verificarte abajo para guardar una.",
  "Key":
    "Clave",
  "Permissions":
    "Permisos",
  "Saved":
    "Guardada",
  "Last checked":
    "Última comprobación",
  "A key is stored. Its details appear after the next re-check — press “Re-check my team now”.":
    "Hay una clave guardada. Sus detalles aparecen tras la próxima comprobación — pulsa «Comprobar mi equipo ahora».",
  "Encrypted on the server and only used to re-check your team after relinks — it is never sent back to your browser. You stay signed in on this device across refreshes until you sign out.":
    "Se guarda cifrada en el servidor y solo se usa para volver a comprobar tu equipo tras los relinks — nunca se devuelve a tu navegador. En este dispositivo sigues con la sesión iniciada aunque recargues, hasta que cierres sesión.",
  "Recruitment contact (GW2 account name)":
    "Contacto de reclutamiento (nombre de cuenta de GW2)",
  "Required while recruiting. Shown publicly on the guild page so players know whom to whisper in-game.":
    "Obligatorio mientras recluten. Se muestra públicamente en la página del clan para que los jugadores sepan a quién susurrar en el juego.",
  "Interested? Whisper the recruitment contact in-game:":
    "¿Te interesa? Susurra al contacto de reclutamiento en el juego:",
  "Copied.":
    "Copiado.",
  "Upcoming & active":
    "Próximas y activas",
  "Past raids":
    "Raids pasadas",
  "Past raid — kept for the stats.":
    "Raid pasada — se conserva para las estadísticas.",
  "Delete raid":
    "Eliminar raid",
  "Delete run":
    "Eliminar sesión",
  "Delete this run with its check-ins and ratings? This cannot be undone.":
    "¿Eliminar esta sesión con sus check-ins y valoraciones? No se puede deshacer.",
  "This raid is in the past. As a moderator you can still correct it — the date may stay in the past.":
    "Esta raid ya pasó. Como moderador puedes corregirla igualmente — la fecha puede quedar en el pasado.",
  "Legend":
    "Leyenda",
  "Marks":
    "Marcas",
  "more dates":
    "más fechas",
  "+{n} more dates in this window":
    "+{n} fechas más en este periodo",
  "The raid lead went live — check in on the run page.":
    "El líder está en directo — haz check-in en la página de la sesión.",
  "The same weekly raid repeats in this window.":
    "La misma raid semanal se repite en este periodo.",
  "Hover or tap a raid for details.":
    "Pasa el ratón o toca una raid para ver los detalles.",
  // Commander tag, squad join, guild admin edit, account hint
  "Clear everything": "Borrar todo",
  "Click a guild to see its page. As leader (👑) you manage its profile and recruitment there. You can post raids for any of them.": "Haz clic en un clan para ver su página. Como líder (👑) gestionas allí el perfil y el reclutamiento. Puedes publicar raids para cualquiera de ellos.",
  "Commander’s character name": "Nombre del personaje del comandante",
  "Copied": "Copiado",
  "Copy — paste it into the in-game chat to join the squad": "Copiar — pégalo en el chat del juego para unirte al escuadrón",
  "Edit guild page (admin)": "Editar página del clan (admin)",
  "Locked until the relink": "Bloqueado hasta el relink",
  "Now": "Ahora",
  "Only players verified by API key to be on your team see this — with a copy button next to the raid on the calendar and map. Others never get it.": "Solo los jugadores de tu equipo verificados con clave API ven esto — con un botón de copiar junto al raid en el calendario y el mapa. Los demás nunca lo reciben.",
  "Open the guild page": "Abrir la página del clan",
  "Remove every text, link and setting from this guild page? The leader can fill it in again.": "¿Quitar todos los textos, enlaces y ajustes de esta página de clan? El líder puede volver a rellenarla.",
  "Squad join (in-game)": "Unirse al escuadrón (en el juego)",
  "Tag": "Etiqueta",
  "Tag colour": "Color de la etiqueta",
  "Tag shape": "Forma de la etiqueta",
  "The raid’s in-game commander tag (blue commander if none was picked).": "La etiqueta de comandante del raid en el juego (comandante azul si no se eligió ninguna).",
  "The tag players look for in-game — shown on the calendar and the matchup map.": "La etiqueta que los jugadores buscan en el juego — se muestra en el calendario y en el mapa del enfrentamiento.",
  "You can change or remove anything the leader wrote. Name and tag come from the GW2 API — to take the whole page down, suspend it below.": "Puedes cambiar o quitar todo lo que escribió el líder. El nombre y la etiqueta vienen de la API de GW2 — para retirar toda la página, suspéndela abajo.",
  "You lead this guild — open it to edit the guild page and recruitment": "Lideras este clan — ábrelo para editar la página del clan y el reclutamiento",
  "Your guilds": "Tus clanes",
  "Your team only: tap to copy the in-game squad join command.": "Solo tu equipo: toca para copiar el comando del juego para unirte al escuadrón.",
  "commander tag colour": "color de la etiqueta de comandante",
  "optional": "opcional",
  "{color} {shape} tag": "Etiqueta de {shape} ({color})",
  "Blue": "Azul",
  "Cyan": "Cian",
  "Green": "Verde",
  "Magenta": "Magenta",
  "Orange": "Naranja",
  "Purple": "Morado",
  "Red": "Rojo",
  "White": "Blanco",
  "Yellow": "Amarillo",
  "Catmander": "Catmander",
  // Remembered devices / staying signed in
  "**Staying signed in:** your browser keeps the sign-in session (a Firebase refresh token) and — if you tick “Remember me” — a random device token, never your API key, so you can sign back in with one click. Both are strictly necessary for the login you asked for. Remove devices on the Account page or with “Sign out & forget this device”; unused device tokens expire after 400 days.": "**Seguir conectado:** tu navegador guarda la sesión (un token de actualización de Firebase) y — si marcas «Recordarme» — un token de dispositivo aleatorio, nunca tu clave API, para que vuelvas a entrar con un clic. Ambos son estrictamente necesarios para el inicio de sesión que pediste. Quita dispositivos en la página de cuenta o con «Cerrar sesión y olvidar este dispositivo»; los tokens sin uso caducan a los 400 días.",
  "Continue": "Continuar",
  "Continue as {name}": "Continuar como {name}",
  "Forget": "Olvidar",
  "Forget all": "Olvidar todos",
  "Forget every device? Each one then needs the API key again.": "¿Olvidar todos los dispositivos? Cada uno volverá a necesitar la clave API.",
  "Forget this device": "Olvidar este dispositivo",
  "Next time it’s one click — no need to look up your API key again. Untick on shared or public computers.": "La próxima vez basta un clic — no tendrás que buscar tu clave API otra vez. Desmárcalo en ordenadores compartidos o públicos.",
  "No remembered devices.": "No hay dispositivos recordados.",
  "Remember me on this device": "Recordarme en este dispositivo",
  "Remembered devices": "Dispositivos recordados",
  "Sign out & forget this device": "Cerrar sesión y olvidar este dispositivo",
  "Signing in…": "Iniciando sesión…",
  "The admin session is never remembered on a device — after signing out, enter the admin key again.": "La sesión de admin nunca se recuerda en un dispositivo — tras cerrar sesión, vuelve a introducir la clave de admin.",
  "This device remembers you — no API key needed.": "Este dispositivo te recuerda — no hace falta clave API.",
  "This device stays remembered — one click to sign back in.": "Este dispositivo sigue recordado — un clic para volver a entrar.",
  "Use a different API key": "Usar otra clave API",
  "Use this on shared or public computers.": "Úsalo en ordenadores compartidos o públicos.",
  "Welcome back!": "¡Bienvenido de nuevo!",
  "You stay signed in until you sign out. A remembered device can sign back in with one click — it holds a random device token, never your API key. Unused tokens expire after 400 days.": "Sigues conectado hasta que cierres sesión. Un dispositivo recordado vuelve a iniciar sesión con un clic — guarda un token de dispositivo aleatorio, nunca tu clave API. Los tokens sin uso caducan a los 400 días.",
  "last used {when}": "último uso {when}",
  "this device": "este dispositivo",
  "“Delete my data” on the Account page removes your account, API key, remembered devices, check-ins, ratings and feedback and cancels your raids. Aggregated guild statistics stay. Objective claims (public game data) are only logged while a raid is live and purged after 30 days.": "«Eliminar mis datos» en la página de cuenta borra tu cuenta, tu clave API, tus dispositivos recordados, tus check-ins, tus valoraciones y tus opiniones y cancela tus raids. Las estadísticas agregadas de los clanes se mantienen. Las reclamaciones de objetivos (datos públicos del juego) solo se registran mientras un raid está en directo y se borran a los 30 días.",
  // Share links (rich previews)
  "Copy a link that shows a rich preview in Discord, WhatsApp and other apps": "Copiar un enlace que muestra una vista previa en Discord, WhatsApp y otras apps",
  "Copy this link:": "Copia este enlace:",
  "Link copied — paste it in Discord or any chat for a preview with time, map and tag.": "Enlace copiado — pégalo en Discord o en cualquier chat para ver una vista previa con hora, mapa y etiqueta.",
  "Link copied. This raid is team-only, so the preview shows no details — your team still gets to the raid.": "Enlace copiado. Este raid es solo para el equipo, así que la vista previa no muestra detalles — tu equipo sigue llegando al raid.",
  "Share": "Compartir",
};

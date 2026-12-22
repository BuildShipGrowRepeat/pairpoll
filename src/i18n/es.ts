import type { Messages } from "./index";

export const es = {
  // Sign-in email
  emailSubject: "Tu enlace de acceso a Pairpoll",
  emailBody: "Abre este enlace para iniciar sesión en Pairpoll:\n\n{link}\n\nFunciona una sola vez y caduca en 15 minutos. Si no lo pediste, ignora este correo.",

  // error404
  // Page title.
  error404PageNotFoundPairpoll: "Página no encontrada | Pairpoll",
  // Page meta description.
  error404ThisPageDoesnTExist: "Esta página no existe.",
  error404ThisPageDoesnTExist2: "Esta página no existe",
  error404TheAddressMayBeMistypedOrThe: "Puede que la dirección esté mal escrita o que la página se haya movido. Si alguien te envió un enlace de votación, pídele uno nuevo.",
  error404GoToTheHomePage: "Ir al inicio",
  error404CreateAPoll: "Crear encuesta",

  // error500
  // Page title.
  error500SomethingWentWrongPairpoll: "Algo salió mal | Pairpoll",
  // Page meta description.
  error500PairpollCouldnTFinishThisRequest: "Pairpoll no pudo completar esta solicitud.",
  error500SomethingWentWrong: "Algo salió mal",
  error500PairpollCouldnTFinishThisRequestIt: "Pairpoll no pudo completar esta solicitud. El problema es nuestro. Espera un momento y recarga la página.",
  error500GoToTheHomePage: "Ir al inicio",

  // about
  aboutAboutPairpoll: "Acerca de Pairpoll",
  // Page title.
  aboutAboutPairpoll2: "Acerca de | Pairpoll",
  // Page meta description.
  aboutPairpollIsAFreeOpenSourcePoll: "Pairpoll es una encuesta gratis y de código abierto para comparar imágenes o videos cara a cara. Un proyecto personal de Vladimir Terekhov, creado en Attract Group.",
  aboutPairpollIsAFreeOpenSourcePoll2: "Pairpoll es una encuesta gratis y de código abierto para comparar imágenes o videos cara a cara. Subes varias opciones, envías un enlace y cada persona elige la mejor de cada par hasta definir su top.",
  aboutFreeAndOpenSource: "Gratis y de código abierto",
  aboutOtherProjects: "Otros proyectos",
  aboutContact: "Contacto",

  // feedback
  // Page title.
  feedbackFeedbackPairpoll: "Comentarios | Pairpoll",
  // Page meta description.
  feedbackTellUsWhatWasUnclearWhatBroke: "Cuéntanos qué no quedó claro, qué falló o qué te gustaría que hiciera Pairpoll. Envíanos un correo o usa GitHub para hacer una pregunta o informar de un problema.",
  feedbackFeedback: "Comentarios",
  feedbackTellUsWhatWasUnclearWhatBroke2: "Cuéntanos qué no quedó claro, qué falló o qué te gustaría que hiciera Pairpoll.",
  feedbackSendAnEmail: "Enviar un correo",
  feedbackAskAQuestionOrReportAnIssue: "Hacer una pregunta o informar de un problema en GitHub",

  // home
  homeAFreeImageAndVideoPollUpload: "Encuesta gratis con imágenes o videos. Sube de 2 a 16, comparte un enlace y la gente elige la mejor opción de cada par. Ves el top de cada votante y el ranking general.",
  homeAFreePollForImagesAndVideos: "Una encuesta gratis para comparar imágenes o videos cara a cara.",
  // Page title.
  homeFreeImageAndVideoPollRankedHead: "Encuesta con imágenes o videos, gratis y por pares | Pairpoll",
  homeTooManyGoodOptions: "¿Demasiadas opciones buenas?",
  homeLetPeoplePickTwoAtATime: "Muéstralas por pares y deja que la gente elija.",
  homeAFreePollForImagesAndVideos2: "Crea una encuesta gratis. Sube de 2 a 16 imágenes o videos y envía un enlace. Cada persona elige la mejor opción de cada par hasta definir sus favoritas.",
  homeCreateAFreePoll: "Crear encuesta gratis",
  homeTryTheSamplePoll: "Probar un ejemplo",
  homeFreeAndOpenSourceVotersDonT: "Gratis y de código abierto. No hace falta registrarse para votar.",
  homeHowItWorks: "Cómo funciona",
  homeChoosingFromAFullGridIsHard: "En una cuadrícula con muchas opciones cuesta elegir. Entre dos es fácil, así que cada votante ve solo dos opciones a la vez.",
  homePairpollProductDemoMakingAPollVoting: "Demo de Pairpoll: crear una encuesta, votar y leer el ranking",
  homePutYourOptionsTogether: "Reúne tus opciones",
  homeAdd2To16ImagesOrVideos: "Añade de 2 a 16 imágenes o videos y la pregunta que verán los votantes.",
  homeSendOneLink: "Envía un enlace",
  homeShareItWithFriendsYourTeamOr: "Compártelo con amigos, con tu equipo o con tu público. Cada persona elige entre dos opciones, unas cuantas veces.",
  homeSeeTheFavourites: "Descubre las favoritas",
  homeYouGetEachPersonSTopList: "Recibes el top de cada persona y un ranking general.",
  homeWhatYouCanRank: "Qué puedes comparar",
  homeAnythingPeopleCanJudgeByLookingImages: "Todo lo que se pueda valorar con solo mirarlo. Imágenes o videos, un solo tipo por encuesta.",
  homeGoodToKnow: "Conviene saber",
  homeVotersDonTSignUp: "Se vota sin registro",
  homeTheyOpenTheLinkTypeAName: "Basta con abrir el enlace, escribir un nombre y empezar a elegir.",
  homeTop13Or5: "Top 1, 3 o 5",
  homeYouChooseHowLongEachVoterS: "Tú decides cuántos puestos tiene el top de cada votante.",
  homeVideosCanPlayOnce: "Videos que se ven una sola vez",
  homeTurnThisOnAndEachVideoPlays: "Activa esta opción y cada video se reproduce hasta el final antes de que se pueda elegir.",
  homeUpTo200Voters: "Hasta 200 votantes",
  homeThatIsTheLimitForOnePoll: "Es el límite de cada encuesta. El límite predeterminado es de 50; súbelo antes de iniciar la encuesta. Cada navegador vota una vez.",
  homeYourAIAgentCanRunThePoll: "Tu agente de IA puede encargarse de la encuesta",
  homeAskYourAssistantToSetUpA: "Pide a tu asistente de IA que prepare una encuesta, te envíe el enlace y lea los resultados.",
  // Screen reader label.
  homeWorksWith: "Funciona con",
  homeReadTheAgentDocs: "Ver la documentación para agentes",
  homePairpollAgentDemoAnAIAgentCreates: "Demo de Pairpoll con agentes: un agente de IA crea una encuesta y lee los resultados",
  // Screen reader label.
  homeExampleCommand: "Comando de ejemplo",
  homeMCPServer: "Servidor MCP",
  homeFreeAndOpenSource: "Gratis y de código abierto",
  homeAboutPairpoll: "Acerca de Pairpoll",
  homeGotAFewOptionsFindTheFavourite: "¿Tienes varias opciones? Encuentra la favorita",
  homeItSFreeAndYourVotersDon: "Es gratis, y no hace falta una cuenta para votar.",
  homeCreateAPoll: "Crear encuesta",

  // signin
  signinYouReSignedOut: "Sesión cerrada.",
  signinYouReSignedOutOnEveryDevice: "Sesión cerrada en todos los dispositivos.",
  signinYourAccountAndPollsAreDeleted: "Tu cuenta y tus encuestas se eliminaron.",
  signinYourSessionEndedSignInAgainTo: "Tu sesión terminó. Inicia sesión de nuevo para continuar.",
  // Page title.
  signinSignInPairpoll: "Iniciar sesión | Pairpoll",
  // Page meta description.
  signinSignInToPairpollWithALink: "Inicia sesión en Pairpoll con un enlace que llega a tu correo.",
  signinSignIn: "Iniciar sesión",
  signinWeLlEmailYouALinkNo: "Te enviaremos un enlace por correo. Sin contraseña. El primer enlace también crea tu cuenta.",
  signinEmail: "Correo",
  signinEmailMeALink: "Enviar enlace",
  signinVotersNeverNeedAnAccountOnlyPeople: "Para votar nunca hace falta una cuenta. Solo inicia sesión quien crea encuestas.",
  signinCheckYourEmail: "Revisa tu correo",
  signinNoEmailAfterAFewMinutesIn: "¿No llega el correo en unos minutos? En Gmail, mira también en Notificaciones (o Actualizaciones) y en Spam, o inténtalo de nuevo.",
  signinUseADifferentEmail: "Usar otro correo",
  signinEnterAnEmailAddressLikeNameExample: "Escribe una dirección de correo como nombre@example.com.",
  signinSending: "Enviando…",
  signinLocalDevelopment: "Desarrollo local",
  // Development-only hint; local is a bold label.
  signinLocalHint: "{local}: no se envía ningún correo.",
  signinOpenTheSignInLink: "Abrir el enlace de acceso",
  signinNoLinkWasIssuedTheCheckOr: "No se generó ningún enlace. Puede que lo haya impedido la verificación o el límite por correo.",

  // alternative
  alternativeCreateAFreePoll: "Crear encuesta gratis",
  // Screen reader label for the comparison table’s first column.
  alternativeTopic: "Tema",

  // alternativesIndex
  // Page title.
  alternativesIndexFreeAlternativesToPollAndPreferenceTools: "Alternativas gratis para encuestas y tests de preferencia | Pairpoll",
  // Page meta description.
  alternativesIndexHowPairpollComparesWithOtherToolsFor: "Pairpoll frente a otras herramientas para encuestas con imágenes o videos y para tests de preferencia. Cada página enlaza datos del sitio de la otra herramienta.",
  // Page title.
  alternativesIndexPairpollComparedWithOtherTools: "Pairpoll comparado con otras herramientas",
  alternativesIndexEachPageComparesOneToolWithPairpoll: "Cada página compara una herramienta con Pairpoll, con datos de las páginas de esa herramienta, y dice cuándo conviene más la otra.",
  alternativesIndexToolAlternative: "Alternativa a {tool}",

  // account
  accountAccount: "Cuenta",
  accountEmail: "Correo",
  accountSignOut: "Cerrar sesión",
  accountSignOutOfThisBrowser: "Cierra la sesión en este navegador.",
  accountSignOutEverywhere: "Cerrar todas las sesiones",
  accountSignOutOfEveryBrowserIncludingThis: "Cierra la sesión en todos los navegadores, incluido este. Tus claves de API siguen funcionando.",
  accountServiceOwner: "Administración del servicio",
  accountReportsTakeDownsAndBlockedAccounts: "Denuncias, retiradas y cuentas bloqueadas.",
  accountOpenOwnerPage: "Abrir administración",
  accountDeleteAccount: "Eliminar cuenta",
  accountDeletesYourAccountEveryPollAllFiles: "Elimina tu cuenta, todas las encuestas, todos los archivos y todos los votos. Los enlaces de votación dejan de funcionar de inmediato.",
  accountSignOutEverywhere2: "¿Cerrar todas las sesiones?",
  accountEveryBrowserSignedInToThisAccount: "Se cerrará la sesión en todos los navegadores que usan esta cuenta, incluido este. Las claves de API siguen funcionando.",
  accountDeleteYourAccount: "¿Eliminar tu cuenta?",
  accountYourAccountEveryPollAllFilesAnd: "Se eliminarán tu cuenta, todas las encuestas, todos los archivos y todos los votos. Los enlaces de votación y las claves de API dejan de funcionar de inmediato. No se puede deshacer. Más adelante podrás registrarte de nuevo con este correo, normalmente después de un día.",

  // polls
  pollsCountOfLimitVoters: "Votantes: {count} de {limit}",
  pollsYourPolls: "Tus encuestas",
  pollsCreateAPoll: "Crear encuesta",
  pollsNoPollsYet: "Aún no hay encuestas",
  pollsUpload2To16ImagesOrVideos: "Sube de 2 a 16 imágenes o videos, haz una pregunta y comparte un enlace.",
  // Duplicate poll button.
  pollsDuplicate: "Duplicar",
  // Delete poll button.
  pollsDelete: "Eliminar",
  pollsDuplicating: "Duplicando…",
  pollsDeleteThisPoll: "¿Eliminar esta encuesta?",
  pollsQuestionAndAllItsFilesAndVotes: "Se eliminará “{question}” con todos sus archivos y votos. El enlace de votación deja de funcionar de inmediato.",
  pollsDeletePoll: "Eliminar encuesta",

  // keys
  keysAPIKeys: "Claves de API",
  keysKeyName: "Nombre de la clave",
  keysSoYouKnowLaterWhereItS: "Para saber más adelante dónde se usa, por ejemplo “CLI del trabajo”.",
  // Input placeholder.
  keysAPIKey: "Clave de API",
  keysCreateKey: "Crear clave",
  keysYourKeys: "Tus claves",
  keysNoKeysYet: "Aún no hay claves.",
  keysConnectedApps: "Apps conectadas",
  keysClaudeChatGPTAndOtherAppsYouApproved: "Claude, ChatGPT y otras apps que autorizaste en Pairpoll.",
  keysNoConnectedApps: "No hay apps conectadas.",
  // Revoke API key button.
  keysRevoke: "Revocar",
  keysCreatedDate: "Creada: {date}",
  keysRevokeName: "¿Revocar “{name}”?",
  keysAnythingUsingThisKeyStopsWorkingRight: "Todo lo que use esta clave dejará de funcionar de inmediato. No se puede deshacer.",
  keysRevokeKey: "Revocar clave",
  keysNameRevoked: "Clave revocada: {name}.",
  // Disconnect connected app button.
  keysDisconnect: "Desconectar",
  keysConnectedDateHost: "Conectada: {date} · {host}",
  keysDisconnectName: "¿Desconectar “{name}”?",
  keysTheAppStopsBeingAbleToUse: "La app ya no podrá usar tu cuenta de Pairpoll. Podrás autorizarla de nuevo más adelante.",
  keysNameDisconnected: "App desconectada: {name}.",
  keysCopyNameNow: "Copia ahora la clave “{name}”",
  keysThisIsTheOnlyTimeTheKey: "La clave solo se muestra esta vez. Si la pierdes, revócala y crea otra.",
  keysNewAPIKey: "Nueva clave de API",
  keysCopyKey: "Copiar clave",
  keysIVeSavedIt: "Clave guardada",

  // new
  newNewPoll: "Nueva encuesta",

  // use
  useOtherThingsToRank: "Qué más puedes comparar",

  // usesIndex
  // Page title.
  usesIndexImageAndVideoPollsWhatYouCan: "Encuestas con imágenes o videos: qué comparar | Pairpoll",
  // Page meta description.
  usesIndexUsePairpollAsAnImagePollOr: "Haz encuestas con imágenes o videos: la gente que elijas compara cara a cara miniaturas, creatividades publicitarias, logos, diseños, fotos y más.",
  usesIndexWhatYouCanRank: "Qué puedes comparar",
  usesIndexAnythingPeopleCanJudgeByLookingEach: "Todo lo que se pueda valorar con solo mirarlo. Cada página muestra cómo funciona una encuesta para ese tipo de elección.",

  // guide
  guideAllGuides: "Todas las guías",

  // guidesIndex
  // Page title.
  guidesIndexGuidesToImagePollsAndPairwiseRanking: "Guías de encuestas con imágenes y ranking por pares | Pairpoll",
  // Page meta description.
  guidesIndexShortGuidesOnVotingInPairsHow: "Guías breves sobre la votación por pares: cómo funciona, cuántos votantes necesitas, cómo probar anuncios antes de invertir y test de preferencia frente a test A/B.",
  guidesIndexGuides: "Guías",
  guidesIndexShortAnswersToTheQuestionsThatCome: "Respuestas breves a las preguntas que surgen al comparar imágenes o videos con personas reales.",

  // voterPage
  voterPagePollNotFoundPairpoll: "Encuesta no encontrada | Pairpoll",
  voterPageThisPollDoesnTExist: "Esta encuesta no existe",
  voterPageCheckThatTheLinkIsCompleteOr: "Comprueba que el enlace esté completo o pide uno nuevo a quien te lo envió.",
  voterPageReportThisPoll: "Denunciar esta encuesta",

  // sharedResults
  sharedResultsResultsQuestion: "Resultados: {question}",
  sharedResultsResultsNotFoundPairpoll: "Resultados no encontrados | Pairpoll",
  sharedResultsVotingOpen: "Votación abierta",
  sharedResultsVotingClosed: "Votación cerrada",
  sharedResultsOverallRanking: "Ranking general",
  sharedResultsNoOneHasFinishedVotingYetCheck: "Nadie ha terminado de votar todavía. Vuelve más tarde.",
  sharedResultsVoters: "Votantes",
  // Screen reader label for a voter’s ranking.
  sharedResultsNameSTopList: "Top de {name}",
  sharedResultsTheseResultsArenTShared: "Estos resultados no se comparten",
  sharedResultsTheLinkMayBeWrongOrThe: "Puede que el enlace no sea correcto o que quien creó la encuesta haya desactivado la página de resultados.",

  // confirm
  // Page title.
  confirmFinishSigningInPairpoll: "Terminar de iniciar sesión | Pairpoll",
  // Page meta description.
  confirmFinishSigningInToPairpoll: "Termina de iniciar sesión en Pairpoll.",
  confirmFinishSigningIn: "Termina de iniciar sesión",
  confirmSignInToPairpollInThisBrowser: "Inicia sesión en Pairpoll en este navegador.",
  confirmSignIn: "Iniciar sesión",
  confirmThisLinkNoLongerWorks: "Este enlace ya no funciona",
  confirmSignInLinksWorkOnceAndExpire: "Los enlaces de acceso funcionan una sola vez y caducan a los 15 minutos. Pide uno nuevo.",
  confirmGetANewLink: "Pedir otro enlace",
  confirmSigningIn: "Iniciando sesión…",

  // device
  // Page title.
  deviceApproveTheCLIPairpoll: "Autorizar la CLI | Pairpoll",
  // Page meta description.
  deviceLetThePairpollCLIUseYourAccount: "Permite que la CLI de Pairpoll use tu cuenta.",
  deviceApproveTheCLI: "Autorizar la CLI",
  deviceCodeFromTheTerminal: "Código de la terminal",
  // CLI sign-in approval button.
  deviceApprove: "Autorizar",
  deviceDidnTStartThisYourselfCloseThis: "¿No iniciaste esto tú? Cierra esta página. No pasa nada mientras no lo autorices.",
  deviceTheCLIIsSignedIn: "La CLI tiene la sesión iniciada",
  deviceGoBackToYourTerminalYouCan: "Vuelve a tu terminal. Puedes cerrar esta página.",
  deviceEnterThe8CharacterCodeShownIn: "Escribe el código de 8 caracteres que aparece en tu terminal.",
  deviceThatCodeDidnTWorkItMay: "Ese código no funcionó. Puede estar mal escrito o tener más de 10 minutos. Vuelve a iniciar sesión desde la terminal.",

  // pollPage
  pollPagePollNotFound: "Encuesta no encontrada",
  pollPageThisPollIsnTHere: "Esta encuesta no está aquí",
  pollPageItMayHaveBeenDeletedOrIt: "Puede que se haya eliminado o que haya caducado 30 días después de su creación.",
  pollPageYourPolls: "Tus encuestas",

  // preview
  previewPreviewQuestion: "Vista previa: {question}",

  // consent
  consentAnalyticsCookies: "Cookies analíticas",

  // ctaBand
  ctaBandMakeYourOwnPoll: "Crea tu propia encuesta",
  ctaBandFreeUpload2To16ImagesOr: "Gratis. Sube de 2 a 16 imágenes o videos y comparte un enlace. No hace falta registrarse para votar.",
  ctaBandCreateAPoll: "Crear encuesta",

  // demoHero
  demoHeroCreateAPoll: "Crear encuesta",
  demoHeroTryTheDemo: "Probar la demo",
  demoHeroVotersDonTSignUpFilesAre: "Se vota sin registro. Los archivos se eliminan a los 30 días.",

  // demoVideo
  // Screen reader label.
  demoVideoPlayWithSound: "Reproducir con sonido",

  // footer
  footerProduct: "Producto",
  footerCreateAPoll: "Crear encuesta",
  footerUses: "Usos",
  footerAlternatives: "Alternativas",
  footerGuides: "Guías",
  footerForAgents: "Para agentes",
  footerDocs: "Documentación",
  footerAgentsOverview: "Guía para agentes",
  footerAbout: "Acerca de",
  footerFeedback: "Comentarios",
  footerTerms: "Términos",
  footerPrivacy: "Privacidad",
  footerCookieSettings: "Ajustes de cookies",

  // header
  headerYourPolls: "Tus encuestas",
  headerSignIn: "Iniciar sesión",
  headerUses: "Usos",
  headerGuides: "Guías",
  headerDocs: "Documentación",
  // Screen reader label.
  headerMain: "Principal",
  headerCreateAPoll: "Crear encuesta",
  // Screen reader label.
  headerMenu: "Menú",

  // logo
  // Screen reader label.
  logoPairpollHome: "Página de inicio de Pairpoll",

  // themeToggle
  // Theme choice.
  themeToggleLight: "Claro",
  // Theme choice.
  themeToggleDark: "Oscuro",
  // Theme choice following the device setting.
  themeToggleSystem: "Sistema",
  // Screen reader label.
  themeToggleTheme: "Tema",

  // editor
  editorYourPolls: "Tus encuestas",
  editorEditDraft: "Editar borrador",
  editorNewPoll: "Nueva encuesta",
  // Status badge on the draft editor.
  editorDraft: "Borrador",
  // Autosave status.
  editorSaved: "Guardado",
  editorNotSavedYet: "Aún sin guardar",
  editorQuestion: "Pregunta",
  editorVotersSeeItAboveEveryPair: "Los votantes la ven encima de cada par.",
  // Input placeholder.
  editorWhichThumbnailWouldYouClick: "¿En qué miniatura harías clic?",
  editorPeopleCompare: "Qué se compara",
  editorImages: "Imágenes",
  editorVideos: "Videos",
  editorSetWhenTheDraftWasCreatedFor: "Se define al crear el borrador. Para el otro tipo, crea una encuesta nueva.",
  editorDropImagesHere: "Arrastra imágenes aquí",
  editorChooseFiles: "Elegir archivos",
  // Screen reader label.
  editorSettings: "Ajustes",
  editorTopListSize: "Tamaño del top",
  editorEachVoterEndsWithThisManyPlaces: "Número de puestos que define cada votante.",
  editorEachVideoPlaysOnce: "Cada video se reproduce una vez",
  editorNoPausingSkippingOrReplaysVotingUnlocks: "Sin pausar, adelantar ni repetir. Se puede votar cuando se han reproducido los dos videos del par.",
  editorMaximumVoters: "Máximo de votantes",
  editor1To200EveryoneWhoStartsCounts: "De 1 a 200. Para el límite cuenta cada persona que empieza.",
  editorOpenPoll: "Iniciar encuesta",
  editorPreviewAsAVoter: "Ver como votante",
  editorDeleteDraft: "Eliminar borrador",
  // Fallback display when an uploaded item has no file name.
  editorUntitled: "Sin nombre",
  // Autosave status.
  editorSaving: "Guardando…",
  editorNotSavedError: "No se guardó. {error}",
  editorEnterAQuestionVotersSeeItAbove: "Escribe una pregunta. Los votantes la ven encima de cada par.",
  editorEnterAWholeNumberFrom1To: "Escribe un número entero de 1 a 200.",
  editorEditDraftPairpoll: "Editar borrador | Pairpoll",
  editorThisFileIsEmpty: "Este archivo está vacío.",
  editorNameUploaded: "Archivo subido: {name}.",
  editorNameFailedToUpload: "No se pudo subir {name}.",
  editorUploadingPercent: "Subiendo: {percent}\u00a0%",
  editorNameRemoved: "Archivo quitado: {name}.",
  editorNameMovedToPositionPosition: "{name} ahora está en la posición {position}.",
  editorRemoving: "Quitando…",
  editorWaitingToUpload: "En espera",
  editorTheUploadFailed: "No se pudo subir.",
  editorMoveUp: "Subir un puesto",
  editorMoveDown: "Bajar un puesto",
  // Retry-upload button.
  editorRetry: "Reintentar",
  // Remove-item button.
  editorRemove: "Quitar",
  editorCancelUpload: "Cancelar subida",
  editorEnterTheQuestionFirst: "Escribe primero la pregunta",
  editorCountOfLimit: "{count} de {limit}",
  editorWaitForTheUploadsToFinish: "Espera a que terminen de subir los archivos.",
  editorOpenThisPoll: "¿Iniciar esta encuesta?",
  editorPeopleCanVoteAsSoonAsYou: "Una vez iniciada, ya no podrás cambiar las opciones ni los ajustes. Se podrá votar en cuanto compartas el enlace.",
  editorOpening: "Iniciando…",
  editorDeleteThisDraft: "¿Eliminar este borrador?",
  editorTheDraftAndItsFilesWillBe: "Se eliminarán el borrador y sus archivos.",
  editorShare: "Compartir…",
  editorYourPollIsOpen: "Tu encuesta está abierta",
  editorSendThisLinkToThePeopleYou: "Envía este enlace a las personas a las que quieres preguntar. No necesitan una cuenta.",
  editorVotingLink: "Enlace de votación",
  editorSeeResults: "Ver resultados",
  editorPollOpenPairpoll: "Encuesta abierta | Pairpoll",

  // pollStatus
  // Status badge on the polls list.
  pollStatusDraft: "Borrador",
  // Status badge on the polls list (voter cap reached).
  pollStatusFull: "Cupo lleno",
  // Status badge on the polls list.
  pollStatusOpen: "Abierta",
  // Status badge on the polls list.
  pollStatusClosed: "Cerrada",

  // results
  resultsYourPolls: "Tus encuestas",
  resultsOverallRanking: "Ranking general",
  resultsVoters: "Votantes",
  // Screen reader label.
  resultsSharingAndActions: "Compartir y acciones",
  resultsExport: "Exportar",
  resultsEveryVoterWithTheirTopListAnd: "El top de cada votante y el ranking general.",
  resultsClosePoll: "Cerrar encuesta",
  resultsDeletePoll: "Eliminar encuesta",
  resultsItemNumber: "Opción {number}",
  // Poll status badge.
  resultsClosed: "Cerrada",
  // Poll status badge (voter cap reached).
  resultsFull: "Cupo lleno",
  // Poll status badge.
  resultsOpen: "Abierta",
  resultsCountOfLimitVoters: "Votantes: {count} de {limit}",
  resultsCountFinished: "Votos completos: {count}",
  resultsNoOneHasFinishedYetTheRanking: "Nadie ha terminado todavía. El ranking aparecerá aquí en cuanto alguien termine.",
  resultsStartedStartedFinishedFinished: "Votos iniciados: {started}; completos: {finished}",
  resultsNoOneHasStartedYetSendThe: "Nadie ha empezado todavía. Envía el enlace de votación para recibir votos.",
  resultsNoOneVoted: "No votó nadie.",
  // Individual voter status badge.
  resultsFinished: "Listo",
  resultsPickNumberOfTotal: "Elección {number} de {total}",
  resultsStartedTime: "Inicio: {time}",
  // Screen reader label for a voter’s ranking.
  resultsNameSTopList: "Top de {name}",
  // Screen reader label for the Remove voter button.
  resultsRemoveName: "Quitar a {name}",
  // Remove-voter button.
  resultsRemove: "Quitar",
  resultsVotingLink: "Enlace de votación",
  resultsVotingIsClosedPeopleWhoOpenThe: "La votación está cerrada. Quien abra el enlace verá que la encuesta está cerrada.",
  resultsResultsPage: "Página de resultados",
  resultsAReadOnlyPageWithTheOverall: "Una página de solo lectura con el ranking general, que puede ver cualquiera que tenga el enlace.",
  resultsResultsPageLink: "Enlace a la página de resultados",
  resultsShowVoterNames: "Mostrar nombres de votantes",
  resultsAddsEachFinishedVoterSNameAnd: "Añade el nombre y el top de cada votante que terminó.",
  resultsDownloadCSV: "Descargar CSV",
  resultsDownloadJSON: "Descargar JSON",
  // Confirmation dialog title when removing a voter.
  resultsRemoveName2: "¿Quitar a {name}?",
  resultsTheirTopListIsRemovedFromThe: "Su top se quitará de los resultados. Su cupo seguirá contando para el límite de votantes, que es {limit}.",
  resultsRemoveVoter: "Quitar votante",
  resultsNameRemoved: "Se quitó a {name}.",
  resultsResultsPageIsOn: "Página de resultados activada.",
  resultsResultsPageIsOff: "Página de resultados desactivada.",
  resultsCloseThisPoll: "¿Cerrar esta encuesta?",
  resultsNoOneCanStartOrContinueVoting: "Nadie podrá empezar a votar ni continuar. Los resultados seguirán aquí hasta que se elimine la encuesta. El cierre no se puede deshacer.",
  resultsThePollIsClosed: "La encuesta está cerrada.",
  resultsDeleteThisPoll: "¿Eliminar esta encuesta?",
  resultsThePollItsFilesAndAllVotes: "Se eliminarán la encuesta, sus archivos y todos los votos. El enlace de votación deja de funcionar de inmediato.",

  // client
  clientPairpollCouldNotBeReachedCheckYour: "No se pudo conectar con Pairpoll. Revisa tu conexión e inténtalo de nuevo.",
  clientSomethingWentWrongTryAgain: "Algo salió mal. Inténtalo de nuevo.",
  clientTheUploadWasStopped: "Se detuvo la subida.",
  clientJustNow: "ahora mismo",
  clientCopy: "Copiar",
  clientCopied: "Copiado",
  clientCopiedToTheClipboard: "Copiado al portapapeles.",
  clientSelectAndCopy: "Selecciona y copia",
  clientCopyLink: "Copiar enlace",
  // Confirmation dialog label; word is the exact text the user must type.
  clientTypeWordToConfirm: "Escribe {word} para confirmar",
  clientCancel: "Cancelar",

  // turnstile
  turnstileTheSecurityCheckDidNotLoadReload: "No se cargó la verificación de seguridad. Recarga la página e inténtalo de nuevo.",
  turnstileTheSecurityCheckFailedTryAgain: "Falló la verificación de seguridad. Inténtalo de nuevo.",

  // alternativePicture
  alternativePicturePaidPanel: "Panel de pago",
  alternativePictureYourAudience: "Tu público",
  alternativePictureUpTo6Designs: "Hasta 6 diseños",
  alternativePicture216ImagesOrVideos: "De 2 a 16 imágenes o videos",
  alternativePictureWinRate0100: "Porcentaje de victorias, de 0 a 100",
  alternativePictureTopListsAddUp: "Los tops se suman",
  alternativePictureRandomPairs: "Pares al azar",
  alternativePictureELORating: "Puntuación ELO",
  alternativePictureOneKnockoutPerVoter: "Una eliminatoria por votante",
  alternativePictureTop13Or5: "Top 1, 3 o 5",
  alternativePictureMultipleChoice: "Opción múltiple",
  alternativePictureTwoAtATime: "De dos en dos",
  alternativePictureUXtweakFree: "UXtweak gratis",
  alternativePicture2Images: "2 imágenes",
  alternativePicture3ResponsesPerStudy: "3 respuestas por estudio",
  alternativePictureUpTo16ImagesOrVideos: "Hasta 16 imágenes o videos",
  alternativePictureUpTo200Voters: "Hasta 200 votantes",

  // guidePicture
  guidePictureTooCloseToCall: "Sin ganador claro",
  guidePictureStrongHint: "Buen indicio",
  guidePicturePreTest: "Pretest",
  guidePictureLiveTest: "Prueba real",
  guidePictureViewerPoll: "Encuesta a espectadores",
  guidePictureYouTubeTest: "Prueba de YouTube",
  guidePicturePreferenceTest: "Test de preferencia",
  guidePictureWhatPeopleSay: "Lo que la gente dice",
  guidePictureABTest: "Test A/B",
  guidePictureWhatPeopleDo: "Lo que la gente hace",
  // Label in the A/B test illustration.
  guidePictureClick: "Clic",
  // Label in the A/B test illustration.
  guidePictureSignUp: "Registro",
  // Label in the A/B test illustration.
  guidePictureSale: "Venta",
  guidePicture10Pairs: "10 pares",
  guidePictureRanking: "Ranking",
  guidePictureMaxDiff: "MaxDiff",
  // Label in the MaxDiff illustration.
  guidePictureBest: "Mejor",
  // Label in the MaxDiff illustration.
  guidePictureWorst: "Peor",
  guidePicturePairwise: "Por pares",

  // usePicture
  usePictureAssistant: "Asistente",
  usePictureUploadLink: "Enlace para subir",
  // Rank label in the agent illustration.
  usePictureFirst: "Primero",
  // Rank label in the agent illustration.
  usePictureSecond: "Segundo",
  // Rank label in the agent illustration.
  usePictureThird: "Tercero",
  usePictureKnockout: "Eliminatoria",
  usePicture16Items: "16 opciones",
  usePicture15PicksForTop1: "15 elecciones para un top 1",
  usePictureEveryPair: "Todos los pares",
  usePicture120Picks: "120 elecciones",

  // pairDemo
  // Screen reader label for a sample image pick.
  pairDemoPickName: "Elegir: {name}",
  // Text between the two sample options.
  pairDemoOr: "o",
  pairDemoYourTop3: "Tu top 3",
  pairDemoCreateYourOwnPoll: "Crear mi encuesta",
  pairDemoStartOver: "Empezar de nuevo",
  pairDemoSamplePicturesNothingYouPickIsSaved: "Imágenes de ejemplo. No se guarda nada de lo que eliges.",
  // Demo progress indicator after the final pick.
  pairDemoDone: "Listo",

  // voterApp
  voterAppPreviewVotesHereAreNotSaved: "Vista previa. Los votos no se guardan.",
  voterAppBackToTheDraft: "Volver al borrador",
  voterAppVotingNeedsJavaScriptTurnItOnAnd: "Para votar hace falta JavaScript. Actívalo y recarga la página.",

  // voter
  voterThisPollIsnTOpenYet: "Esta encuesta aún no está abierta",
  voterThePersonWhoMadeItHasnT: "Quien la creó todavía no ha iniciado la votación. Vuelve a abrir este enlace más tarde.",
  voterThisPollIsClosed: "Esta encuesta está cerrada",
  voterVotingHasEndedSoNoMorePicks: "La votación terminó y ya no se puede elegir.",
  voterThisPollIsFull: "Esta encuesta tiene el cupo lleno",
  voterItHasReachedItsLimitOfVoters: "Se alcanzó el límite de votantes, así que nadie más puede empezar.",
  voterThisPollHasEnded: "Esta encuesta terminó",
  voterPollsAndTheirFilesAreDeleted30: "Las encuestas y sus archivos se eliminan 30 días después de crearse.",
  voterYourVoteWasRemoved: "Se quitó tu voto",
  voterThePersonWhoMadeThisPollRemoved: "Quien creó esta encuesta quitó tu voto. No puedes volver a votar en este navegador.",
  voterThisPollIsnTAvailable: "Esta encuesta no está disponible",
  voterItMayHaveBeenDeletedAskThe: "Puede que se haya eliminado. Pregunta a quien te envió el enlace.",
  voterTapEachVideoToPlayItIt: "Toca cada video para reproducirlo. Se reproduce una vez, con sonido, y no se puede pausar ni repetir.",
  voterWhenBothHavePlayedPickTheOne: "Cuando terminen los dos, elige el que más te guste.",
  voterWatchBothAsMuchAsYouLike: "Mira los dos todo lo que quieras y elige el que más te guste.",
  voterTapTheOneYouLikeMoreTo: "Toca la imagen que más te guste. Si quieres verla mejor, amplíala antes.",
  voterAtTheEndYouLlSeeYour: "Al final verás tu elección.",
  voterAtTheEndYouLlSeeYour2: "Al final verás tu top {places}.",
  voterAllClearStart: "Entendido, empezar",
  voterYourName: "Tu nombre",
  voterInThePreviewAnyNameWorks: "En la vista previa sirve cualquier nombre.",
  voterThePersonWhoMadeThisPollSees: "Quien creó esta encuesta ve tu nombre y puede mostrarlo a otras personas con los resultados.",
  voterEnterYourNameToStart: "Escribe tu nombre para empezar.",
  voterStarting: "Empezando…",
  voterPairNumberOfTotal: "Par {number} de {total}",
  // Text between the two voting options.
  voterOr: "o",
  // Screen reader prefix before a status message.
  voterPairNumberOfTotal2: "Par {number} de {total}. ",
  voterPicked: "Elección hecha.",
  voterErrorYourPickWasnTSavedPick: "{error} Tu elección no se guardó. Elige de nuevo.",
  voterViewLarger: "Ampliar",
  voterVideoNumber: "Video {number}",
  voterPickVideoNumber: "Elegir video {number}",
  voterPlayVideoNumber: "Reproducir video {number}",
  // Badge on a video that has finished playing.
  voterPlayed: "Visto",
  voterPlayingVideoNumber: "Reproduciendo el video {number}.",
  voterTapVideoNumberToPlayIt: "Toca el video {number} para reproducirlo.",
  voterLoading: "Cargando…",
  voterKeepWatching: "Seguir viendo",
  voterThisVideoDidnTLoad: "Este video no cargó.",
  voterTryAgain: "Reintentar",
  voterVideoNumberDidnTLoadTryAgain: "El video {number} no cargó. Inténtalo de nuevo.",
  voterBothPlayedPickTheOneYouLike: "Ya terminaron los dos videos. Elige el que más te guste.",
  voterNowPlayVideoNumber: "Ahora reproduce el video {number}.",
  voterTapAVideoToPlayItEach: "Toca un video para reproducirlo. Cada uno se reproduce una vez.",
  voterWatchBothThenPickTheOneYou: "Mira los dos y elige el que más te guste.",
  voterTapTheOneYouLikeMore: "Toca la imagen que más te guste.",
  // Screen reader announcement of a new pair.
  voterPairNumberOfTotal3: "Par {number} de {total}.",
  voterPickThisOne: "Elegir esta",
  voterClose: "Cerrar",
  voterYourPick: "Tu elección",
  voterYourTopCount: "Tu top {count}",
  voterThisWasAPreviewNothingWasSaved: "Era una vista previa. No se guardó nada.",
  voterYouAlreadyVotedInThisPollThis: "Ya votaste en esta encuesta. Este es tu top.",
  voterYourPicksAreSavedYouCanClose: "Tus elecciones se guardaron. Puedes cerrar esta página.",
  voterMakeYourOwnPoll: "Crea tu propia encuesta gratis",
  voterStartAgain: "Empezar de nuevo",
  voterBackToTheDraft: "Volver al borrador",
  voterSendReport: "Enviar denuncia",
  voterReportThisPoll: "Denunciar esta encuesta",
  voterTellUsWhatSWrongForExample: "Cuéntanos cuál es el problema, por ejemplo spam, abuso o una obra ajena. Quien creó la encuesta no ve las denuncias.",
  voterWhatSWrong: "¿Cuál es el problema?",
  voterCancel: "Cancelar",
  voterSayBrieflyWhatSWrong: "Explica brevemente el problema.",
  voterThanksForReporting: "Gracias por avisar",
  voterWeLlReviewThisPoll: "Revisaremos esta encuesta.",
  // Page meta description.
  voterPickTheBetterOfTwoUntilYour: "Elige la mejor opción de cada par hasta definir tu top.",

  // app
  appPolls: "Encuestas",
  appAPIKeys: "Claves de API",
  appAccount: "Cuenta",
  // Screen reader label.
  appApp: "Aplicación",
  appDocs: "Docs",

  // base
  baseAFreePollForImagesAndVideos: "Una encuesta gratis para comparar imágenes o videos cara a cara.",
  baseThePairpollLogoTwoCardsTheFront: "El logo de Pairpoll y el texto en inglés “Images and videos, ranked head to head” junto a dos imágenes: una ciudad de noche y un cohete, elegido con una marca de verificación amarilla.",
  baseSkipToContent: "Ir al contenido",
  aboutOrigin: "Es un proyecto personal de Vladimir Terekhov, creado en {company}. Nació de una pequeña herramienta que hizo para que unas cuantas personas eligieran el mejor de nueve anuncios en video.",
  aboutFreeAndPrivacy: "Usar Pairpoll es gratis y su {github}. Las encuestas, los archivos y los votos se eliminan 30 días después de crear la encuesta. Consulta qué datos se guardan en el {privacy}.",
  aboutGithubLink: "código está en GitHub",
  aboutPrivacyLink: "aviso de privacidad",
  aboutOtherProjectDescriptions: "Vladimir también crea {kira} (entrevistas de voz con IA para contratar a gran escala), {viralix} (un marketplace de anuncios en video hechos con IA) y {milltrue} (software que va del pedido a la producción, para fabricantes que trabajan por encargo).",
  aboutContactDetails: "Si tienes preguntas o ves una encuesta que incumple las normas, escribe a {email}. Cada encuesta tiene además un enlace “Denunciar esta encuesta”.",
  feedbackEmailInstructions: "Escribe a {email}. Si es un problema, cuenta qué hiciste y qué pasó, y añade el enlace de la encuesta si lo hay.",
  feedbackGithubInstructions: "{issue}. Necesitas una cuenta de GitHub. Lo que publiques ahí es público, así que no incluyas enlaces privados de encuestas.",
  feedbackGithubLink: "Haz una pregunta o informa de un problema en GitHub",
  // Subject of the email opened from Feedback.
  feedbackEmailSubject: "Comentarios sobre Pairpoll",
  homeMcpInstructions: "Añade {endpoint} a Claude o ChatGPT como conector personalizado e inicia sesión. Claude Code, Codex y Cursor se conectan con una clave de API. Tu asistente te envía un enlace a una página donde subes los archivos.",
  homeCliInstructions: "El comando {command} crea una encuesta a partir de una carpeta de archivos en un solo paso.",
  homeApiInstructions: "Endpoints REST en {endpoint}, con una clave de API que creas en tu cuenta.",
  homeFreeAndAbout: "Usar Pairpoll es gratis y su {github}. Las encuestas, los archivos y los votos se eliminan 30 días después de crear la encuesta. {about}",
  homeGithubLink: "código está en GitHub",
  // Confirmation screen; email is the email address, filled by the browser.
  signinSentEmail: "Enviamos un enlace de acceso a {email}. Funciona una sola vez y caduca en 15 minutos.",
  deviceApproveExplanation: "Comprueba que este código coincida con el de tu terminal. Si autorizas la CLI, podrá actuar como {email}: crear, iniciar, cerrar y eliminar encuestas, leer resultados y quitar votantes.",
  deviceRevokeExplanation: "La CLI recibió su propia clave, que aparece como “Pairpoll CLI” en {keys}. Puedes revocarla ahí cuando quieras.",
  deviceKeysLink: "Claves de API",
  keysIntro: "Una clave permite que un script, la {cli} o un {agent} cree encuestas y lea resultados por ti. Cualquiera que tenga la clave puede hacerlo, así que no la compartas.",
  keysAgentLink: "agente de IA",
  consentExplanation: "Pairpoll usa cookies de Google Analytics para ver qué páginas se visitan, solo si aceptas. Los detalles están en la {privacy}.",
  consentPrivacyLink: "página de privacidad",
  consentReject: "Rechazar",
  consentAccept: "Aceptar",
  footerTagline: "Una encuesta gratis para comparar imágenes o videos cara a cara. {github}.",
  footerGithubLink: "Código abierto",
  footerAttribution: "Hecho por Vladimir Terekhov en {company}.",
  // Footer attribution; brand is the Pairpoll logo.
  voterMadeWith: "Hecho con {brand}",
  guideUpdatedDate: "Actualizado el {date}",
  alternativeComparisonTitle: "{tool} y Pairpoll, lado a lado",
  alternativeFactsChecked: "Datos sobre {tool} comprobados el {date} en las páginas de {tool}. Los planes cambian, así que consulta la fuente antes de decidir.",
  pairDemoPickNumberOfTotal: "Elección {number} de {total}",
  // Link to a factual source in a comparison table.
  alternativeSource: "Fuente",
  // Screen reader suffix to the Source link.
  alternativeSourceDetail: ": {tool}, {topic}",

  // REST errors shown in the browser. APIs still return their original English text.
  apiErrorAccountNotFound: "No se encontró esta cuenta.",
  apiErrorAuthenticationRequired: "Inicia sesión o usa una clave de API.",
  apiErrorDeviceLimit: "Inténtalo de nuevo más tarde.",
  apiErrorEmptyUpload: "Envía un archivo en el cuerpo de la solicitud.",
  apiErrorInternalError: "Algo salió mal. Inténtalo de nuevo.",
  apiErrorInvalidDeviceCode: "Este código no es válido, caducó o ya se usó.",
  apiErrorInvalidEvent: "Envía un evento de reproducción o de voto para el par actual.",
  apiErrorInvalidFormat: "Elige json o csv.",
  apiErrorInvalidItemOrder: "Envía cada opción una sola vez en el nuevo orden.",
  apiErrorInvalidJson: "Envía un objeto JSON.",
  apiErrorInvalidKind1: "Elige imágenes o videos.",
  apiErrorInvalidKind2: "El tipo de opciones se define al crear la encuesta.",
  apiErrorInvalidLink: "Este enlace de acceso no es válido o caducó.",
  apiErrorInvalidOffset: "Escribe un desplazamiento que no sea negativo.",
  apiErrorInvalidOrigin: "Envía esta solicitud desde el mismo origen.",
  apiErrorInvalidPlaysOnce: "La reproducción única solo está disponible para videos.",
  apiErrorInvalidSettings: "Envía los ajustes de la encuesta.",
  apiErrorInvalidSharing: "Elige si quieres compartir los resultados y los nombres de los votantes.",
  apiErrorInvalidText1: "Escribe una pregunta.",
  apiErrorInvalidText2: "Escribe una pregunta de 1 a 200 caracteres.",
  apiErrorInvalidText3: "Escribe tu nombre.",
  apiErrorInvalidText4: "Escribe un nombre de 1 a 60 caracteres.",
  apiErrorInvalidText5: "Escribe el motivo de la denuncia.",
  apiErrorInvalidText6: "Escribe un motivo de 1 a 500 caracteres.",
  apiErrorInvalidTopSize: "Elige un top de 1, 3 o 5.",
  apiErrorInvalidVoterCap: "Elige un límite de 1 a 200 votantes.",
  apiErrorItemLimit: "Una encuesta admite hasta 16 opciones.",
  apiErrorItemNotFound: "No se encontró esta opción.",
  apiErrorItemsNotReady: "Añade al menos dos opciones y espera a que terminen de subir antes de iniciar la encuesta.",
  apiErrorJoinLimit: "Vuelve a intentar entrar más tarde.",
  apiErrorKeyNotFound: "No se encontró esta clave.",
  apiErrorLengthRequired: "Envía el archivo con la cabecera Content-Length.",
  apiErrorMediaCopyTimeout: "Los archivos tardaron demasiado en copiarse. Inténtalo de nuevo.",
  apiErrorMediaMissing: "No se pudo copiar un archivo de origen.",
  apiErrorMediaNotFound: "No se encontró este archivo.",
  apiErrorMediaSaveFailed: "No se pudo guardar el archivo. Vuelve a subirlo.",
  apiErrorMethodNotAllowed: "Usa {methods}.",
  apiErrorNotFound: "No se encontró este endpoint.",
  apiErrorOauthGrantNotFound: "No se encontró esta app conectada.",
  apiErrorOwnerRequired: "Hace falta acceso de administración.",
  apiErrorPollChanged1: "La encuesta cambió. Recárgala e inténtalo de nuevo.",
  apiErrorPollChanged2: "Las opciones cambiaron. Recarga la encuesta e inténtalo de nuevo.",
  apiErrorPollChanged3: "La encuesta cambió durante la subida.",
  apiErrorPollChanged4: "La encuesta original cambió. Recárgala e inténtalo de nuevo.",
  apiErrorPollClosed1: "Esta encuesta está cerrada.",
  apiErrorPollClosed2: "Una encuesta cerrada no se puede volver a abrir.",
  apiErrorPollExpired: "Esta encuesta caducó.",
  apiErrorPollFrozen: "Las opciones y los ajustes quedan bloqueados cuando empieza la votación.",
  apiErrorPollFull: "Esta encuesta alcanzó su límite de votantes.",
  apiErrorPollLimit: "Alcanzaste tu límite de encuestas.",
  apiErrorPollNotFound: "No se encontró esta encuesta.",
  apiErrorPollNotOpen1: "Esta encuesta aún no está abierta.",
  apiErrorPollNotOpen2: "Inicia la encuesta antes de cerrarla.",
  apiErrorPollNotOpen3: "Inicia la encuesta antes de compartir los resultados.",
  apiErrorPosterExists1: "Esta opción ya tiene una imagen de portada.",
  apiErrorPosterExists2: "Ya se está subiendo una imagen de portada para esta opción.",
  apiErrorPosterNotAllowed: "Solo los videos pueden tener una imagen de portada.",
  apiErrorRequestTooLarge: "Envía un cuerpo JSON de 64\u00a0KB como máximo.",
  apiErrorRunDeleted: "Quien creó la encuesta quitó este voto.",
  apiErrorRunNotFound1: "No se inició ningún voto en este navegador.",
  apiErrorRunNotFound2: "No se encontró este votante.",
  apiErrorSessionRequired: "Inicia sesión en tu navegador.",
  apiErrorStorageFull: "El almacenamiento de Pairpoll está lleno en este momento. Inténtalo de nuevo en uno o dos días.",
  apiErrorTooManyReports: "Vuelve a enviar la denuncia más tarde.",
  apiErrorTurnstileFailed: "Falló la verificación. Inténtalo de nuevo.",
  apiErrorUnsupportedMedia1: "Sube una imagen JPEG, PNG, WebP o GIF.",
  apiErrorUnsupportedMedia2: "Sube un video MP4 o WebM.",
  apiErrorUploadLimit: "Alcanzaste el límite de subidas de hoy.",
  apiErrorUploadSizeMismatch: "El tamaño del archivo no coincide con Content-Length.",
  apiErrorUploadTooLarge1: "Los archivos de este tipo pueden ocupar hasta 10\u00a0MB.",
  apiErrorUploadTooLarge2: "Los archivos de este tipo pueden ocupar hasta 30\u00a0MB.",
  apiErrorVoterCookieRequired: "Abre el enlace de votación en este navegador para empezar.",
  apiErrorVoterStateConflict1: "El par actual cambió.",
  apiErrorVoterStateConflict2: "Elige un video del par actual.",
  apiErrorVoterStateConflict3: "Elige una opción del par actual.",
  apiErrorVoterStateConflict4: "Mira los dos videos hasta el final antes de votar.",

  // Counted labels. Use each language’s grammatical forms.
  countImages: {"one": "{count} imagen", "few": "{count} imágenes", "many": "{count} imágenes", "other": "{count} imágenes"},
  countVideos: {"one": "{count} video", "few": "{count} videos", "many": "{count} videos", "other": "{count} videos"},
  // Time until this poll is automatically deleted.
  countDeletedInDays: {"one": "Se eliminará en {count} día", "few": "Se eliminará en {count} días", "many": "Se eliminará en {count} días", "other": "Se eliminará en {count} días"},
  countPoints: {"one": "{count} punto", "few": "{count} puntos", "many": "{count} puntos", "other": "{count} puntos"},
  countFirstPlaces: {"one": "{count} primer puesto", "few": "{count} primeros puestos", "many": "{count} primeros puestos", "other": "{count} primeros puestos"},
  countFinishedVoters: {"one": "Con {count} voto completo", "few": "Con {count} votos completos", "many": "Con {count} votos completos", "other": "Con {count} votos completos"},
  countVotersFinished: {"one": "{count} voto completo", "few": "{count} votos completos", "many": "{count} votos completos", "other": "{count} votos completos"},
  // Screen reader announcement on a live results update.
  countMoreVotersFinished: {"one": "{count} voto completo más.", "few": "{count} votos completos más.", "many": "{count} votos completos más.", "other": "{count} votos completos más."},
  // Screen reader announcement when files are added.
  countFilesAdded: {"one": "{count} archivo añadido.", "few": "{count} archivos añadidos.", "many": "{count} archivos añadidos.", "other": "{count} archivos añadidos."},
  guidePictureWinsCount: {"one": "{count} victoria", "few": "{count} victorias", "many": "{count} victorias", "other": "{count} victorias"},
  voterImagePairs: {"one": "Verás {count} par de imágenes.", "few": "Verás {count} pares de imágenes, uno tras otro.", "many": "Verás {count} pares de imágenes, uno tras otro.", "other": "Verás {count} pares de imágenes, uno tras otro."},
  voterVideoPairs: {"one": "Verás {count} par de videos.", "few": "Verás {count} pares de videos, uno tras otro.", "many": "Verás {count} pares de videos, uno tras otro.", "other": "Verás {count} pares de videos, uno tras otro."},
  editorAddImages: {"one": "Añade al menos {count} imagen más para iniciar la encuesta.", "few": "Añade al menos {count} imágenes más para iniciar la encuesta.", "many": "Añade al menos {count} imágenes más para iniciar la encuesta.", "other": "Añade al menos {count} imágenes más para iniciar la encuesta."},
  editorAddVideos: {"one": "Añade al menos {count} video más para iniciar la encuesta.", "few": "Añade al menos {count} videos más para iniciar la encuesta.", "many": "Añade al menos {count} videos más para iniciar la encuesta.", "other": "Añade al menos {count} videos más para iniciar la encuesta."},
  sharedResultsSinglePoint: "La opción que cada votante deja en primer lugar suma 1 punto.",
  sharedResultsTopPoints: "El top {count} de cada votante da puntos: {count} para el primer puesto y uno menos por cada puesto siguiente.",
  guidePictureOptionLetter: "Opción {letter}",
  editorWrongImage: "Esto es una imagen. Esta encuesta compara videos.",
  editorWrongVideo: "Esto es un video. Esta encuesta compara imágenes.",
  editorImageType: "Este tipo de archivo no es compatible. Usa JPEG, PNG, WebP o GIF.",
  editorVideoType: "Este tipo de archivo no es compatible. Usa MP4 o WebM.",
  editorImageSize: "Este archivo ocupa {size}. Las imágenes pueden ocupar hasta {limit}\u00a0MB.",
  editorVideoSize: "Este archivo ocupa {size}. Los videos pueden ocupar hasta {limit}\u00a0MB.",
  editorImageLimit: "Una encuesta admite hasta {limit} imágenes.",
  editorVideoLimit: "Una encuesta admite hasta {limit} videos.",
  editorMaximumImages: "Esta encuesta ya tiene el máximo de {limit} imágenes",
  editorMaximumVideos: "Esta encuesta ya tiene el máximo de {limit} videos",
  editorDropVideosHere: "Arrastra videos aquí",
  editorImageHint: "JPEG, PNG, WebP o GIF, de hasta {size}\u00a0MB cada una. De 2 a {limit} imágenes.",
  editorVideoHint: "MP4 o WebM, de hasta {size}\u00a0MB cada uno. De 2 a {limit} videos.",
  // Screen reader label for the left image pick button.
  voterPickFirstImage: "Elegir la primera imagen",
  // Screen reader label for the right image pick button.
  voterPickSecondImage: "Elegir la segunda imagen",
  // Screen reader label for enlarging the left image.
  voterZoomFirstImage: "Ampliar la primera imagen",
  // Screen reader label for enlarging the right image.
  voterZoomSecondImage: "Ampliar la segunda imagen",
  // Accessible name of the enlarged first image dialog.
  voterFirstImage: "La primera imagen",
  // Accessible name of the enlarged second image dialog.
  voterSecondImage: "La segunda imagen",
  voterTopListTitle: "Tu top | Pairpoll",
  // Screen reader suffix to the ranking position.
  voterVideoPlace: ": video {number} de tu top",
  // Screen reader suffix to the ranking position.
  voterImagePlace: ": imagen {number} de tu top",
  // Keyboard help below an image pair; left and right are rendered as keycaps.
  voterKeyboardInstructions: "Haz clic en la imagen que más te guste o pulsa {left} {right}",
  demoItemSunriseHike: "Amanecer en la montaña",
  demoItemRamenAtHome: "Ramen en casa",
  demoItemRocketLaunch: "Lanzamiento de cohete",
  demoItemPlantCare: "Cuidado de plantas",
  demoItemBikeRepair: "Arreglar la bici",
  demoItemCityAtNight: "Ciudad de noche",
  demoItemAdCanCloseUp: "Primer plano de la lata",
  demoItemAdBoldHeadline: "Titular en grande",
  demoItemAdNewBadge: "Etiqueta “Nuevo”",
  demoItemAdOnTheBeach: "En la playa",
  demoItemLogoLeafMark: "Símbolo de hoja",
  demoItemLogoMonogram: "Monograma",
  demoItemLogoRoundBadge: "Insignia redonda",
  demoItemLogoWordmark: "Logo de texto",
  demoItemDesignSplitHero: "Cabecera dividida",
  demoItemDesignBigPhoto: "Foto grande",
  demoItemDesignCardGrid: "Tarjetas en cuadrícula",
  demoItemDesignCentered: "Diseño centrado",
  demoItemPhotoWideLake: "Panorámica del lago",
  demoItemPhotoBoatCloseUp: "Barca de cerca",
  demoItemPhotoGoldenHour: "Hora dorada",
  demoItemPhotoFromTheDock: "Desde el muelle",
  demoItemProductWhiteBackground: "Fondo blanco",
  demoItemProductOnADesk: "En un escritorio",
  demoItemProductWithCoffee: "Con café",
  demoItemProductFromAbove: "Desde arriba",
  demoItemCutProblemFirst: "Primero el problema",
  demoItemCutProductFirst: "Primero el producto",
  demoItemCutFaceFirst: "Primero una cara",
  demoItemCutResultFirst: "Primero el resultado",
  demoItemAppCaptionAbove: "Texto arriba",
  demoItemAppOneBigFeature: "Una función en grande",
  demoItemAppDarkVersion: "Versión oscura",
  demoItemAppPlainScreen: "Pantalla sin adornos",
  demoQuestionWhichThumbnailWouldYouClick: "¿En qué miniatura harías clic?",
  demoQuestionWhichAdWouldMakeYouStopScrolling: "¿Qué anuncio te haría parar el scroll?",
  demoQuestionWhichLogoSuitsAGardenShop: "¿Qué logo le va mejor a una tienda de jardinería?",
  demoQuestionWhichPageWouldYouKeepReading: "¿Qué página seguirías leyendo?",
  demoQuestionWhichPhotoShouldGoOnTheWall: "¿Qué foto debería ir en la pared?",
  demoQuestionWhichPhotoWouldMakeYouOpenTheListing: "¿Qué foto te haría abrir la ficha del producto?",
  demoQuestionWhichOpeningMakesYouWantToKeepWatching: "¿Qué comienzo te da ganas de seguir viendo?",
  demoQuestionWhichFirstScreenshotMakesYouWantTheApp: "¿Qué primera captura te da ganas de tener la app?",
  clientKilobytes: "{size}\u00a0KB",
  clientMegabytes: "{size}\u00a0MB",

  // Language choice. In each file these name that file's own language.
  languageSuggestion: "Pairpoll está disponible en español.",
  // Button.
  languageSuggestionAction: "Ver en español",
  // Screen reader label of the button that closes the suggestion.
  languageSuggestionDismiss: "Cerrar",
  // Screen reader label and small heading of the language menu.
  languageMenuLabel: "Idioma",
} satisfies Messages;

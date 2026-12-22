import type { Messages } from "./index";

export const uk = {
  // Sign-in email
  emailSubject: "Ваше посилання для входу в Pairpoll",
  emailBody: "Відкрийте це посилання, щоб увійти в Pairpoll:\n\n{link}\n\nВоно спрацює лише один раз і діє 15 хвилин. Якщо ви не просили надіслати його, просто не зважайте на цей лист.",

  // error404
  // Page title.
  error404PageNotFoundPairpoll: "Сторінку не знайдено | Pairpoll",
  // Page meta description.
  error404ThisPageDoesnTExist: "Такої сторінки немає.",
  error404ThisPageDoesnTExist2: "Такої сторінки немає",
  error404TheAddressMayBeMistypedOrThe: "Можливо, в адресі помилка або сторінку перенесли. Якщо посилання на опитування вам хтось надіслав, попросіть нове.",
  error404GoToTheHomePage: "На головну",
  error404CreateAPoll: "Створити опитування",

  // error500
  // Page title.
  error500SomethingWentWrongPairpoll: "Щось пішло не так | Pairpoll",
  // Page meta description.
  error500PairpollCouldnTFinishThisRequest: "Не вдалося виконати цей запит.",
  error500SomethingWentWrong: "Щось пішло не так",
  error500PairpollCouldnTFinishThisRequestIt: "Не вдалося виконати цей запит. Проблема на нашому боці. Трохи зачекайте й перезавантажте сторінку.",
  error500GoToTheHomePage: "На головну",

  // about
  aboutAboutPairpoll: "Про Pairpoll",
  // Page title.
  aboutAboutPairpoll2: "Про проєкт | Pairpoll",
  // Page meta description.
  aboutPairpollIsAFreeOpenSourcePoll: "Pairpoll — безкоштовне опитування з відкритим кодом, у якому зображення або відео порівнюють у парах. Особистий проєкт Vladimir Terekhov, створений в Attract Group.",
  aboutPairpollIsAFreeOpenSourcePoll2: "Pairpoll — безкоштовне опитування з відкритим кодом, у якому зображення або відео порівнюють у парах. Ви завантажуєте кілька варіантів і надсилаєте одне посилання, а кожен учасник вибирає краще з двох, доки не складеться його особистий топ.",
  aboutFreeAndOpenSource: "Безкоштовно й з відкритим кодом",
  aboutOtherProjects: "Інші проєкти",
  aboutContact: "Контакти",

  // feedback
  // Page title.
  feedbackFeedbackPairpoll: "Зворотний зв’язок | Pairpoll",
  // Page meta description.
  feedbackTellUsWhatWasUnclearWhatBroke: "Розкажіть, що було незрозуміло, що не спрацювало або чого вам бракує в Pairpoll. Напишіть листа, поставте запитання чи повідомте про проблему на GitHub.",
  feedbackFeedback: "Зворотний зв’язок",
  feedbackTellUsWhatWasUnclearWhatBroke2: "Розкажіть, що було незрозуміло, що не спрацювало або чого вам бракує в Pairpoll.",
  feedbackSendAnEmail: "Напишіть нам",
  feedbackAskAQuestionOrReportAnIssue: "Поставте запитання або повідомте про проблему на GitHub",

  // home
  homeAFreeImageAndVideoPollUpload: "Безкоштовне опитування з картинками чи відео. Завантажте від 2 до 16 файлів і надішліть посилання. Люди вибирають краще з двох. Ви бачите топ кожного й загальний рейтинг.",
  homeAFreePollForImagesAndVideos: "Безкоштовне опитування, у якому зображення або відео порівнюють у парах.",
  // Page title.
  homeFreeImageAndVideoPollRankedHead: "Безкоштовне опитування з картинками чи відео | Pairpoll",
  homeTooManyGoodOptions: "Забагато хороших варіантів?",
  homeLetPeoplePickTwoAtATime: "Нехай люди вибирають краще з двох.",
  homeAFreePollForImagesAndVideos2: "Безкоштовне опитування із зображеннями або відео. Завантажте від 2 до 16 варіантів, надішліть одне посилання, і люди порівнюватимуть їх пара за парою, доки не визначаться фаворити.",
  homeCreateAFreePoll: "Створити опитування",
  homeTryTheSamplePoll: "Спробувати приклад",
  homeFreeAndOpenSourceVotersDonT: "Безкоштовно й з відкритим кодом. Учасникам не треба реєструватися.",
  homeHowItWorks: "Як це працює",
  homeChoosingFromAFullGridIsHard: "Вибрати, коли перед очима всі варіанти, важко. Вибрати з двох легко, тому учасник завжди бачить лише два.",
  homePairpollProductDemoMakingAPollVoting: "Демо Pairpoll: створення опитування, голосування й перегляд рейтингу",
  homePutYourOptionsTogether: "Зберіть варіанти",
  homeAdd2To16ImagesOrVideos: "Додайте від 2 до 16 зображень або відео й запитання для учасників.",
  homeSendOneLink: "Надішліть одне посилання",
  homeShareItWithFriendsYourTeamOr: "Поділіться ним із друзями, командою чи своєю аудиторією. Кожен кілька разів вибере краще з двох.",
  homeSeeTheFavourites: "Визначте фаворитів",
  homeYouGetEachPersonSTopList: "Ви отримаєте особистий топ кожного учасника й загальний рейтинг.",
  homeWhatYouCanRank: "Що можна порівняти",
  homeAnythingPeopleCanJudgeByLookingImages: "Усе, що можна оцінити на вигляд. Зображення або відео, щось одне в кожному опитуванні.",
  homeGoodToKnow: "Варто знати",
  homeVotersDonTSignUp: "Учасникам не треба реєструватися",
  homeTheyOpenTheLinkTypeAName: "Вони відкривають посилання, вводять ім’я і починають вибирати.",
  homeTop13Or5: "Топ-1, топ-3 або топ-5",
  homeYouChooseHowLongEachVoterS: "Ви вирішуєте, скільки місць буде в топі кожного учасника.",
  homeVideosCanPlayOnce: "Одноразове відтворення відео",
  homeTurnThisOnAndEachVideoPlays: "Якщо ввімкнути це налаштування, вибрати можна буде лише після того, як обидва відео в парі відтворяться до кінця.",
  homeUpTo200Voters: "До 200 учасників",
  homeThatIsTheLimitForOnePoll: "Це межа для одного опитування. Стандартний ліміт — 50; збільште його до запуску опитування. З одного браузера можна проголосувати один раз.",
  homeYourAIAgentCanRunThePoll: "Опитування може провести ваш ШІ-агент",
  homeAskYourAssistantToSetUpA: "Попросіть ШІ-асистента створити опитування, надіслати вам посилання й прочитати результати.",
  // Screen reader label.
  homeWorksWith: "Працює з",
  homeReadTheAgentDocs: "Документація для агентів",
  homePairpollAgentDemoAnAIAgentCreates: "Демо Pairpoll з агентом: ШІ-агент створює опитування й читає результати",
  // Screen reader label.
  homeExampleCommand: "Приклад команди",
  homeMCPServer: "MCP-сервер",
  homeFreeAndOpenSource: "Безкоштовно й з відкритим кодом",
  homeAboutPairpoll: "Про Pairpoll",
  homeGotAFewOptionsFindTheFavourite: "Маєте кілька варіантів? Знайдіть фаворита.",
  homeItSFreeAndYourVotersDon: "Це безкоштовно, а учасникам не потрібен обліковий запис.",
  homeCreateAPoll: "Створити опитування",

  // signin
  signinYouReSignedOut: "Ви вийшли з облікового запису.",
  signinYouReSignedOutOnEveryDevice: "Ви вийшли на всіх пристроях.",
  signinYourAccountAndPollsAreDeleted: "Ваш обліковий запис і опитування видалено.",
  signinYourSessionEndedSignInAgainTo: "Сеанс завершився. Увійдіть знову, щоб продовжити.",
  // Page title.
  signinSignInPairpoll: "Вхід | Pairpoll",
  // Page meta description.
  signinSignInToPairpollWithALink: "Увійдіть у Pairpoll за посиланням, яке ми надішлемо на вашу пошту.",
  signinSignIn: "Вхід",
  signinWeLlEmailYouALinkNo: "Ми надішлемо вам посилання на пошту. Пароль не потрібен. Перше посилання також створить обліковий запис.",
  signinEmail: "Адреса пошти",
  signinEmailMeALink: "Отримати посилання",
  signinVotersNeverNeedAnAccountOnlyPeople: "Учасникам обліковий запис не потрібен. Входять лише ті, хто створює опитування.",
  signinCheckYourEmail: "Перевірте пошту",
  signinNoEmailAfterAFewMinutesIn: "Минуло кілька хвилин, а листа немає? У Gmail перевірте також «Оновлення» та «Спам» або спробуйте ще раз.",
  signinUseADifferentEmail: "Вказати іншу адресу",
  signinEnterAnEmailAddressLikeNameExample: "Введіть адресу пошти, наприклад name@example.com.",
  signinSending: "Надсилаємо…",
  signinLocalDevelopment: "Локальна розробка",
  // Development-only hint; local is a bold label.
  signinLocalHint: "{local}: листи не надсилаються.",
  signinOpenTheSignInLink: "Відкрити посилання для входу",
  signinNoLinkWasIssuedTheCheckOr: "Посилання не створено. Можливо, завадила перевірка або ліміт листів на одну адресу.",

  // alternative
  alternativeCreateAFreePoll: "Створити опитування",
  // Screen reader label for the comparison table’s first column.
  alternativeTopic: "Тема",

  // alternativesIndex
  // Page title.
  alternativesIndexFreeAlternativesToPollAndPreferenceTools: "Безкоштовні аналоги сервісів для опитувань і тестів | Pairpoll",
  // Page meta description.
  alternativesIndexHowPairpollComparesWithOtherToolsFor: "Порівняння Pairpoll з іншими сервісами для опитувань із картинками чи відео та тестів уподобань. На кожній сторінці є факти із сайту відповідного сервісу з посиланнями.",
  // Page title.
  alternativesIndexPairpollComparedWithOtherTools: "Порівняння Pairpoll з іншими сервісами",
  alternativesIndexEachPageComparesOneToolWithPairpoll: "Кожна сторінка порівнює з Pairpoll один сервіс за фактами з його власного сайту й пояснює, коли краще вибрати саме його.",
  alternativesIndexToolAlternative: "Аналог {tool}",

  // account
  accountAccount: "Обліковий запис",
  accountEmail: "Адреса пошти",
  accountSignOut: "Вийти",
  accountSignOutOfThisBrowser: "Вийти в цьому браузері.",
  accountSignOutEverywhere: "Вийти всюди",
  accountSignOutOfEveryBrowserIncludingThis: "Вийти в усіх браузерах, зокрема в цьому. Ваші API-ключі працюватимуть далі.",
  accountServiceOwner: "Власник сервісу",
  accountReportsTakeDownsAndBlockedAccounts: "Скарги, видалений вміст і заблоковані облікові записи.",
  accountOpenOwnerPage: "Відкрити сторінку власника",
  accountDeleteAccount: "Видалити обліковий запис",
  accountDeletesYourAccountEveryPollAllFiles: "Буде видалено ваш обліковий запис, усі опитування, файли й голоси. Посилання для голосування одразу перестануть працювати.",
  accountSignOutEverywhere2: "Вийти всюди?",
  accountEveryBrowserSignedInToThisAccount: "Ви вийдете з облікового запису в усіх браузерах, зокрема в цьому. API-ключі працюватимуть далі.",
  accountDeleteYourAccount: "Видалити обліковий запис?",
  accountYourAccountEveryPollAllFilesAnd: "Буде видалено ваш обліковий запис, усі опитування, файли й голоси. Посилання для голосування й API-ключі одразу перестануть працювати. Скасувати це не можна. Зареєструватися знову з цією адресою можна буде пізніше, зазвичай через день.",

  // polls
  pollsCountOfLimitVoters: "Учасники: {count} із {limit}",
  pollsYourPolls: "Ваші опитування",
  pollsCreateAPoll: "Створити опитування",
  pollsNoPollsYet: "Опитувань ще немає",
  pollsUpload2To16ImagesOrVideos: "Завантажте від 2 до 16 зображень або відео, поставте запитання й поділіться одним посиланням.",
  // Duplicate poll button.
  pollsDuplicate: "Дублювати",
  // Delete poll button.
  pollsDelete: "Видалити",
  pollsDuplicating: "Дублюємо…",
  pollsDeleteThisPoll: "Видалити це опитування?",
  pollsQuestionAndAllItsFilesAndVotes: "Опитування «{question}», усі його файли й голоси буде видалено. Посилання для голосування одразу перестане працювати.",
  pollsDeletePoll: "Видалити опитування",

  // keys
  keysAPIKeys: "API-ключі",
  keysKeyName: "Назва ключа",
  keysSoYouKnowLaterWhereItS: "Щоб потім пам’ятати, де він використовується, наприклад «CLI на ноутбуці».",
  // Input placeholder.
  keysAPIKey: "API-ключ",
  keysCreateKey: "Створити ключ",
  keysYourKeys: "Ваші ключі",
  keysNoKeysYet: "Ключів ще немає.",
  keysConnectedApps: "Підключені застосунки",
  keysClaudeChatGPTAndOtherAppsYouApproved: "Claude, ChatGPT та інші застосунки, яким ви дозволили доступ до Pairpoll.",
  keysNoConnectedApps: "Підключених застосунків немає.",
  // Revoke API key button.
  keysRevoke: "Відкликати",
  keysCreatedDate: "Створено: {date}",
  keysRevokeName: "Відкликати ключ «{name}»?",
  keysAnythingUsingThisKeyStopsWorkingRight: "Усе, що використовує цей ключ, одразу перестане працювати. Скасувати це не можна.",
  keysRevokeKey: "Відкликати ключ",
  keysNameRevoked: "Ключ «{name}» відкликано.",
  // Disconnect connected app button.
  keysDisconnect: "Відключити",
  keysConnectedDateHost: "Підключено: {date} · {host}",
  keysDisconnectName: "Відключити застосунок «{name}»?",
  keysTheAppStopsBeingAbleToUse: "Застосунок більше не матиме доступу до вашого облікового запису Pairpoll. Пізніше ви зможете дозволити доступ знову.",
  keysNameDisconnected: "Застосунок «{name}» відключено.",
  keysCopyNameNow: "Скопіюйте ключ «{name}» зараз",
  keysThisIsTheOnlyTimeTheKey: "Ключ показується лише один раз. Якщо ви його загубите, відкличте його та створіть новий.",
  keysNewAPIKey: "Новий API-ключ",
  keysCopyKey: "Копіювати ключ",
  keysIVeSavedIt: "Ключ збережено",

  // new
  newNewPoll: "Нове опитування",

  // use
  useOtherThingsToRank: "Що ще можна порівняти",

  // usesIndex
  // Page title.
  usesIndexImageAndVideoPollsWhatYouCan: "Опитування з картинками чи відео: що порівняти | Pairpoll",
  // Page meta description.
  usesIndexUsePairpollAsAnImagePollOr: "Створіть у Pairpoll опитування з картинками або відео: обкладинки, рекламні креативи, логотипи, дизайни, фото та інше. Краще з двох вибирають люди, яких запросите ви.",
  usesIndexWhatYouCanRank: "Що можна порівняти",
  usesIndexAnythingPeopleCanJudgeByLookingEach: "Усе, що можна оцінити на вигляд. Кожна сторінка показує, як працює опитування для такого вибору.",

  // guide
  guideAllGuides: "Усі посібники",

  // guidesIndex
  // Page title.
  guidesIndexGuidesToImagePollsAndPairwiseRanking: "Посібники: опитування з картинками й попарне порівняння | Pairpoll",
  // Page meta description.
  guidesIndexShortGuidesOnVotingInPairsHow: "Короткі посібники: як працює попарне порівняння, скільки потрібно учасників, як протестувати рекламу до запуску, коли вибрати тест уподобань, а коли A/B-тест.",
  guidesIndexGuides: "Посібники",
  guidesIndexShortAnswersToTheQuestionsThatCome: "Короткі відповіді на запитання, які виникають, коли зображення чи відео порівнюють реальні люди.",

  // voterPage
  voterPagePollNotFoundPairpoll: "Опитування не знайдено | Pairpoll",
  voterPageThisPollDoesnTExist: "Такого опитування немає",
  voterPageCheckThatTheLinkIsCompleteOr: "Перевірте, чи посилання повне, або попросіть нове в того, хто його надіслав.",
  voterPageReportThisPoll: "Поскаржитися на опитування",

  // sharedResults
  sharedResultsResultsQuestion: "Результати: {question}",
  sharedResultsResultsNotFoundPairpoll: "Результати не знайдено | Pairpoll",
  sharedResultsVotingOpen: "Голосування триває",
  sharedResultsVotingClosed: "Голосування завершено",
  sharedResultsOverallRanking: "Загальний рейтинг",
  sharedResultsNoOneHasFinishedVotingYetCheck: "Ще ніхто не завершив голосування. Зазирніть пізніше.",
  sharedResultsVoters: "Учасники",
  // Screen reader label for a voter’s ranking.
  sharedResultsNameSTopList: "Особистий топ: {name}",
  sharedResultsTheseResultsArenTShared: "Ці результати недоступні",
  sharedResultsTheLinkMayBeWrongOrThe: "Можливо, у посиланні помилка або автор опитування вимкнув сторінку результатів.",

  // confirm
  // Page title.
  confirmFinishSigningInPairpoll: "Завершіть вхід | Pairpoll",
  // Page meta description.
  confirmFinishSigningInToPairpoll: "Завершіть вхід у Pairpoll.",
  confirmFinishSigningIn: "Завершіть вхід",
  confirmSignInToPairpollInThisBrowser: "Увійдіть у Pairpoll у цьому браузері.",
  confirmSignIn: "Увійти",
  confirmThisLinkNoLongerWorks: "Це посилання більше не працює",
  confirmSignInLinksWorkOnceAndExpire: "Посилання для входу спрацьовує один раз і діє 15 хвилин. Запросіть нове.",
  confirmGetANewLink: "Отримати нове посилання",
  confirmSigningIn: "Виконуємо вхід…",

  // device
  // Page title.
  deviceApproveTheCLIPairpoll: "Доступ для CLI | Pairpoll",
  // Page meta description.
  deviceLetThePairpollCLIUseYourAccount: "Дозвольте Pairpoll CLI використовувати ваш обліковий запис.",
  deviceApproveTheCLI: "Дозвольте доступ для CLI",
  deviceCodeFromTheTerminal: "Код із термінала",
  // CLI sign-in approval button.
  deviceApprove: "Дозволити",
  deviceDidnTStartThisYourselfCloseThis: "Ви цього не починали? Закрийте цю сторінку. Без вашого дозволу нічого не станеться.",
  deviceTheCLIIsSignedIn: "CLI підключено",
  deviceGoBackToYourTerminalYouCan: "Поверніться до термінала. Цю сторінку можна закрити.",
  deviceEnterThe8CharacterCodeShownIn: "Введіть 8 символів коду, який показано в терміналі.",
  deviceThatCodeDidnTWorkItMay: "Код не спрацював. Можливо, у ньому помилка або минуло понад 10 хвилин. Почніть вхід у терміналі знову.",

  // pollPage
  pollPagePollNotFound: "Опитування не знайдено",
  pollPageThisPollIsnTHere: "Цього опитування тут немає",
  pollPageItMayHaveBeenDeletedOrIt: "Можливо, його видалили або минуло 30 днів після створення.",
  pollPageYourPolls: "Ваші опитування",

  // preview
  previewPreviewQuestion: "Попередній перегляд: {question}",

  // consent
  consentAnalyticsCookies: "Аналітичні cookie",

  // ctaBand
  ctaBandMakeYourOwnPoll: "Створіть власне опитування",
  ctaBandFreeUpload2To16ImagesOr: "Безкоштовно. Завантажте від 2 до 16 зображень або відео й поділіться одним посиланням. Учасникам не треба реєструватися.",
  ctaBandCreateAPoll: "Створити опитування",

  // demoHero
  demoHeroCreateAPoll: "Створити опитування",
  demoHeroTryTheDemo: "Спробувати демо",
  demoHeroVotersDonTSignUpFilesAre: "Учасникам не треба реєструватися. Файли видаляються через 30 днів.",

  // demoVideo
  // Screen reader label.
  demoVideoPlayWithSound: "Відтворити зі звуком",

  // footer
  footerProduct: "Продукт",
  footerCreateAPoll: "Створити опитування",
  footerUses: "Застосування",
  footerAlternatives: "Аналоги",
  footerGuides: "Посібники",
  footerForAgents: "Для агентів",
  footerDocs: "Документація",
  footerAgentsOverview: "Огляд для агентів",
  footerAbout: "Про проєкт",
  footerFeedback: "Зворотний зв’язок",
  footerTerms: "Умови",
  footerPrivacy: "Конфіденційність",
  footerCookieSettings: "Налаштування cookie",

  // header
  headerYourPolls: "Ваші опитування",
  headerSignIn: "Увійти",
  headerUses: "Застосування",
  headerGuides: "Посібники",
  headerDocs: "Документація",
  // Screen reader label.
  headerMain: "Головна навігація",
  headerCreateAPoll: "Створити",
  // Screen reader label.
  headerMenu: "Меню",

  // logo
  // Screen reader label.
  logoPairpollHome: "Головна сторінка Pairpoll",

  // themeToggle
  // Theme choice.
  themeToggleLight: "Світла",
  // Theme choice.
  themeToggleDark: "Темна",
  // Theme choice following the device setting.
  themeToggleSystem: "Системна",
  // Screen reader label.
  themeToggleTheme: "Тема",

  // editor
  editorYourPolls: "Ваші опитування",
  editorEditDraft: "Редагування чернетки",
  editorNewPoll: "Нове опитування",
  // Status badge on the draft editor.
  editorDraft: "Чернетка",
  // Autosave status.
  editorSaved: "Збережено",
  editorNotSavedYet: "Ще не збережено",
  editorQuestion: "Запитання",
  editorVotersSeeItAboveEveryPair: "Учасники бачать його над кожною парою.",
  // Input placeholder.
  editorWhichThumbnailWouldYouClick: "На яку обкладинку ви б натиснули?",
  editorPeopleCompare: "Люди порівнюють",
  editorImages: "Зображення",
  editorVideos: "Відео",
  editorSetWhenTheDraftWasCreatedFor: "Тип задано під час створення чернетки. Щоб порівнювати файли іншого типу, створіть нове опитування.",
  editorDropImagesHere: "Перетягніть зображення сюди",
  editorChooseFiles: "Вибрати файли",
  // Screen reader label.
  editorSettings: "Налаштування",
  editorTopListSize: "Розмір топу",
  editorEachVoterEndsWithThisManyPlaces: "Стільки місць буде в особистому топі кожного учасника.",
  editorEachVideoPlaysOnce: "Кожне відео відтворюється один раз",
  editorNoPausingSkippingOrReplaysVotingUnlocks: "Без паузи, перемотування й повтору. Вибрати можна, коли відтворяться обидва відео в парі.",
  editorMaximumVoters: "Максимум учасників",
  editor1To200EveryoneWhoStartsCounts: "Від 1 до 200. До ліміту входять усі, хто почав голосувати.",
  editorOpenPoll: "Запустити опитування",
  editorPreviewAsAVoter: "Попередній перегляд",
  editorDeleteDraft: "Видалити чернетку",
  // Fallback display when an uploaded item has no file name.
  editorUntitled: "Без назви",
  // Autosave status.
  editorSaving: "Зберігаємо…",
  editorNotSavedError: "Не збережено. {error}",
  editorEnterAQuestionVotersSeeItAbove: "Введіть запитання. Учасники бачать його над кожною парою.",
  editorEnterAWholeNumberFrom1To: "Введіть ціле число від 1 до 200.",
  editorEditDraftPairpoll: "Редагування чернетки | Pairpoll",
  editorThisFileIsEmpty: "Цей файл порожній.",
  editorNameUploaded: "Завантажено: {name}.",
  editorNameFailedToUpload: "Не вдалося завантажити: {name}.",
  editorUploadingPercent: "Завантаження: {percent} %",
  editorNameRemoved: "Прибрано: {name}.",
  editorNameMovedToPositionPosition: "{name}: тепер на позиції {position}.",
  editorRemoving: "Прибираємо…",
  editorWaitingToUpload: "Очікує завантаження",
  editorTheUploadFailed: "Не вдалося завантажити.",
  editorMoveUp: "Перемістити вгору",
  editorMoveDown: "Перемістити вниз",
  // Retry-upload button.
  editorRetry: "Повторити",
  // Remove-item button.
  editorRemove: "Прибрати",
  editorCancelUpload: "Скасувати завантаження",
  editorEnterTheQuestionFirst: "Спочатку введіть запитання",
  editorCountOfLimit: "{count} із {limit}",
  editorWaitForTheUploadsToFinish: "Зачекайте, доки завантажаться файли.",
  editorOpenThisPoll: "Запустити це опитування?",
  editorPeopleCanVoteAsSoonAsYou: "Голосувати можна буде, щойно ви поділитеся посиланням. Змінити варіанти й налаштування після запуску не можна.",
  editorOpening: "Запускаємо…",
  editorDeleteThisDraft: "Видалити цю чернетку?",
  editorTheDraftAndItsFilesWillBe: "Чернетку та її файли буде видалено.",
  editorShare: "Поділитися…",
  editorYourPollIsOpen: "Опитування запущено",
  editorSendThisLinkToThePeopleYou: "Надішліть це посилання людям, яких хочете опитати. Обліковий запис їм не потрібен.",
  editorVotingLink: "Посилання для голосування",
  editorSeeResults: "Переглянути результати",
  editorPollOpenPairpoll: "Опитування запущено | Pairpoll",

  // pollStatus
  // Status badge on the polls list.
  pollStatusDraft: "Чернетка",
  // Status badge on the polls list (voter cap reached).
  pollStatusFull: "Місць немає",
  // Status badge on the polls list.
  pollStatusOpen: "Відкрите",
  // Status badge on the polls list.
  pollStatusClosed: "Завершене",

  // results
  resultsYourPolls: "Ваші опитування",
  resultsOverallRanking: "Загальний рейтинг",
  resultsVoters: "Учасники",
  // Screen reader label.
  resultsSharingAndActions: "Поширення й дії",
  resultsExport: "Експорт",
  resultsEveryVoterWithTheirTopListAnd: "Усі учасники з їхніми топами й загальний рейтинг.",
  resultsClosePoll: "Завершити опитування",
  resultsDeletePoll: "Видалити опитування",
  resultsItemNumber: "Варіант {number}",
  // Poll status badge.
  resultsClosed: "Завершене",
  // Poll status badge (voter cap reached).
  resultsFull: "Місць немає",
  // Poll status badge.
  resultsOpen: "Відкрите",
  resultsCountOfLimitVoters: "Учасники: {count} із {limit}",
  resultsCountFinished: "Завершили: {count}",
  resultsNoOneHasFinishedYetTheRanking: "Ще ніхто не завершив. Рейтинг з’явиться тут, щойно хтось проголосує до кінця.",
  resultsStartedStartedFinishedFinished: "Почали: {started}, завершили: {finished}",
  resultsNoOneHasStartedYetSendThe: "Ще ніхто не почав. Надішліть посилання для голосування, щоб зібрати голоси.",
  resultsNoOneVoted: "Ніхто не проголосував.",
  // Individual voter status badge.
  resultsFinished: "Готово",
  resultsPickNumberOfTotal: "Вибір {number} із {total}",
  resultsStartedTime: "Початок: {time}",
  // Screen reader label for a voter’s ranking.
  resultsNameSTopList: "Особистий топ: {name}",
  // Screen reader label for the Remove voter button.
  resultsRemoveName: "Прибрати учасника: {name}",
  // Remove-voter button.
  resultsRemove: "Прибрати",
  resultsVotingLink: "Посилання для голосування",
  resultsVotingIsClosedPeopleWhoOpenThe: "Голосування завершено. Хто відкриє посилання, побачить, що опитування завершене.",
  resultsResultsPage: "Сторінка результатів",
  resultsAReadOnlyPageWithTheOverall: "Сторінка лише для перегляду із загальним рейтингом. Її бачать усі, хто має посилання.",
  resultsResultsPageLink: "Посилання на сторінку результатів",
  resultsShowVoterNames: "Показувати імена учасників",
  resultsAddsEachFinishedVoterSNameAnd: "Додає ім’я та особистий топ кожного, хто завершив голосування.",
  resultsDownloadCSV: "Завантажити CSV",
  resultsDownloadJSON: "Завантажити JSON",
  // Confirmation dialog title when removing a voter.
  resultsRemoveName2: "Прибрати учасника «{name}»?",
  resultsTheirTopListIsRemovedFromThe: "Особистий топ цього учасника зникне з результатів. Його місце все одно враховується в ліміті учасників: {limit}.",
  resultsRemoveVoter: "Прибрати учасника",
  resultsNameRemoved: "Прибрано: {name}.",
  resultsResultsPageIsOn: "Сторінку результатів увімкнено.",
  resultsResultsPageIsOff: "Сторінку результатів вимкнено.",
  resultsCloseThisPoll: "Завершити це опитування?",
  resultsNoOneCanStartOrContinueVoting: "Почати або продовжити голосування буде неможливо. Результати залишаться тут, доки опитування не буде видалено. Запустити його знову не можна.",
  resultsThePollIsClosed: "Опитування завершено.",
  resultsDeleteThisPoll: "Видалити це опитування?",
  resultsThePollItsFilesAndAllVotes: "Опитування, його файли й усі голоси буде видалено. Посилання для голосування одразу перестане працювати.",

  // client
  clientPairpollCouldNotBeReachedCheckYour: "Не вдалося зв’язатися з Pairpoll. Перевірте з’єднання та спробуйте ще раз.",
  clientSomethingWentWrongTryAgain: "Щось пішло не так. Спробуйте ще раз.",
  clientTheUploadWasStopped: "Завантаження зупинено.",
  clientJustNow: "щойно",
  clientCopy: "Копіювати",
  clientCopied: "Скопійовано",
  clientCopiedToTheClipboard: "Скопійовано в буфер обміну.",
  clientSelectAndCopy: "Виділіть і скопіюйте",
  clientCopyLink: "Копіювати посилання",
  // Confirmation dialog label; word is the exact text the user must type.
  clientTypeWordToConfirm: "Щоб підтвердити, введіть {word}",
  clientCancel: "Скасувати",

  // turnstile
  turnstileTheSecurityCheckDidNotLoadReload: "Перевірка безпеки не завантажилася. Перезавантажте сторінку та спробуйте ще раз.",
  turnstileTheSecurityCheckFailedTryAgain: "Перевірку безпеки не пройдено. Спробуйте ще раз.",

  // alternativePicture
  alternativePicturePaidPanel: "Платна панель",
  alternativePictureYourAudience: "Ваша аудиторія",
  alternativePictureUpTo6Designs: "До 6 дизайнів",
  alternativePicture216ImagesOrVideos: "Від 2 до 16 зображень або відео",
  alternativePictureWinRate0100: "Частка перемог, від 0 до 100",
  alternativePictureTopListsAddUp: "Бали з усіх топів",
  alternativePictureRandomPairs: "Випадкові пари",
  alternativePictureELORating: "Рейтинг ELO",
  alternativePictureOneKnockoutPerVoter: "Кожному свій турнір на вибування",
  alternativePictureTop13Or5: "Топ-1, топ-3 або топ-5",
  alternativePictureMultipleChoice: "Вибір із кількох відповідей",
  alternativePictureTwoAtATime: "Щоразу два варіанти",
  alternativePictureUXtweakFree: "UXtweak безкоштовно",
  alternativePicture2Images: "2 зображення",
  alternativePicture3ResponsesPerStudy: "3 відповіді в дослідженні",
  alternativePictureUpTo16ImagesOrVideos: "До 16 зображень або відео",
  alternativePictureUpTo200Voters: "До 200 учасників",

  // guidePicture
  guidePictureTooCloseToCall: "Різниця замала",
  guidePictureStrongHint: "Сильна підказка",
  guidePicturePreTest: "Претест",
  guidePictureLiveTest: "Тест на платформі",
  guidePictureViewerPoll: "Опитування глядачів",
  guidePictureYouTubeTest: "Тест YouTube",
  guidePicturePreferenceTest: "Тест уподобань",
  guidePictureWhatPeopleSay: "Що люди кажуть",
  guidePictureABTest: "A/B-тест",
  guidePictureWhatPeopleDo: "Що люди роблять",
  // Label in the A/B test illustration.
  guidePictureClick: "Клік",
  // Label in the A/B test illustration.
  guidePictureSignUp: "Реєстрація",
  // Label in the A/B test illustration.
  guidePictureSale: "Продаж",
  guidePicture10Pairs: "10 пар",
  guidePictureRanking: "Ранжування",
  guidePictureMaxDiff: "MaxDiff",
  // Label in the MaxDiff illustration.
  guidePictureBest: "Найкраще",
  // Label in the MaxDiff illustration.
  guidePictureWorst: "Найгірше",
  guidePicturePairwise: "Попарно",

  // usePicture
  usePictureAssistant: "Асистент",
  usePictureUploadLink: "Сторінка завантаження",
  // Rank label in the agent illustration.
  usePictureFirst: "Перше",
  // Rank label in the agent illustration.
  usePictureSecond: "Друге",
  // Rank label in the agent illustration.
  usePictureThird: "Третє",
  usePictureKnockout: "Турнір на вибування",
  usePicture16Items: "16 варіантів",
  usePicture15PicksForTop1: "15 порівнянь для топ-1",
  usePictureEveryPair: "Усі пари",
  usePicture120Picks: "120 порівнянь",

  // pairDemo
  // Screen reader label for a sample image pick.
  pairDemoPickName: "Вибрати: {name}",
  // Text between the two sample options.
  pairDemoOr: "або",
  pairDemoYourTop3: "Ваш топ-3",
  pairDemoCreateYourOwnPoll: "Створити опитування",
  pairDemoStartOver: "Почати знову",
  pairDemoSamplePicturesNothingYouPickIsSaved: "Це приклад. Ваш вибір не зберігається.",
  // Demo progress indicator after the final pick.
  pairDemoDone: "Готово",

  // voterApp
  voterAppPreviewVotesHereAreNotSaved: "Попередній перегляд. Голоси тут не зберігаються.",
  voterAppBackToTheDraft: "Назад до чернетки",
  voterAppVotingNeedsJavaScriptTurnItOnAnd: "Для голосування потрібен JavaScript. Увімкніть його та перезавантажте сторінку.",

  // voter
  voterThisPollIsnTOpenYet: "Це опитування ще не запущене",
  voterThePersonWhoMadeItHasnT: "Автор ще не розпочав голосування. Відкрийте це посилання пізніше.",
  voterThisPollIsClosed: "Це опитування завершене",
  voterVotingHasEndedSoNoMorePicks: "Голосування закінчилося, тому вибирати вже не можна.",
  voterThisPollIsFull: "У цьому опитуванні немає місць",
  voterItHasReachedItsLimitOfVoters: "Досягнуто ліміту учасників, тому почати вже ніхто не може.",
  voterThisPollHasEnded: "Це опитування закінчилося",
  voterPollsAndTheirFilesAreDeleted30: "Опитування та їхні файли видаляються через 30 днів після створення.",
  voterYourVoteWasRemoved: "Ваш голос видалено",
  voterThePersonWhoMadeThisPollRemoved: "Автор опитування видалив ваш голос. Проголосувати знову в цьому браузері не можна.",
  voterThisPollIsnTAvailable: "Це опитування недоступне",
  voterItMayHaveBeenDeletedAskThe: "Можливо, його видалили. Запитайте того, хто надіслав посилання.",
  voterTapEachVideoToPlayItIt: "Натисніть на кожне відео, щоб його запустити. Воно відтвориться один раз, зі звуком, без паузи й повтору.",
  voterWhenBothHavePlayedPickTheOne: "Коли переглянете обидва, виберіть те, що подобається більше.",
  voterWatchBothAsMuchAsYouLike: "Дивіться обидва скільки завгодно, а потім виберіть те, що подобається більше.",
  voterTapTheOneYouLikeMoreTo: "Натисніть на зображення, яке подобається більше. Щоб роздивитися краще, спочатку збільште його.",
  voterAtTheEndYouLlSeeYour: "Наприкінці ви побачите свій вибір.",
  voterAtTheEndYouLlSeeYour2: "Наприкінці ви побачите свій топ-{places}.",
  voterAllClearStart: "Зрозуміло, почати",
  voterYourName: "Ваше ім’я",
  voterInThePreviewAnyNameWorks: "Для попереднього перегляду підійде будь-яке ім’я.",
  voterThePersonWhoMadeThisPollSees: "Автор опитування бачить ваше ім’я і може показати його іншим разом із результатами.",
  voterEnterYourNameToStart: "Введіть ім’я, щоб почати.",
  voterStarting: "Починаємо…",
  voterPairNumberOfTotal: "Пара {number} із {total}",
  // Text between the two voting options.
  voterOr: "або",
  // Screen reader prefix before a status message.
  voterPairNumberOfTotal2: "Пара {number} із {total}. ",
  voterPicked: "Вибрано.",
  voterErrorYourPickWasnTSavedPick: "{error} Ваш вибір не збережено. Виберіть ще раз.",
  voterViewLarger: "Збільшити",
  voterVideoNumber: "Відео {number}",
  voterPickVideoNumber: "Вибрати № {number}",
  voterPlayVideoNumber: "Запустити відео {number}",
  // Badge on a video that has finished playing.
  voterPlayed: "Готово",
  voterPlayingVideoNumber: "Відтворюється відео {number}.",
  voterTapVideoNumberToPlayIt: "Натисніть на відео {number}, щоб запустити його.",
  voterLoading: "Завантаження…",
  voterKeepWatching: "Дивитися",
  voterThisVideoDidnTLoad: "Відео не завантажилося.",
  voterTryAgain: "Ще раз",
  voterVideoNumberDidnTLoadTryAgain: "Відео {number} не завантажилося. Спробуйте ще раз.",
  voterBothPlayedPickTheOneYouLike: "Обидва переглянуто. Виберіть те, що подобається більше.",
  voterNowPlayVideoNumber: "Тепер запустіть відео {number}.",
  voterTapAVideoToPlayItEach: "Натисніть на відео, щоб запустити його. Кожне відтворюється один раз.",
  voterWatchBothThenPickTheOneYou: "Перегляньте обидва й виберіть те, що подобається більше.",
  voterTapTheOneYouLikeMore: "Натисніть на те, що подобається більше.",
  // Screen reader announcement of a new pair.
  voterPairNumberOfTotal3: "Пара {number} із {total}.",
  voterPickThisOne: "Вибрати це",
  voterClose: "Закрити",
  voterYourPick: "Ваш вибір",
  voterYourTopCount: "Ваш топ-{count}",
  voterThisWasAPreviewNothingWasSaved: "Це був попередній перегляд. Нічого не збережено.",
  voterYouAlreadyVotedInThisPollThis: "Ви вже голосували в цьому опитуванні. Ось ваш особистий топ.",
  voterYourPicksAreSavedYouCanClose: "Ваш вибір збережено. Цю сторінку можна закрити.",
  voterMakeYourOwnPoll: "Створити своє опитування",
  voterStartAgain: "Почати знову",
  voterBackToTheDraft: "Назад до чернетки",
  voterSendReport: "Надіслати скаргу",
  voterReportThisPoll: "Поскаржитися на опитування",
  voterTellUsWhatSWrongForExample: "Розкажіть, що не так: наприклад, спам, образи або чужа робота. Автор опитування не бачить скарг.",
  voterWhatSWrong: "Що не так?",
  voterCancel: "Скасувати",
  voterSayBrieflyWhatSWrong: "Коротко опишіть, що не так.",
  voterThanksForReporting: "Дякуємо за повідомлення",
  voterWeLlReviewThisPoll: "Ми перевіримо це опитування.",
  // Page meta description.
  voterPickTheBetterOfTwoUntilYour: "Вибирайте краще з двох, доки не складеться ваш особистий топ.",

  // app
  appPolls: "Опитування",
  appAPIKeys: "API-ключі",
  appAccount: "Обліковий запис",
  // Screen reader label.
  appApp: "Розділи",
  appDocs: "Документація",

  // base
  baseAFreePollForImagesAndVideos: "Безкоштовне опитування, у якому зображення або відео порівнюють у парах.",
  baseThePairpollLogoTwoCardsTheFront: "Логотип Pairpoll і напис англійською «Images and videos, ranked head to head» поруч із двома картинками: нічне місто й ракета, вибрана жовтою галочкою.",
  baseSkipToContent: "Перейти до вмісту",
  aboutOrigin: "Це особистий проєкт Vladimir Terekhov, створений в {company}. Він виріс із невеликого інструмента, який допоміг кільком людям вибрати найкраще з дев’яти рекламних відео.",
  aboutFreeAndPrivacy: "Pairpoll безкоштовний, а його {github}. Опитування, файли й голоси видаляються через 30 днів після створення опитування. Які дані зберігаються, описано в {privacy}.",
  aboutGithubLink: "код доступний на GitHub",
  aboutPrivacyLink: "повідомленні про конфіденційність",
  aboutOtherProjectDescriptions: "Інші проєкти Vladimir: {kira} (голосові співбесіди зі ШІ для масового найму), {viralix} (маркетплейс відеореклами, створеної за допомогою ШІ) та {milltrue} (програма для виробників, які працюють на замовлення: від замовлення до виробництва).",
  aboutContactDetails: "Маєте запитання або побачили опитування, яке порушує правила? Пишіть на {email}. У кожному опитуванні також є посилання «Поскаржитися на опитування».",
  feedbackEmailInstructions: "Пишіть на {email}. Якщо виникла проблема, розкажіть, що ви робили й що сталося, і додайте посилання на опитування, якщо воно є.",
  feedbackGithubInstructions: "{issue}. Для цього потрібен обліковий запис GitHub. Повідомлення там публічні, тому не додавайте посилань на приватні опитування.",
  feedbackGithubLink: "Поставте запитання або повідомте про проблему на GitHub",
  // Subject of the email opened from Feedback.
  feedbackEmailSubject: "Відгук про Pairpoll",
  homeMcpInstructions: "Додайте {endpoint} у Claude або ChatGPT як власний конектор і ввійдіть. Claude Code, Codex і Cursor підключаються за API-ключем. Файли ви додаєте в браузері, на сторінці, посилання на яку дасть асистент.",
  homeCliInstructions: "Команда {command} створює опитування з папки з файлами за один крок.",
  homeApiInstructions: "Адреси REST API починаються з {endpoint}. Для запитів потрібен API-ключ, який ви створюєте в обліковому записі.",
  homeFreeAndAbout: "Pairpoll безкоштовний, а його {github}. Опитування, файли й голоси видаляються через 30 днів після створення опитування. {about}",
  homeGithubLink: "код доступний на GitHub",
  // Confirmation screen; email is the email address, filled by the browser.
  signinSentEmail: "Ми надіслали посилання для входу на адресу {email}. Воно спрацює один раз і діє 15 хвилин.",
  deviceApproveExplanation: "Перевірте, чи код збігається з тим, що в терміналі. Якщо дозволити доступ, CLI зможе діяти від імені {email}: створювати, запускати, завершувати й видаляти опитування, читати результати й прибирати учасників.",
  deviceRevokeExplanation: "CLI отримав власний ключ. Він називається «Pairpoll CLI» і є в розділі {keys}. Відкликати його там можна будь-коли.",
  deviceKeysLink: "API-ключі",
  keysIntro: "За допомогою ключа скрипт, {cli} або {agent} може створювати опитування й читати результати від вашого імені. Це зможе зробити кожен, хто має ключ, тому нікому його не показуйте.",
  keysAgentLink: "ШІ-агент",
  consentExplanation: "Pairpoll використовує cookie Google Analytics, щоб бачити, які сторінки відвідують люди, і лише за вашою згодою. Докладніше на {privacy}.",
  consentPrivacyLink: "сторінці про конфіденційність",
  consentReject: "Відхилити",
  consentAccept: "Прийняти",
  footerTagline: "Безкоштовне опитування, у якому зображення або відео порівнюють у парах. {github}.",
  footerGithubLink: "Відкритий код",
  footerAttribution: "Автор — Vladimir Terekhov, {company}.",
  // Footer attribution; brand is the Pairpoll logo.
  voterMadeWith: "Створено в {brand}",
  guideUpdatedDate: "Оновлено {date}",
  alternativeComparisonTitle: "Порівняння {tool} і Pairpoll",
  alternativeFactsChecked: "Факти про {tool} перевірено {date} на власних сторінках {tool}. Тарифи змінюються, тому перш ніж вирішувати, перевірте джерело.",
  pairDemoPickNumberOfTotal: "Вибір {number} із {total}",
  // Link to a factual source in a comparison table.
  alternativeSource: "Джерело",
  // Screen reader suffix to the Source link.
  alternativeSourceDetail: ": {tool}, {topic}",

  // REST errors shown in the browser. APIs still return their original English text.
  apiErrorAccountNotFound: "Обліковий запис не знайдено.",
  apiErrorAuthenticationRequired: "Увійдіть або скористайтеся API-ключем.",
  apiErrorDeviceLimit: "Спробуйте почати знову пізніше.",
  apiErrorEmptyUpload: "Надішліть один файл у тілі запиту.",
  apiErrorInternalError: "Щось пішло не так. Спробуйте ще раз.",
  apiErrorInvalidDeviceCode: "Цей код неправильний, застарілий або вже використаний.",
  apiErrorInvalidEvent: "Надішліть подію відтворення або голосування для поточної пари.",
  apiErrorInvalidFormat: "Виберіть json або csv.",
  apiErrorInvalidItemOrder: "Надішліть усі варіанти в новому порядку, кожен один раз.",
  apiErrorInvalidJson: "Надішліть об’єкт JSON.",
  apiErrorInvalidKind1: "Виберіть зображення або відео.",
  apiErrorInvalidKind2: "Тип варіантів задається під час створення опитування.",
  apiErrorInvalidLink: "Це посилання для входу неправильне або застаріле.",
  apiErrorInvalidOffset: "Введіть невід’ємний зсув.",
  apiErrorInvalidOrigin: "Надішліть цей запит із того самого джерела (origin).",
  apiErrorInvalidPlaysOnce: "Одноразове відтворення доступне лише для відео.",
  apiErrorInvalidSettings: "Надішліть налаштування опитування.",
  apiErrorInvalidSharing: "Виберіть, чи показувати результати й імена учасників.",
  apiErrorInvalidText1: "Введіть запитання.",
  apiErrorInvalidText2: "Введіть запитання завдовжки від 1 до 200 символів.",
  apiErrorInvalidText3: "Введіть своє ім’я.",
  apiErrorInvalidText4: "Введіть ім’я завдовжки від 1 до 60 символів.",
  apiErrorInvalidText5: "Вкажіть причину скарги.",
  apiErrorInvalidText6: "Вкажіть причину скарги, від 1 до 500 символів.",
  apiErrorInvalidTopSize: "Виберіть топ-1, топ-3 або топ-5.",
  apiErrorInvalidVoterCap: "Виберіть ліміт учасників від 1 до 200.",
  apiErrorItemLimit: "В опитуванні може бути до 16 варіантів.",
  apiErrorItemNotFound: "Цей варіант не знайдено.",
  apiErrorItemsNotReady: "Перед запуском додайте щонайменше два варіанти й дочекайтеся, доки вони завантажаться.",
  apiErrorJoinLimit: "Спробуйте приєднатися пізніше.",
  apiErrorKeyNotFound: "Цей ключ не знайдено.",
  apiErrorLengthRequired: "Надішліть файл із заголовком Content-Length.",
  apiErrorMediaCopyTimeout: "Копіювання файлів тривало надто довго. Спробуйте ще раз.",
  apiErrorMediaMissing: "Не вдалося скопіювати один із файлів.",
  apiErrorMediaNotFound: "Цей файл не знайдено.",
  apiErrorMediaSaveFailed: "Не вдалося зберегти файл. Спробуйте завантажити його ще раз.",
  apiErrorMethodNotAllowed: "Використовуйте {methods}.",
  apiErrorNotFound: "Цю адресу API не знайдено.",
  apiErrorOauthGrantNotFound: "Цей підключений застосунок не знайдено.",
  apiErrorOwnerRequired: "Потрібен доступ власника.",
  apiErrorPollChanged1: "Опитування змінилося. Перезавантажте його та спробуйте ще раз.",
  apiErrorPollChanged2: "Варіанти змінилися. Перезавантажте опитування та спробуйте ще раз.",
  apiErrorPollChanged3: "Під час завантаження опитування змінилося.",
  apiErrorPollChanged4: "Вихідне опитування змінилося. Перезавантажте його та спробуйте ще раз.",
  apiErrorPollClosed1: "Це опитування завершене.",
  apiErrorPollClosed2: "Завершене опитування не можна запустити знову.",
  apiErrorPollExpired: "Термін дії цього опитування минув.",
  apiErrorPollFrozen: "Після запуску змінювати варіанти й налаштування не можна.",
  apiErrorPollFull: "У цьому опитуванні досягнуто ліміту учасників.",
  apiErrorPollLimit: "Ви досягли ліміту опитувань.",
  apiErrorPollNotFound: "Це опитування не знайдено.",
  apiErrorPollNotOpen1: "Це опитування ще не запущене.",
  apiErrorPollNotOpen2: "Щоб завершити опитування, спочатку запустіть його.",
  apiErrorPollNotOpen3: "Щоб поділитися результатами, спочатку запустіть опитування.",
  apiErrorPosterExists1: "У цього варіанта вже є заставка.",
  apiErrorPosterExists2: "Для цього варіанта вже завантажується заставка.",
  apiErrorPosterNotAllowed: "Заставку можна додати лише до відео.",
  apiErrorRequestTooLarge: "Надішліть JSON розміром до 64 КБ.",
  apiErrorRunDeleted: "Автор опитування видалив цей голос.",
  apiErrorRunNotFound1: "У цьому браузері ще не починали голосувати.",
  apiErrorRunNotFound2: "Цього учасника не знайдено.",
  apiErrorSessionRequired: "Увійдіть в обліковий запис у браузері.",
  apiErrorStorageFull: "Сховище файлів Pairpoll зараз заповнене. Спробуйте через день-два.",
  apiErrorTooManyReports: "Спробуйте поскаржитися пізніше.",
  apiErrorTurnstileFailed: "Перевірку не пройдено. Спробуйте ще раз.",
  apiErrorUnsupportedMedia1: "Завантажте зображення JPEG, PNG, WebP або GIF.",
  apiErrorUnsupportedMedia2: "Завантажте відео MP4 або WebM.",
  apiErrorUploadLimit: "Ви досягли ліміту завантажень на сьогодні.",
  apiErrorUploadSizeMismatch: "Розмір файлу не збігається з Content-Length.",
  apiErrorUploadTooLarge1: "Файли цього типу можуть мати розмір до 10 МБ.",
  apiErrorUploadTooLarge2: "Файли цього типу можуть мати розмір до 30 МБ.",
  apiErrorVoterCookieRequired: "Щоб почати, відкрийте посилання для голосування в цьому браузері.",
  apiErrorVoterStateConflict1: "Поточна пара змінилася.",
  apiErrorVoterStateConflict2: "Виберіть відео з поточної пари.",
  apiErrorVoterStateConflict3: "Виберіть варіант із поточної пари.",
  apiErrorVoterStateConflict4: "Перегляньте обидва відео, перш ніж голосувати.",

  // Counted labels. Use each language’s grammatical forms.
  countImages: {"one": "{count} зображення", "few": "{count} зображення", "many": "{count} зображень", "other": "{count} зображення"},
  countVideos: {"one": "{count} відео", "few": "{count} відео", "many": "{count} відео", "other": "{count} відео"},
  // Time until this poll is automatically deleted.
  countDeletedInDays: {"one": "Буде видалено через {count} день", "few": "Буде видалено через {count} дні", "many": "Буде видалено через {count} днів", "other": "Буде видалено через {count} дня"},
  countPoints: {"one": "{count} бал", "few": "{count} бали", "many": "{count} балів", "other": "{count} бала"},
  countFirstPlaces: {"one": "{count} перше місце", "few": "{count} перші місця", "many": "{count} перших місць", "other": "{count} першого місця"},
  countFinishedVoters: {"one": "Враховано {count} завершене голосування", "few": "Враховано {count} завершені голосування", "many": "Враховано {count} завершених голосувань", "other": "Враховано {count} завершеного голосування"},
  countVotersFinished: {"one": "{count} учасник завершив голосування", "few": "{count} учасники завершили голосування", "many": "{count} учасників завершили голосування", "other": "{count} учасника завершили голосування"},
  // Screen reader announcement on a live results update.
  countMoreVotersFinished: {"one": "Ще {count} учасник завершив голосування.", "few": "Ще {count} учасники завершили голосування.", "many": "Ще {count} учасників завершили голосування.", "other": "Ще {count} учасника завершили голосування."},
  // Screen reader announcement when files are added.
  countFilesAdded: {"one": "Додано {count} файл.", "few": "Додано {count} файли.", "many": "Додано {count} файлів.", "other": "Додано {count} файлу."},
  guidePictureWinsCount: {"one": "{count} перемога", "few": "{count} перемоги", "many": "{count} перемог", "other": "{count} перемоги"},
  voterImagePairs: {"one": "Ви побачите {count} пару зображень.", "few": "Ви побачите {count} пари зображень, одну за одною.", "many": "Ви побачите {count} пар зображень, одну за одною.", "other": "Ви побачите {count} пари зображень, одну за одною."},
  voterVideoPairs: {"one": "Ви побачите {count} пару відео.", "few": "Ви побачите {count} пари відео, одну за одною.", "many": "Ви побачите {count} пар відео, одну за одною.", "other": "Ви побачите {count} пари відео, одну за одною."},
  editorAddImages: {"one": "Щоб запустити опитування, додайте ще хоча б {count} зображення.", "few": "Щоб запустити опитування, додайте ще хоча б {count} зображення.", "many": "Щоб запустити опитування, додайте ще хоча б {count} зображень.", "other": "Щоб запустити опитування, додайте ще хоча б {count} зображення."},
  editorAddVideos: {"one": "Щоб запустити опитування, додайте ще хоча б {count} відео.", "few": "Щоб запустити опитування, додайте ще хоча б {count} відео.", "many": "Щоб запустити опитування, додайте ще хоча б {count} відео.", "other": "Щоб запустити опитування, додайте ще хоча б {count} відео."},
  sharedResultsSinglePoint: "Фаворит кожного учасника отримує 1 бал.",
  sharedResultsTopPoints: "Бали в топ-{count} кожного учасника: перше місце — {count}, кожне наступне — на 1 менше.",
  guidePictureOptionLetter: "Варіант {letter}",
  editorWrongImage: "Це зображення. У цьому опитуванні порівнюють відео.",
  editorWrongVideo: "Це відео. У цьому опитуванні порівнюють зображення.",
  editorImageType: "Цей тип файлу не підтримується. Використовуйте JPEG, PNG, WebP або GIF.",
  editorVideoType: "Цей тип файлу не підтримується. Використовуйте MP4 або WebM.",
  editorImageSize: "Розмір цього файлу — {size}. Зображення може мати до {limit} МБ.",
  editorVideoSize: "Розмір цього файлу — {size}. Відео може мати до {limit} МБ.",
  editorImageLimit: "Максимум зображень в опитуванні: {limit}.",
  editorVideoLimit: "Максимум відео в опитуванні: {limit}.",
  editorMaximumImages: "Додано максимум зображень: {limit}",
  editorMaximumVideos: "Додано максимум відео: {limit}",
  editorDropVideosHere: "Перетягніть відео сюди",
  editorImageHint: "JPEG, PNG, WebP або GIF, до {size} МБ кожне. Від 2 до {limit} зображень.",
  editorVideoHint: "MP4 або WebM, до {size} МБ кожне. Від 2 до {limit} відео.",
  // Screen reader label for the left image pick button.
  voterPickFirstImage: "Вибрати перше зображення",
  // Screen reader label for the right image pick button.
  voterPickSecondImage: "Вибрати друге зображення",
  // Screen reader label for enlarging the left image.
  voterZoomFirstImage: "Збільшити перше зображення",
  // Screen reader label for enlarging the right image.
  voterZoomSecondImage: "Збільшити друге зображення",
  // Accessible name of the enlarged first image dialog.
  voterFirstImage: "Перше зображення",
  // Accessible name of the enlarged second image dialog.
  voterSecondImage: "Друге зображення",
  voterTopListTitle: "Ваш особистий топ | Pairpoll",
  // Screen reader suffix to the ranking position.
  voterVideoPlace: ": відео {number} у вашому топі",
  // Screen reader suffix to the ranking position.
  voterImagePlace: ": зображення {number} у вашому топі",
  // Keyboard help below an image pair; left and right are rendered as keycaps.
  voterKeyboardInstructions: "Клацніть на зображення, яке подобається більше, або натисніть {left} чи {right}",
  demoItemSunriseHike: "Похід на світанку",
  demoItemRamenAtHome: "Домашній рамен",
  demoItemRocketLaunch: "Запуск ракети",
  demoItemPlantCare: "Догляд за рослинами",
  demoItemBikeRepair: "Ремонт велосипеда",
  demoItemCityAtNight: "Нічне місто",
  demoItemAdCanCloseUp: "Банка великим планом",
  demoItemAdBoldHeadline: "Великий заголовок",
  demoItemAdNewBadge: "Позначка «Новинка»",
  demoItemAdOnTheBeach: "На пляжі",
  demoItemLogoLeafMark: "Знак-листок",
  demoItemLogoMonogram: "Монограма",
  demoItemLogoRoundBadge: "Круглий значок",
  demoItemLogoWordmark: "Логотип-напис",
  demoItemDesignSplitHero: "Екран із двох частин",
  demoItemDesignBigPhoto: "Велике фото",
  demoItemDesignCardGrid: "Сітка карток",
  demoItemDesignCentered: "По центру",
  demoItemPhotoWideLake: "Панорама озера",
  demoItemPhotoBoatCloseUp: "Човен зблизька",
  demoItemPhotoGoldenHour: "Золота година",
  demoItemPhotoFromTheDock: "З причалу",
  demoItemProductWhiteBackground: "Біле тло",
  demoItemProductOnADesk: "На столі",
  demoItemProductWithCoffee: "З кавою",
  demoItemProductFromAbove: "Вигляд згори",
  demoItemCutProblemFirst: "Спочатку проблема",
  demoItemCutProductFirst: "Спочатку продукт",
  demoItemCutFaceFirst: "Спочатку обличчя",
  demoItemCutResultFirst: "Спочатку результат",
  demoItemAppCaptionAbove: "Підпис угорі",
  demoItemAppOneBigFeature: "Акцент на функції",
  demoItemAppDarkVersion: "Темна версія",
  demoItemAppPlainScreen: "Просто екран",
  demoQuestionWhichThumbnailWouldYouClick: "На яку обкладинку ви б натиснули?",
  demoQuestionWhichAdWouldMakeYouStopScrolling: "На якій рекламі ви б зупинилися, гортаючи стрічку?",
  demoQuestionWhichLogoSuitsAGardenShop: "Який логотип пасує садовому магазину?",
  demoQuestionWhichPageWouldYouKeepReading: "Яку сторінку ви б читали далі?",
  demoQuestionWhichPhotoShouldGoOnTheWall: "Яке фото повісити на стіну?",
  demoQuestionWhichPhotoWouldMakeYouOpenTheListing: "Яке фото спонукало б вас відкрити картку товару?",
  demoQuestionWhichOpeningMakesYouWantToKeepWatching: "Після якого початку хочеться дивитися далі?",
  demoQuestionWhichFirstScreenshotMakesYouWantTheApp: "Після якого першого скриншота хочеться встановити застосунок?",
  clientKilobytes: "{size} КБ",
  clientMegabytes: "{size} МБ",

  // Language menu and suggestion
  languageSuggestion: "Pairpoll доступний українською.",
  languageSuggestionAction: "Переглянути українською",
  languageSuggestionDismiss: "Закрити",
  languageMenuLabel: "Мова",
} satisfies Messages;

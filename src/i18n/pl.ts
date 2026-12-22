import type { Messages } from "./index";

export const pl = {
  // Sign-in email
  emailSubject: "Twój link do logowania w Pairpoll",
  emailBody: "Otwórz ten link, aby zalogować się w Pairpoll:\n\n{link}\n\nLink działa raz i wygasa po 15 minutach. Jeśli prośba o link nie pochodzi od ciebie, zignoruj tę wiadomość.",

  // error404
  // Page title.
  error404PageNotFoundPairpoll: "Nie znaleziono strony | Pairpoll",
  // Page meta description.
  error404ThisPageDoesnTExist: "Ta strona nie istnieje.",
  error404ThisPageDoesnTExist2: "Ta strona nie istnieje",
  error404TheAddressMayBeMistypedOrThe: "W adresie może być literówka albo strona została przeniesiona. Jeśli ktoś przysłał ci link do głosowania, poproś o nowy.",
  error404GoToTheHomePage: "Otwórz stronę główną",
  error404CreateAPoll: "Utwórz ankietę",

  // error500
  // Page title.
  error500SomethingWentWrongPairpoll: "Coś poszło nie tak | Pairpoll",
  // Page meta description.
  error500PairpollCouldnTFinishThisRequest: "Pairpoll nie mógł dokończyć tej operacji.",
  error500SomethingWentWrong: "Coś poszło nie tak",
  error500PairpollCouldnTFinishThisRequestIt: "Pairpoll nie mógł dokończyć tej operacji. Problem jest po naszej stronie. Odczekaj chwilę i odśwież stronę.",
  error500GoToTheHomePage: "Otwórz stronę główną",

  // about
  aboutAboutPairpoll: "O Pairpoll",
  // Page title.
  aboutAboutPairpoll2: "O projekcie | Pairpoll",
  // Page meta description.
  aboutPairpollIsAFreeOpenSourcePoll: "Pairpoll to bezpłatna ankieta open source z obrazami lub filmami. Ranking powstaje z porównań w parach. Osobisty projekt, który Vladimir Terekhov tworzy w Attract Group.",
  aboutPairpollIsAFreeOpenSourcePoll2: "Pairpoll to bezpłatna ankieta open source z obrazami lub filmami, w której ranking powstaje z porównań w parach. Przesyłasz kilka opcji, wysyłasz jeden link, a każda osoba wybiera lepszą z dwóch, aż powstanie jej lista najlepszych.",
  aboutFreeAndOpenSource: "Darmowy i open source",
  aboutOtherProjects: "Inne projekty",
  aboutContact: "Kontakt",

  // feedback
  // Page title.
  feedbackFeedbackPairpoll: "Twoja opinia | Pairpoll",
  // Page meta description.
  feedbackTellUsWhatWasUnclearWhatBroke: "Napisz, co jest niejasne, co nie działa albo czego brakuje w Pairpoll. Wyślij e-mail albo zadaj pytanie lub zgłoś problem na GitHub.",
  feedbackFeedback: "Twoja opinia",
  feedbackTellUsWhatWasUnclearWhatBroke2: "Napisz, co jest niejasne, co nie działa albo czego brakuje w Pairpoll.",
  feedbackSendAnEmail: "Wyślij e-mail",
  feedbackAskAQuestionOrReportAnIssue: "Zadaj pytanie lub zgłoś problem na GitHub",

  // home
  homeAFreeImageAndVideoPollUpload: "Darmowa ankieta ze zdjęciami lub filmami. Prześlij od 2 do 16 plików i wyślij link. Głosujący wybierają lepszą opcję z pary, a ty widzisz ich listy i ranking ogólny.",
  homeAFreePollForImagesAndVideos: "Darmowa ankieta z obrazami lub filmami. Ranking powstaje z porównań w parach.",
  // Page title.
  homeFreeImageAndVideoPollRankedHead: "Darmowa ankieta ze zdjęciami lub filmami, wybór z pary | Pairpoll",
  homeTooManyGoodOptions: "Za dużo dobrych opcji?",
  homeLetPeoplePickTwoAtATime: "Pokaż je parami i daj ludziom wybrać.",
  homeAFreePollForImagesAndVideos2: "Darmowa ankieta z obrazami lub filmami. Prześlij od 2 do 16 plików i wyślij jeden link. Głosujący wybierają lepszą opcję z każdej pary, aż będzie jasne, co podoba im się najbardziej.",
  homeCreateAFreePoll: "Utwórz darmową ankietę",
  homeTryTheSamplePoll: "Wypróbuj przykład",
  homeFreeAndOpenSourceVotersDonT: "Za darmo i open source. Głosujący nie zakładają konta.",
  homeHowItWorks: "Jak to działa",
  homeChoosingFromAFullGridIsHard: "Trudno wybrać jedną opcję, gdy widać wszystkie naraz. Łatwiej wybrać jedną z dwóch, dlatego pokazujemy tylko dwie opcje naraz.",
  homePairpollProductDemoMakingAPollVoting: "Prezentacja Pairpoll: tworzenie ankiety, głosowanie i odczytywanie rankingu",
  homePutYourOptionsTogether: "Zbierz swoje opcje",
  homeAdd2To16ImagesOrVideos: "Dodaj od 2 do 16 obrazów lub filmów i pytanie dla głosujących.",
  homeSendOneLink: "Wyślij jeden link",
  homeShareItWithFriendsYourTeamOr: "Udostępnij go znajomym, zespołowi lub swoim odbiorcom. Każda osoba kilka razy wybiera lepszą z dwóch opcji.",
  homeSeeTheFavourites: "Zobacz faworytów",
  homeYouGetEachPersonSTopList: "Dostajesz listę najlepszych każdej osoby i ranking ogólny.",
  homeWhatYouCanRank: "Co możesz porównać",
  homeAnythingPeopleCanJudgeByLookingImages: "Wszystko, co można ocenić, patrząc. Obrazy lub filmy, jeden rodzaj w ankiecie.",
  homeGoodToKnow: "Warto wiedzieć",
  homeVotersDonTSignUp: "Głosujący nie zakładają konta",
  homeTheyOpenTheLinkTypeAName: "Otwierają link, wpisują imię i zaczynają wybierać.",
  homeTop13Or5: "Top 1, 3 lub 5",
  homeYouChooseHowLongEachVoterS: "Decydujesz, ile miejsc ma lista najlepszych każdego głosującego.",
  homeVideosCanPlayOnce: "Filmy mogą odtwarzać się raz",
  homeTurnThisOnAndEachVideoPlays: "Włącz to ustawienie, a każdy film odtworzy się do końca, zanim głosujący będzie mógł wybrać.",
  homeUpTo200Voters: "Do 200 głosujących",
  homeThatIsTheLimitForOnePoll: "To limit jednej ankiety. Domyślnie jest to 50; zwiększ limit przed uruchomieniem ankiety. Z jednej przeglądarki można zagłosować raz.",
  homeYourAIAgentCanRunThePoll: "Agent AI może poprowadzić ankietę",
  homeAskYourAssistantToSetUpA: "Poproś asystenta AI, żeby przygotował ankietę, podał ci link i odczytał wyniki.",
  // Screen reader label.
  homeWorksWith: "Działa z",
  homeReadTheAgentDocs: "Dokumentacja dla agentów",
  homePairpollAgentDemoAnAIAgentCreates: "Prezentacja Pairpoll z agentem: agent AI tworzy ankietę i odczytuje wyniki",
  // Screen reader label.
  homeExampleCommand: "Przykładowe polecenie",
  homeMCPServer: "Serwer MCP",
  homeFreeAndOpenSource: "Darmowy i open source",
  homeAboutPairpoll: "O Pairpoll",
  homeGotAFewOptionsFindTheFavourite: "Masz kilka opcji? Znajdź faworyta.",
  homeItSFreeAndYourVotersDon: "To nic nie kosztuje, a głosujący nie potrzebują konta.",
  homeCreateAPoll: "Utwórz ankietę",

  // signin
  signinYouReSignedOut: "Wylogowano.",
  signinYouReSignedOutOnEveryDevice: "Wylogowano na wszystkich urządzeniach.",
  signinYourAccountAndPollsAreDeleted: "Twoje konto i ankiety zostały usunięte.",
  signinYourSessionEndedSignInAgainTo: "Sesja wygasła. Zaloguj się ponownie, aby kontynuować.",
  // Page title.
  signinSignInPairpoll: "Logowanie | Pairpoll",
  // Page meta description.
  signinSignInToPairpollWithALink: "Zaloguj się w Pairpoll za pomocą linku wysłanego e-mailem.",
  signinSignIn: "Zaloguj się",
  signinWeLlEmailYouALinkNo: "Wyślemy ci link e-mailem. Hasło nie jest potrzebne. Przy pierwszym logowaniu powstanie też konto.",
  signinEmail: "E-mail",
  signinEmailMeALink: "Wyślij link",
  signinVotersNeverNeedAnAccountOnlyPeople: "Głosujący nie potrzebują konta. Logują się tylko osoby, które tworzą ankiety.",
  signinCheckYourEmail: "Sprawdź pocztę",
  signinNoEmailAfterAFewMinutesIn: "Po kilku minutach nadal nie ma wiadomości? W Gmailu sprawdź też kategorię Powiadomienia i Spam albo spróbuj ponownie.",
  signinUseADifferentEmail: "Użyj innego adresu",
  signinEnterAnEmailAddressLikeNameExample: "Wpisz adres e-mail, na przykład imie@example.com.",
  signinSending: "Wysyłanie…",
  signinLocalDevelopment: "Środowisko lokalne",
  // Development-only hint; local is a bold label.
  signinLocalHint: "{local}: e-mail nie jest wysyłany.",
  signinOpenTheSignInLink: "Otwórz link do logowania",
  signinNoLinkWasIssuedTheCheckOr: "Nie utworzono linku. Możliwe przyczyny to nieudana weryfikacja albo przekroczony limit dla tego adresu e-mail.",

  // alternative
  alternativeCreateAFreePoll: "Utwórz darmową ankietę",
  // Screen reader label for the comparison table’s first column.
  alternativeTopic: "Temat",

  // alternativesIndex
  // Page title.
  alternativesIndexFreeAlternativesToPollAndPreferenceTools: "Darmowe alternatywy: ankiety i testy preferencji | Pairpoll",
  // Page meta description.
  alternativesIndexHowPairpollComparesWithOtherToolsFor: "Jak Pairpoll wypada na tle innych narzędzi do ankiet z obrazami i filmami oraz testów preferencji. Fakty pochodzą ze stron tych narzędzi i mają linki do źródeł.",
  // Page title.
  alternativesIndexPairpollComparedWithOtherTools: "Pairpoll a inne narzędzia",
  alternativesIndexEachPageComparesOneToolWithPairpoll: "Każda strona porównuje jedno narzędzie z Pairpoll na podstawie faktów z jego własnych stron i mówi, kiedy to drugie narzędzie sprawdzi się lepiej.",
  alternativesIndexToolAlternative: "Alternatywa dla {tool}",

  // account
  accountAccount: "Konto",
  accountEmail: "E-mail",
  accountSignOut: "Wyloguj się",
  accountSignOutOfThisBrowser: "Wyloguj się w tej przeglądarce.",
  accountSignOutEverywhere: "Wyloguj się wszędzie",
  accountSignOutOfEveryBrowserIncludingThis: "Wyloguj się we wszystkich przeglądarkach, także w tej. Klucze API będą nadal działać.",
  accountServiceOwner: "Właściciel serwisu",
  accountReportsTakeDownsAndBlockedAccounts: "Zgłoszenia, usunięte treści i zablokowane konta.",
  accountOpenOwnerPage: "Otwórz stronę właściciela",
  accountDeleteAccount: "Usuń konto",
  accountDeletesYourAccountEveryPollAllFiles: "Usuwa twoje konto oraz wszystkie ankiety, pliki i głosy. Linki do głosowania od razu przestają działać.",
  accountSignOutEverywhere2: "Wylogować się wszędzie?",
  accountEveryBrowserSignedInToThisAccount: "Nastąpi wylogowanie we wszystkich przeglądarkach, także w tej. Klucze API będą nadal działać.",
  accountDeleteYourAccount: "Usunąć konto?",
  accountYourAccountEveryPollAllFilesAnd: "Twoje konto oraz wszystkie ankiety, pliki i głosy zostaną usunięte. Linki do głosowania i klucze API od razu przestaną działać. Tego nie można cofnąć. Konto z tym adresem e-mail możesz później założyć ponownie, zwykle po jednym dniu.",

  // polls
  pollsCountOfLimitVoters: "Głosujący: {count} z {limit}",
  pollsYourPolls: "Twoje ankiety",
  pollsCreateAPoll: "Utwórz ankietę",
  pollsNoPollsYet: "Nie masz jeszcze ankiet",
  pollsUpload2To16ImagesOrVideos: "Prześlij od 2 do 16 obrazów lub filmów, zadaj pytanie i udostępnij jeden link.",
  // Duplicate poll button.
  pollsDuplicate: "Duplikuj",
  // Delete poll button.
  pollsDelete: "Usuń",
  pollsDuplicating: "Duplikowanie…",
  pollsDeleteThisPoll: "Usunąć tę ankietę?",
  pollsQuestionAndAllItsFilesAndVotes: "Ankieta „{question}” oraz jej pliki i głosy zostaną usunięte. Link do głosowania od razu przestanie działać.",
  pollsDeletePoll: "Usuń ankietę",

  // keys
  keysAPIKeys: "Klucze API",
  keysKeyName: "Nazwa klucza",
  keysSoYouKnowLaterWhereItS: "Pomoże ci później ustalić, gdzie go używasz, np. „CLI na laptopie”.",
  // Input placeholder.
  keysAPIKey: "Klucz API",
  keysCreateKey: "Utwórz klucz",
  keysYourKeys: "Twoje klucze",
  keysNoKeysYet: "Nie masz jeszcze kluczy.",
  keysConnectedApps: "Połączone aplikacje",
  keysClaudeChatGPTAndOtherAppsYouApproved: "Claude, ChatGPT i inne aplikacje, które mają dostęp do twojego konta Pairpoll.",
  keysNoConnectedApps: "Brak połączonych aplikacji.",
  // Revoke API key button.
  keysRevoke: "Unieważnij",
  keysCreatedDate: "Utworzono: {date}",
  keysRevokeName: "Unieważnić klucz „{name}”?",
  keysAnythingUsingThisKeyStopsWorkingRight: "Wszystko, co korzysta z tego klucza, od razu przestanie działać. Tego nie można cofnąć.",
  keysRevokeKey: "Unieważnij klucz",
  keysNameRevoked: "Unieważniono klucz „{name}”.",
  // Disconnect connected app button.
  keysDisconnect: "Odłącz",
  keysConnectedDateHost: "Połączono: {date} · {host}",
  keysDisconnectName: "Odłączyć aplikację „{name}”?",
  keysTheAppStopsBeingAbleToUse: "Aplikacja straci dostęp do twojego konta Pairpoll. Możesz go później przyznać ponownie.",
  keysNameDisconnected: "Odłączono aplikację „{name}”.",
  keysCopyNameNow: "Skopiuj teraz klucz „{name}”",
  keysThisIsTheOnlyTimeTheKey: "Klucz jest widoczny tylko ten jeden raz. Jeśli go zgubisz, unieważnij go i utwórz nowy.",
  keysNewAPIKey: "Nowy klucz API",
  keysCopyKey: "Kopiuj klucz",
  keysIVeSavedIt: "Klucz zapisany",

  // new
  newNewPoll: "Nowa ankieta",

  // use
  useOtherThingsToRank: "Co jeszcze możesz porównać",

  // usesIndex
  // Page title.
  usesIndexImageAndVideoPollsWhatYouCan: "Ankiety ze zdjęciami i filmami: co możesz porównać | Pairpoll",
  // Page meta description.
  usesIndexUsePairpollAsAnImagePollOr: "Zrób ankietę ze zdjęciami lub filmami: miniatury, kreacje reklamowe, logo, projekty, zdjęcia i nie tylko. Zaproszone osoby wybierają lepszą opcję z każdej pary.",
  usesIndexWhatYouCanRank: "Co możesz porównać",
  usesIndexAnythingPeopleCanJudgeByLookingEach: "Wszystko, co można ocenić, patrząc. Każda strona pokazuje, jak działa ankieta w danym przypadku.",

  // guide
  guideAllGuides: "Wszystkie poradniki",

  // guidesIndex
  // Page title.
  guidesIndexGuidesToImagePollsAndPairwiseRanking: "Ankiety z obrazami i porównywanie parami: poradniki | Pairpoll",
  // Page meta description.
  guidesIndexShortGuidesOnVotingInPairsHow: "Krótkie poradniki: jak działa porównywanie parami, ilu głosujących potrzeba, jak testować reklamy przed wydaniem pieniędzy i czym test preferencji różni się od A/B.",
  guidesIndexGuides: "Poradniki",
  guidesIndexShortAnswersToTheQuestionsThatCome: "Krótkie odpowiedzi na pytania, które pojawiają się, gdy prawdziwi ludzie porównują obrazy lub filmy.",

  // voterPage
  voterPagePollNotFoundPairpoll: "Nie znaleziono ankiety | Pairpoll",
  voterPageThisPollDoesnTExist: "Ta ankieta nie istnieje",
  voterPageCheckThatTheLinkIsCompleteOr: "Sprawdź, czy link jest pełny, albo poproś o nowy osobę, która go przysłała.",
  voterPageReportThisPoll: "Zgłoś tę ankietę",

  // sharedResults
  sharedResultsResultsQuestion: "Wyniki: {question}",
  sharedResultsResultsNotFoundPairpoll: "Nie znaleziono wyników | Pairpoll",
  sharedResultsVotingOpen: "Głosowanie trwa",
  sharedResultsVotingClosed: "Głosowanie zakończone",
  sharedResultsOverallRanking: "Ranking ogólny",
  sharedResultsNoOneHasFinishedVotingYetCheck: "Nikt jeszcze nie dokończył głosowania. Zajrzyj tu później.",
  sharedResultsVoters: "Głosujący",
  // Screen reader label for a voter’s ranking.
  sharedResultsNameSTopList: "Lista najlepszych: {name}",
  sharedResultsTheseResultsArenTShared: "Te wyniki nie są udostępnione",
  sharedResultsTheLinkMayBeWrongOrThe: "Link może być nieprawidłowy albo osoba, która utworzyła ankietę, wyłączyła stronę wyników.",

  // confirm
  // Page title.
  confirmFinishSigningInPairpoll: "Dokończ logowanie | Pairpoll",
  // Page meta description.
  confirmFinishSigningInToPairpoll: "Dokończ logowanie w Pairpoll.",
  confirmFinishSigningIn: "Dokończ logowanie",
  confirmSignInToPairpollInThisBrowser: "Zaloguj się w Pairpoll w tej przeglądarce.",
  confirmSignIn: "Zaloguj się",
  confirmThisLinkNoLongerWorks: "Ten link już nie działa",
  confirmSignInLinksWorkOnceAndExpire: "Link do logowania działa raz i wygasa po 15 minutach. Poproś o nowy.",
  confirmGetANewLink: "Uzyskaj nowy link",
  confirmSigningIn: "Logowanie…",

  // device
  // Page title.
  deviceApproveTheCLIPairpoll: "Zatwierdź CLI | Pairpoll",
  // Page meta description.
  deviceLetThePairpollCLIUseYourAccount: "Pozwól CLI Pairpoll korzystać z twojego konta.",
  deviceApproveTheCLI: "Zatwierdź CLI",
  deviceCodeFromTheTerminal: "Kod z terminala",
  // CLI sign-in approval button.
  deviceApprove: "Zatwierdź",
  deviceDidnTStartThisYourselfCloseThis: "To nie ty? Zamknij tę stronę. Bez zatwierdzenia nic się nie stanie.",
  deviceTheCLIIsSignedIn: "CLI jest zalogowane",
  deviceGoBackToYourTerminalYouCan: "Wróć do terminala. Tę stronę możesz zamknąć.",
  deviceEnterThe8CharacterCodeShownIn: "Wpisz 8-znakowy kod widoczny w terminalu.",
  deviceThatCodeDidnTWorkItMay: "Ten kod nie zadziałał. Może zawierać literówkę albo mieć więcej niż 10 minut. Zacznij logowanie w terminalu od nowa.",

  // pollPage
  pollPagePollNotFound: "Nie znaleziono ankiety",
  pollPageThisPollIsnTHere: "Nie ma tu tej ankiety",
  pollPageItMayHaveBeenDeletedOrIt: "Mogła zostać usunięta albo wygasła 30 dni po utworzeniu.",
  pollPageYourPolls: "Twoje ankiety",

  // preview
  previewPreviewQuestion: "Podgląd: {question}",

  // consent
  consentAnalyticsCookies: "Analityczne pliki cookie",

  // ctaBand
  ctaBandMakeYourOwnPoll: "Zrób własną ankietę",
  ctaBandFreeUpload2To16ImagesOr: "Za darmo. Prześlij od 2 do 16 obrazów lub filmów i udostępnij jeden link. Głosujący nie zakładają konta.",
  ctaBandCreateAPoll: "Utwórz ankietę",

  // demoHero
  demoHeroCreateAPoll: "Utwórz ankietę",
  demoHeroTryTheDemo: "Wypróbuj demo",
  demoHeroVotersDonTSignUpFilesAre: "Głosujący nie zakładają konta. Pliki są usuwane po 30 dniach.",

  // demoVideo
  // Screen reader label.
  demoVideoPlayWithSound: "Odtwórz z dźwiękiem",

  // footer
  footerProduct: "Produkt",
  footerCreateAPoll: "Utwórz ankietę",
  footerUses: "Zastosowania",
  footerAlternatives: "Alternatywy",
  footerGuides: "Poradniki",
  footerForAgents: "Dla agentów AI",
  footerDocs: "Dokumentacja",
  footerAgentsOverview: "Wprowadzenie dla agentów",
  footerAbout: "O projekcie",
  footerFeedback: "Twoja opinia",
  footerTerms: "Regulamin",
  footerPrivacy: "Prywatność",
  footerCookieSettings: "Ustawienia cookie",

  // header
  headerYourPolls: "Twoje ankiety",
  headerSignIn: "Zaloguj się",
  headerUses: "Zastosowania",
  headerGuides: "Poradniki",
  headerDocs: "Dokumentacja",
  // Screen reader label.
  headerMain: "Menu główne",
  headerCreateAPoll: "Utwórz ankietę",
  // Screen reader label.
  headerMenu: "Menu",

  // logo
  // Screen reader label.
  logoPairpollHome: "Pairpoll, strona główna",

  // themeToggle
  // Theme choice.
  themeToggleLight: "Jasny",
  // Theme choice.
  themeToggleDark: "Ciemny",
  // Theme choice following the device setting.
  themeToggleSystem: "Systemowy",
  // Screen reader label.
  themeToggleTheme: "Motyw",

  // editor
  editorYourPolls: "Twoje ankiety",
  editorEditDraft: "Edycja szkicu",
  editorNewPoll: "Nowa ankieta",
  // Status badge on the draft editor.
  editorDraft: "Szkic",
  // Autosave status.
  editorSaved: "Zapisano",
  editorNotSavedYet: "Jeszcze nie zapisano",
  editorQuestion: "Pytanie",
  editorVotersSeeItAboveEveryPair: "Głosujący widzą je nad każdą parą.",
  // Input placeholder.
  editorWhichThumbnailWouldYouClick: "Która miniatura zachęca do kliknięcia?",
  editorPeopleCompare: "Głosujący porównują",
  editorImages: "Obrazy",
  editorVideos: "Filmy",
  editorSetWhenTheDraftWasCreatedFor: "Ustawia się to przy tworzeniu szkicu. Żeby zmienić rodzaj, utwórz nową ankietę.",
  editorDropImagesHere: "Upuść obrazy tutaj",
  editorChooseFiles: "Wybierz pliki",
  // Screen reader label.
  editorSettings: "Ustawienia",
  editorTopListSize: "Wielkość listy najlepszych",
  editorEachVoterEndsWithThisManyPlaces: "Tyle miejsc będzie mieć lista każdego głosującego.",
  editorEachVideoPlaysOnce: "Każdy film odtwarza się raz",
  editorNoPausingSkippingOrReplaysVotingUnlocks: "Bez pauzy, przewijania i powtórek. Głosować można dopiero po odtworzeniu obu filmów z pary.",
  editorMaximumVoters: "Limit głosujących",
  editor1To200EveryoneWhoStartsCounts: "Od 1 do 200. Do limitu liczy się każdy, kto zacznie głosować.",
  editorOpenPoll: "Uruchom ankietę",
  editorPreviewAsAVoter: "Zobacz jako głosujący",
  editorDeleteDraft: "Usuń szkic",
  // Fallback display when an uploaded item has no file name.
  editorUntitled: "Bez nazwy",
  // Autosave status.
  editorSaving: "Zapisywanie…",
  editorNotSavedError: "Nie zapisano. {error}",
  editorEnterAQuestionVotersSeeItAbove: "Wpisz pytanie. Głosujący widzą je nad każdą parą.",
  editorEnterAWholeNumberFrom1To: "Wpisz liczbę całkowitą od 1 do 200.",
  editorEditDraftPairpoll: "Edycja szkicu | Pairpoll",
  editorThisFileIsEmpty: "Ten plik jest pusty.",
  editorNameUploaded: "Przesłano: {name}.",
  editorNameFailedToUpload: "Nie udało się przesłać: {name}.",
  editorUploadingPercent: "Przesyłanie: {percent}%",
  editorNameRemoved: "Usunięto: {name}.",
  editorNameMovedToPositionPosition: "{name}: nowa pozycja to {position}.",
  editorRemoving: "Usuwanie…",
  editorWaitingToUpload: "Czeka na przesłanie",
  editorTheUploadFailed: "Nie udało się przesłać pliku.",
  editorMoveUp: "Przesuń w górę",
  editorMoveDown: "Przesuń w dół",
  // Retry-upload button.
  editorRetry: "Ponów",
  // Remove-item button.
  editorRemove: "Usuń",
  editorCancelUpload: "Anuluj przesyłanie",
  editorEnterTheQuestionFirst: "Najpierw wpisz pytanie",
  editorCountOfLimit: "{count} z {limit}",
  editorWaitForTheUploadsToFinish: "Poczekaj, aż pliki się prześlą.",
  editorOpenThisPoll: "Uruchomić ankietę?",
  editorPeopleCanVoteAsSoonAsYou: "Ludzie mogą głosować, gdy tylko udostępnisz link. Po uruchomieniu nie można już zmienić opcji ani ustawień.",
  editorOpening: "Uruchamianie…",
  editorDeleteThisDraft: "Usunąć ten szkic?",
  editorTheDraftAndItsFilesWillBe: "Szkic i jego pliki zostaną usunięte.",
  editorShare: "Udostępnij…",
  editorYourPollIsOpen: "Ankieta jest uruchomiona",
  editorSendThisLinkToThePeopleYou: "Wyślij ten link osobom, które chcesz zapytać. Nie potrzebują konta.",
  editorVotingLink: "Link do głosowania",
  editorSeeResults: "Zobacz wyniki",
  editorPollOpenPairpoll: "Ankieta uruchomiona | Pairpoll",

  // pollStatus
  // Status badge on the polls list.
  pollStatusDraft: "Szkic",
  // Status badge on the polls list (voter cap reached).
  pollStatusFull: "Komplet",
  // Status badge on the polls list.
  pollStatusOpen: "Otwarta",
  // Status badge on the polls list.
  pollStatusClosed: "Zakończona",

  // results
  resultsYourPolls: "Twoje ankiety",
  resultsOverallRanking: "Ranking ogólny",
  resultsVoters: "Głosujący",
  // Screen reader label.
  resultsSharingAndActions: "Udostępnianie i działania",
  resultsExport: "Eksport",
  resultsEveryVoterWithTheirTopListAnd: "Wszyscy głosujący z listami najlepszych i ranking ogólny.",
  resultsClosePoll: "Zakończ ankietę",
  resultsDeletePoll: "Usuń ankietę",
  resultsItemNumber: "Opcja {number}",
  // Poll status badge.
  resultsClosed: "Zakończona",
  // Poll status badge (voter cap reached).
  resultsFull: "Komplet",
  // Poll status badge.
  resultsOpen: "Otwarta",
  resultsCountOfLimitVoters: "Głosujący: {count} z {limit}",
  resultsCountFinished: "Ukończone głosowania: {count}",
  resultsNoOneHasFinishedYetTheRanking: "Nikt jeszcze nie dokończył głosowania. Ranking pojawi się tutaj, gdy zrobi to pierwsza osoba.",
  resultsStartedStartedFinishedFinished: "Rozpoczęte głosowania: {started}, ukończone: {finished}",
  resultsNoOneHasStartedYetSendThe: "Nikt jeszcze nie zaczął. Wyślij link do głosowania, aby zebrać głosy.",
  resultsNoOneVoted: "Nikt nie zagłosował.",
  // Individual voter status badge.
  resultsFinished: "Gotowe",
  resultsPickNumberOfTotal: "Wybór {number} z {total}",
  resultsStartedTime: "Początek: {time}",
  // Screen reader label for a voter’s ranking.
  resultsNameSTopList: "Lista najlepszych: {name}",
  // Screen reader label for the Remove voter button.
  resultsRemoveName: "Usuń: {name}",
  // Remove-voter button.
  resultsRemove: "Usuń",
  resultsVotingLink: "Link do głosowania",
  resultsVotingIsClosedPeopleWhoOpenThe: "Głosowanie jest zakończone. Kto otworzy link, zobaczy informację, że ankieta jest zakończona.",
  resultsResultsPage: "Strona wyników",
  resultsAReadOnlyPageWithTheOverall: "Strona tylko do odczytu z rankingiem ogólnym. Zobaczy ją każdy, kto ma link.",
  resultsResultsPageLink: "Link do strony wyników",
  resultsShowVoterNames: "Pokaż imiona głosujących",
  resultsAddsEachFinishedVoterSNameAnd: "Dodaje imię i listę najlepszych każdej osoby, która dokończyła głosowanie.",
  resultsDownloadCSV: "Pobierz CSV",
  resultsDownloadJSON: "Pobierz JSON",
  // Confirmation dialog title when removing a voter.
  resultsRemoveName2: "Usunąć głosującego „{name}”?",
  resultsTheirTopListIsRemovedFromThe: "Lista najlepszych tej osoby zniknie z wyników. Jej miejsce nadal będzie się liczyć do limitu głosujących: {limit}.",
  resultsRemoveVoter: "Usuń głosującego",
  resultsNameRemoved: "Usunięto: {name}.",
  resultsResultsPageIsOn: "Strona wyników jest włączona.",
  resultsResultsPageIsOff: "Strona wyników jest wyłączona.",
  resultsCloseThisPoll: "Zakończyć tę ankietę?",
  resultsNoOneCanStartOrContinueVoting: "Nikt nie będzie mógł zacząć ani kontynuować głosowania. Wyniki pozostaną tutaj do usunięcia ankiety. Zakończenia nie można cofnąć.",
  resultsThePollIsClosed: "Ankieta jest zakończona.",
  resultsDeleteThisPoll: "Usunąć tę ankietę?",
  resultsThePollItsFilesAndAllVotes: "Ankieta, jej pliki i wszystkie głosy zostaną usunięte. Link do głosowania od razu przestanie działać.",

  // client
  clientPairpollCouldNotBeReachedCheckYour: "Nie można połączyć się z Pairpoll. Sprawdź połączenie z internetem i spróbuj ponownie.",
  clientSomethingWentWrongTryAgain: "Coś poszło nie tak. Spróbuj ponownie.",
  clientTheUploadWasStopped: "Przesyłanie zostało przerwane.",
  clientJustNow: "przed chwilą",
  clientCopy: "Kopiuj",
  clientCopied: "Skopiowano",
  clientCopiedToTheClipboard: "Skopiowano do schowka.",
  clientSelectAndCopy: "Zaznacz i skopiuj",
  clientCopyLink: "Kopiuj link",
  // Confirmation dialog label; word is the exact text the user must type.
  clientTypeWordToConfirm: "Wpisz {word}, aby potwierdzić",
  clientCancel: "Anuluj",

  // turnstile
  turnstileTheSecurityCheckDidNotLoadReload: "Weryfikacja bezpieczeństwa się nie wczytała. Odśwież stronę i spróbuj ponownie.",
  turnstileTheSecurityCheckFailedTryAgain: "Weryfikacja bezpieczeństwa się nie powiodła. Spróbuj ponownie.",

  // alternativePicture
  alternativePicturePaidPanel: "Płatny panel",
  alternativePictureYourAudience: "Twoi odbiorcy",
  alternativePictureUpTo6Designs: "Do 6 projektów",
  alternativePicture216ImagesOrVideos: "Od 2 do 16 obrazów lub filmów",
  alternativePictureWinRate0100: "Odsetek wygranych od 0 do 100",
  alternativePictureTopListsAddUp: "Suma punktów z list",
  alternativePictureRandomPairs: "Losowe pary",
  alternativePictureELORating: "Punktacja ELO",
  alternativePictureOneKnockoutPerVoter: "System pucharowy dla każdej osoby",
  alternativePictureTop13Or5: "Top 1, 3 lub 5",
  alternativePictureMultipleChoice: "Wielokrotny wybór",
  alternativePictureTwoAtATime: "Po dwie opcje",
  alternativePictureUXtweakFree: "UXtweak za darmo",
  alternativePicture2Images: "2 obrazy",
  alternativePicture3ResponsesPerStudy: "3 odpowiedzi na badanie",
  alternativePictureUpTo16ImagesOrVideos: "Do 16 obrazów lub filmów",
  alternativePictureUpTo200Voters: "Do 200 głosujących",

  // guidePicture
  guidePictureTooCloseToCall: "Za mała różnica",
  guidePictureStrongHint: "Mocna wskazówka",
  guidePicturePreTest: "Pretest",
  guidePictureLiveTest: "Test na platformie",
  guidePictureViewerPoll: "Ankieta wśród widzów",
  guidePictureYouTubeTest: "Test YouTube",
  guidePicturePreferenceTest: "Test preferencji",
  guidePictureWhatPeopleSay: "Co ludzie mówią",
  guidePictureABTest: "Test A/B",
  guidePictureWhatPeopleDo: "Co ludzie robią",
  // Label in the A/B test illustration.
  guidePictureClick: "Kliknięcie",
  // Label in the A/B test illustration.
  guidePictureSignUp: "Rejestracja",
  // Label in the A/B test illustration.
  guidePictureSale: "Sprzedaż",
  guidePicture10Pairs: "10 par",
  guidePictureRanking: "Ranking",
  guidePictureMaxDiff: "MaxDiff",
  // Label in the MaxDiff illustration.
  guidePictureBest: "Najlepsza",
  // Label in the MaxDiff illustration.
  guidePictureWorst: "Najgorsza",
  guidePicturePairwise: "Parami",

  // usePicture
  usePictureAssistant: "Asystent AI",
  usePictureUploadLink: "Link do przesyłania",
  // Rank label in the agent illustration.
  usePictureFirst: "Pierwsze",
  // Rank label in the agent illustration.
  usePictureSecond: "Drugie",
  // Rank label in the agent illustration.
  usePictureThird: "Trzecie",
  usePictureKnockout: "System pucharowy",
  usePicture16Items: "16 opcji",
  usePicture15PicksForTop1: "15 wyborów do top 1",
  usePictureEveryPair: "Wszystkie pary",
  usePicture120Picks: "120 wyborów",

  // pairDemo
  // Screen reader label for a sample image pick.
  pairDemoPickName: "Wybierz: {name}",
  // Text between the two sample options.
  pairDemoOr: "lub",
  pairDemoYourTop3: "Twoje top 3",
  pairDemoCreateYourOwnPoll: "Utwórz własną ankietę",
  pairDemoStartOver: "Zacznij od nowa",
  pairDemoSamplePicturesNothingYouPickIsSaved: "Przykładowe obrazy. Twoje wybory nie są zapisywane.",
  // Demo progress indicator after the final pick.
  pairDemoDone: "Gotowe",

  // voterApp
  voterAppPreviewVotesHereAreNotSaved: "Podgląd. Głosy nie są tu zapisywane.",
  voterAppBackToTheDraft: "Wróć do szkicu",
  voterAppVotingNeedsJavaScriptTurnItOnAnd: "Głosowanie wymaga JavaScriptu. Włącz go i odśwież stronę.",

  // voter
  voterThisPollIsnTOpenYet: "Głosowanie jeszcze się nie zaczęło",
  voterThePersonWhoMadeItHasnT: "Osoba, która utworzyła ankietę, jeszcze jej nie uruchomiła. Otwórz ten link później.",
  voterThisPollIsClosed: "Ta ankieta jest zakończona",
  voterVotingHasEndedSoNoMorePicks: "Głosowanie się skończyło, więc nie można już wybierać.",
  voterThisPollIsFull: "W tej ankiecie jest komplet",
  voterItHasReachedItsLimitOfVoters: "Ankieta osiągnęła limit głosujących, więc nikt więcej nie może zacząć.",
  voterThisPollHasEnded: "Ta ankieta wygasła",
  voterPollsAndTheirFilesAreDeleted30: "Ankiety i ich pliki są usuwane 30 dni po utworzeniu.",
  voterYourVoteWasRemoved: "Twój głos został usunięty",
  voterThePersonWhoMadeThisPollRemoved: "Usunęła go osoba, która utworzyła ankietę. W tej przeglądarce nie można zagłosować ponownie.",
  voterThisPollIsnTAvailable: "Ta ankieta jest niedostępna",
  voterItMayHaveBeenDeletedAskThe: "Mogła zostać usunięta. Zapytaj osobę, która przysłała link.",
  voterTapEachVideoToPlayItIt: "Dotknij każdego filmu, aby go odtworzyć. Odtworzy się raz, z dźwiękiem, bez pauzy i powtórki.",
  voterWhenBothHavePlayedPickTheOne: "Gdy oba się odtworzą, wybierz ten, który bardziej ci się podoba.",
  voterWatchBothAsMuchAsYouLike: "Obejrzyj oba filmy tyle razy, ile chcesz, a potem wybierz ten, który bardziej ci się podoba.",
  voterTapTheOneYouLikeMoreTo: "Dotknij obrazu, który bardziej ci się podoba. Jeśli chcesz się przyjrzeć, najpierw go powiększ.",
  voterAtTheEndYouLlSeeYour: "Na końcu zobaczysz swój wybór.",
  voterAtTheEndYouLlSeeYour2: "Na końcu zobaczysz swoje top {places}.",
  voterAllClearStart: "Jasne, zaczynam",
  voterYourName: "Twoje imię",
  voterInThePreviewAnyNameWorks: "W podglądzie możesz wpisać dowolne imię.",
  voterThePersonWhoMadeThisPollSees: "Osoba, która utworzyła ankietę, zobaczy twoje imię. Może też udostępnić je innym wraz z wynikami.",
  voterEnterYourNameToStart: "Wpisz imię, aby zacząć.",
  voterStarting: "Zaczynamy…",
  voterPairNumberOfTotal: "Para {number} z {total}",
  // Text between the two voting options.
  voterOr: "lub",
  // Screen reader prefix before a status message.
  voterPairNumberOfTotal2: "Para {number} z {total}. ",
  voterPicked: "Wybrano.",
  voterErrorYourPickWasnTSavedPick: "{error} Twój wybór nie został zapisany. Wybierz jeszcze raz.",
  voterViewLarger: "Powiększ",
  voterVideoNumber: "Film {number}",
  voterPickVideoNumber: "Wybierz film {number}",
  voterPlayVideoNumber: "Odtwórz film {number}",
  // Badge on a video that has finished playing.
  voterPlayed: "Obejrzany",
  voterPlayingVideoNumber: "Odtwarzanie: film {number}.",
  voterTapVideoNumberToPlayIt: "Dotknij filmu {number}, aby go odtworzyć.",
  voterLoading: "Wczytywanie…",
  voterKeepWatching: "Oglądaj dalej",
  voterThisVideoDidnTLoad: "Ten film się nie wczytał.",
  voterTryAgain: "Spróbuj ponownie",
  voterVideoNumberDidnTLoadTryAgain: "Film {number} się nie wczytał. Spróbuj ponownie.",
  voterBothPlayedPickTheOneYouLike: "Oba filmy obejrzane. Wybierz ten, który bardziej ci się podoba.",
  voterNowPlayVideoNumber: "Teraz odtwórz film {number}.",
  voterTapAVideoToPlayItEach: "Dotknij filmu, aby go odtworzyć. Każdy odtwarza się raz.",
  voterWatchBothThenPickTheOneYou: "Obejrzyj oba filmy, a potem wybierz ten, który bardziej ci się podoba.",
  voterTapTheOneYouLikeMore: "Dotknij obrazu, który bardziej ci się podoba.",
  // Screen reader announcement of a new pair.
  voterPairNumberOfTotal3: "Para {number} z {total}.",
  voterPickThisOne: "Wybierz ten",
  voterClose: "Zamknij",
  voterYourPick: "Twój wybór",
  voterYourTopCount: "Twoje top {count}",
  voterThisWasAPreviewNothingWasSaved: "To był podgląd. Nic nie zostało zapisane.",
  voterYouAlreadyVotedInThisPollThis: "Twój głos w tej ankiecie jest już zapisany. Oto twoja lista najlepszych.",
  voterYourPicksAreSavedYouCanClose: "Twoje wybory są zapisane. Możesz zamknąć tę stronę.",
  voterMakeYourOwnPoll: "Utwórz własną ankietę za darmo",
  voterStartAgain: "Zacznij od nowa",
  voterBackToTheDraft: "Wróć do szkicu",
  voterSendReport: "Wyślij zgłoszenie",
  voterReportThisPoll: "Zgłoś tę ankietę",
  voterTellUsWhatSWrongForExample: "Napisz, co jest nie tak: na przykład spam, obraźliwe treści albo cudza twórczość. Osoba, która utworzyła ankietę, nie widzi zgłoszeń.",
  voterWhatSWrong: "Co jest nie tak?",
  voterCancel: "Anuluj",
  voterSayBrieflyWhatSWrong: "Napisz krótko, co jest nie tak.",
  voterThanksForReporting: "Dziękujemy za zgłoszenie",
  voterWeLlReviewThisPoll: "Sprawdzimy tę ankietę.",
  // Page meta description.
  voterPickTheBetterOfTwoUntilYour: "Wybieraj lepszą z dwóch opcji, aż powstanie twoja lista najlepszych.",

  // app
  appPolls: "Ankiety",
  appAPIKeys: "Klucze API",
  appAccount: "Konto",
  // Screen reader label.
  appApp: "Aplikacja",
  appDocs: "Dokumentacja",

  // base
  baseAFreePollForImagesAndVideos: "Darmowa ankieta z obrazami lub filmami. Ranking powstaje z porównań w parach.",
  baseThePairpollLogoTwoCardsTheFront: "Logo Pairpoll i angielski napis „Images and videos, ranked head to head” obok dwóch obrazów: miasta nocą i rakiety, wybranej żółtym znacznikiem.",
  baseSkipToContent: "Przejdź do treści",
  aboutOrigin: "To osobisty projekt, który Vladimir Terekhov tworzy w {company}. Wyrósł z małego narzędzia, dzięki któremu kilka osób mogło wybrać najlepszą z dziewięciu reklam wideo.",
  aboutFreeAndPrivacy: "Z Pairpoll korzystasz za darmo, a {github}. Ankiety, pliki i głosy są usuwane 30 dni po utworzeniu ankiety. Jakie dane są przechowywane, wyjaśnia {privacy}.",
  aboutGithubLink: "kod jest na GitHub",
  aboutPrivacyLink: "informacja o prywatności",
  aboutOtherProjectDescriptions: "Vladimir Terekhov tworzy też {kira} (głosowe rozmowy rekrutacyjne z AI dla firm, które zatrudniają na dużą skalę), {viralix} (marketplace z reklamami wideo z AI) i {milltrue} (oprogramowanie do obsługi zleceń od zamówienia do produkcji dla firm wytwarzających na zamówienie).",
  aboutContactDetails: "Pytania lub ankieta, która łamie zasady: {email}. Każda ankieta ma też link „Zgłoś tę ankietę”.",
  feedbackEmailInstructions: "Napisz na adres {email}. Jeśli zgłaszasz problem, opisz krok po kroku, co robisz i co się wtedy dzieje. Jeśli masz link do głosowania, dołącz go.",
  feedbackGithubInstructions: "{issue}. Potrzebne jest konto GitHub. Zgłoszenia są publiczne, więc nie podawaj w nich prywatnych linków do głosowania.",
  feedbackGithubLink: "Zadaj pytanie lub zgłoś problem na GitHub",
  // Subject of the email opened from Feedback.
  feedbackEmailSubject: "Opinia o Pairpoll",
  homeMcpInstructions: "Dodaj {endpoint} w Claude lub ChatGPT jako własny konektor i zaloguj się. Claude Code, Codex i Cursor łączą się za pomocą klucza API. Pliki dodajesz w przeglądarce, na stronie, do której link poda ci asystent.",
  homeCliInstructions: "Polecenie {command} tworzy ankietę z folderu plików w jednym kroku.",
  homeApiInstructions: "Endpointy REST pod adresem {endpoint}, z kluczem API, który utworzysz na swoim koncie.",
  homeFreeAndAbout: "Z Pairpoll korzystasz za darmo, a {github}. Ankiety, pliki i głosy są usuwane 30 dni po utworzeniu ankiety. {about}",
  homeGithubLink: "kod jest na GitHub",
  // Confirmation screen; email is the email address, filled by the browser.
  signinSentEmail: "Link do logowania jest już w drodze na adres {email}. Działa raz i wygasa po 15 minutach.",
  deviceApproveExplanation: "Sprawdź, czy ten kod jest taki sam jak w terminalu. Po zatwierdzeniu CLI będzie działać jako {email}: tworzyć, uruchamiać, kończyć i usuwać ankiety, odczytywać wyniki i usuwać głosujących.",
  deviceRevokeExplanation: "CLI ma teraz własny klucz o nazwie „Pairpoll CLI”. Znajdziesz go na stronie {keys} i w każdej chwili możesz go tam unieważnić.",
  deviceKeysLink: "Klucze API",
  keysIntro: "Dzięki kluczowi skrypt, {cli} lub {agent} może w twoim imieniu tworzyć ankiety i odczytywać wyniki. Może to zrobić każdy, kto ma klucz, więc nikomu go nie pokazuj.",
  keysAgentLink: "agent AI",
  consentExplanation: "Pairpoll używa plików cookie Google Analytics, żeby sprawdzać, które strony są odwiedzane, ale tylko za twoją zgodą. Szczegóły znajdziesz na {privacy}.",
  consentPrivacyLink: "stronie o prywatności",
  consentReject: "Odrzuć",
  consentAccept: "Akceptuj",
  footerTagline: "Darmowa ankieta z obrazami lub filmami. Ranking powstaje z porównań w parach. {github}.",
  footerGithubLink: "Open source",
  footerAttribution: "Tworzy Vladimir Terekhov w {company}.",
  // Footer attribution; brand is the Pairpoll logo.
  voterMadeWith: "Utworzono w {brand}",
  guideUpdatedDate: "Zaktualizowano: {date}",
  alternativeComparisonTitle: "{tool} i Pairpoll: porównanie",
  alternativeFactsChecked: "Informacje o {tool} sprawdzono {date} na stronach {tool}. Plany się zmieniają, więc przed decyzją zajrzyj do źródła.",
  pairDemoPickNumberOfTotal: "Wybór {number} z {total}",
  // Link to a factual source in a comparison table.
  alternativeSource: "Źródło",
  // Screen reader suffix to the Source link.
  alternativeSourceDetail: ": {tool}, {topic}",

  // REST errors shown in the browser. APIs still return their original English text.
  apiErrorAccountNotFound: "Nie znaleziono tego konta.",
  apiErrorAuthenticationRequired: "Zaloguj się lub użyj klucza API.",
  apiErrorDeviceLimit: "Spróbuj zacząć ponownie później.",
  apiErrorEmptyUpload: "Wyślij jeden plik w treści żądania.",
  apiErrorInternalError: "Coś poszło nie tak. Spróbuj ponownie.",
  apiErrorInvalidDeviceCode: "Ten kod jest nieprawidłowy, wygasł albo został już użyty.",
  apiErrorInvalidEvent: "Wyślij zdarzenie odtwarzania lub głosu dla bieżącej pary.",
  apiErrorInvalidFormat: "Wybierz json lub csv.",
  apiErrorInvalidItemOrder: "Wyślij każdą opcję raz, w nowej kolejności.",
  apiErrorInvalidJson: "Wyślij obiekt JSON.",
  apiErrorInvalidKind1: "Wybierz obrazy lub filmy.",
  apiErrorInvalidKind2: "Rodzaj opcji ustala się przy tworzeniu ankiety.",
  apiErrorInvalidLink: "Ten link do logowania jest nieprawidłowy lub wygasł.",
  apiErrorInvalidOffset: "Podaj przesunięcie (offset) równe co najmniej 0.",
  apiErrorInvalidOrigin: "Wyślij to żądanie z tego samego źródła (ten sam protokół, host i port).",
  apiErrorInvalidPlaysOnce: "Jednokrotne odtwarzanie jest dostępne tylko dla filmów.",
  apiErrorInvalidSettings: "Wyślij ustawienia ankiety.",
  apiErrorInvalidSharing: "Wybierz, czy udostępnić wyniki i imiona głosujących.",
  apiErrorInvalidText1: "Wpisz pytanie.",
  apiErrorInvalidText2: "Wpisz pytanie, od 1 do 200 znaków.",
  apiErrorInvalidText3: "Wpisz swoje imię.",
  apiErrorInvalidText4: "Wpisz swoje imię, od 1 do 60 znaków.",
  apiErrorInvalidText5: "Napisz, dlaczego zgłaszasz tę ankietę.",
  apiErrorInvalidText6: "Napisz, dlaczego zgłaszasz tę ankietę, od 1 do 500 znaków.",
  apiErrorInvalidTopSize: "Wybierz top 1, 3 lub 5.",
  apiErrorInvalidVoterCap: "Wybierz limit głosujących od 1 do 200.",
  apiErrorItemLimit: "Ankieta mieści maksymalnie 16 opcji.",
  apiErrorItemNotFound: "Nie znaleziono tej opcji.",
  apiErrorItemsNotReady: "Zanim uruchomisz ankietę, dodaj co najmniej dwie opcje i poczekaj, aż pliki się prześlą.",
  apiErrorJoinLimit: "Spróbuj dołączyć ponownie później.",
  apiErrorKeyNotFound: "Nie znaleziono tego klucza.",
  apiErrorLengthRequired: "Wyślij plik z nagłówkiem Content-Length.",
  apiErrorMediaCopyTimeout: "Kopiowanie plików trwało zbyt długo. Spróbuj ponownie.",
  apiErrorMediaMissing: "Nie udało się skopiować jednego z plików źródłowych.",
  apiErrorMediaNotFound: "Nie znaleziono tego pliku.",
  apiErrorMediaSaveFailed: "Nie udało się zapisać pliku. Prześlij go ponownie.",
  apiErrorMethodNotAllowed: "Użyj {methods}.",
  apiErrorNotFound: "Nie znaleziono tego endpointu.",
  apiErrorOauthGrantNotFound: "Nie znaleziono tej połączonej aplikacji.",
  apiErrorOwnerRequired: "Wymagany jest dostęp właściciela.",
  apiErrorPollChanged1: "Ankieta się zmieniła. Wczytaj ją ponownie i spróbuj jeszcze raz.",
  apiErrorPollChanged2: "Opcje się zmieniły. Wczytaj ankietę ponownie i spróbuj jeszcze raz.",
  apiErrorPollChanged3: "Ankieta zmieniła się w trakcie przesyłania.",
  apiErrorPollChanged4: "Ankieta źródłowa się zmieniła. Wczytaj ją ponownie i spróbuj jeszcze raz.",
  apiErrorPollClosed1: "Ta ankieta jest zakończona.",
  apiErrorPollClosed2: "Zakończonej ankiety nie można uruchomić ponownie.",
  apiErrorPollExpired: "Ta ankieta wygasła.",
  apiErrorPollFrozen: "Po uruchomieniu ankiety nie można zmieniać opcji ani ustawień.",
  apiErrorPollFull: "Ta ankieta osiągnęła limit głosujących.",
  apiErrorPollLimit: "Masz już maksymalną liczbę ankiet.",
  apiErrorPollNotFound: "Nie znaleziono tej ankiety.",
  apiErrorPollNotOpen1: "Ta ankieta nie jest jeszcze uruchomiona.",
  apiErrorPollNotOpen2: "Uruchom ankietę, zanim ją zakończysz.",
  apiErrorPollNotOpen3: "Uruchom ankietę, zanim udostępnisz wyniki.",
  apiErrorPosterExists1: "Ta opcja ma już obraz podglądu.",
  apiErrorPosterExists2: "Obraz podglądu tej opcji jest już przesłany lub trwa jego przesyłanie.",
  apiErrorPosterNotAllowed: "Obraz podglądu mogą mieć tylko filmy.",
  apiErrorRequestTooLarge: "Wyślij treść JSON nie większą niż 64 KB.",
  apiErrorRunDeleted: "Ten głos usunęła osoba, która utworzyła ankietę.",
  apiErrorRunNotFound1: "W tej przeglądarce nie rozpoczęto głosowania.",
  apiErrorRunNotFound2: "Nie znaleziono tego głosującego.",
  apiErrorSessionRequired: "Zaloguj się w przeglądarce.",
  apiErrorStorageFull: "W Pairpoll skończyło się teraz miejsce na pliki. Spróbuj ponownie za dzień lub dwa.",
  apiErrorTooManyReports: "Spróbuj wysłać zgłoszenie później.",
  apiErrorTurnstileFailed: "Weryfikacja się nie powiodła. Spróbuj ponownie.",
  apiErrorUnsupportedMedia1: "Prześlij obraz JPEG, PNG, WebP lub GIF.",
  apiErrorUnsupportedMedia2: "Prześlij film MP4 lub WebM.",
  apiErrorUploadLimit: "Osiągnięto dzisiejszy limit przesyłania.",
  apiErrorUploadSizeMismatch: "Rozmiar pliku nie zgadza się z nagłówkiem Content-Length.",
  apiErrorUploadTooLarge1: "Pliki tego typu mogą mieć do 10 MB.",
  apiErrorUploadTooLarge2: "Pliki tego typu mogą mieć do 30 MB.",
  apiErrorVoterCookieRequired: "Otwórz link do głosowania w tej przeglądarce, aby zacząć.",
  apiErrorVoterStateConflict1: "Bieżąca para się zmieniła.",
  apiErrorVoterStateConflict2: "Wybierz film z bieżącej pary.",
  apiErrorVoterStateConflict3: "Wybierz opcję z bieżącej pary.",
  apiErrorVoterStateConflict4: "Obejrzyj do końca oba filmy, zanim zagłosujesz.",

  // Counted labels. Use each language’s grammatical forms.
  countImages: {"one": "{count} obraz", "few": "{count} obrazy", "many": "{count} obrazów", "other": "{count} obrazu"},
  countVideos: {"one": "{count} film", "few": "{count} filmy", "many": "{count} filmów", "other": "{count} filmu"},
  // Time until this poll is automatically deleted.
  countDeletedInDays: {"one": "Usunięcie za {count} dzień", "few": "Usunięcie za {count} dni", "many": "Usunięcie za {count} dni", "other": "Usunięcie za {count} dnia"},
  countPoints: {"one": "{count} punkt", "few": "{count} punkty", "many": "{count} punktów", "other": "{count} punktu"},
  countFirstPlaces: {"one": "{count} pierwsze miejsce", "few": "{count} pierwsze miejsca", "many": "{count} pierwszych miejsc", "other": "{count} pierwszego miejsca"},
  countFinishedVoters: {"one": "Uwzględniono {count} osobę, która dokończyła głosowanie", "few": "Uwzględniono {count} osoby, które dokończyły głosowanie", "many": "Uwzględniono {count} osób, które dokończyły głosowanie", "other": "Uwzględniono {count} osoby, które dokończyły głosowanie"},
  countVotersFinished: {"one": "{count} osoba dokończyła głosowanie", "few": "{count} osoby dokończyły głosowanie", "many": "{count} osób dokończyło głosowanie", "other": "{count} osoby dokończyło głosowanie"},
  // Screen reader announcement on a live results update.
  countMoreVotersFinished: {"one": "Głosowanie dokończyła jeszcze {count} osoba.", "few": "Głosowanie dokończyły jeszcze {count} osoby.", "many": "Głosowanie dokończyło jeszcze {count} osób.", "other": "Głosowanie dokończyło jeszcze {count} osoby."},
  // Screen reader announcement when files are added.
  countFilesAdded: {"one": "Dodano {count} plik.", "few": "Dodano {count} pliki.", "many": "Dodano {count} plików.", "other": "Dodano {count} pliku."},
  guidePictureWinsCount: {"one": "{count} wygrana", "few": "{count} wygrane", "many": "{count} wygranych", "other": "{count} wygranej"},
  voterImagePairs: {"one": "Zobaczysz {count} parę obrazów.", "few": "Zobaczysz {count} pary obrazów, jedną po drugiej.", "many": "Zobaczysz {count} par obrazów, jedną po drugiej.", "other": "Zobaczysz {count} pary obrazów, jedną po drugiej."},
  voterVideoPairs: {"one": "Zobaczysz {count} parę filmów.", "few": "Zobaczysz {count} pary filmów, jedną po drugiej.", "many": "Zobaczysz {count} par filmów, jedną po drugiej.", "other": "Zobaczysz {count} pary filmów, jedną po drugiej."},
  editorAddImages: {"one": "Dodaj jeszcze co najmniej {count} obraz, aby uruchomić ankietę.", "few": "Dodaj jeszcze co najmniej {count} obrazy, aby uruchomić ankietę.", "many": "Dodaj jeszcze co najmniej {count} obrazów, aby uruchomić ankietę.", "other": "Dodaj jeszcze co najmniej {count} obrazu, aby uruchomić ankietę."},
  editorAddVideos: {"one": "Dodaj jeszcze co najmniej {count} film, aby uruchomić ankietę.", "few": "Dodaj jeszcze co najmniej {count} filmy, aby uruchomić ankietę.", "many": "Dodaj jeszcze co najmniej {count} filmów, aby uruchomić ankietę.", "other": "Dodaj jeszcze co najmniej {count} filmu, aby uruchomić ankietę."},
  sharedResultsSinglePoint: "Za każde pierwsze miejsce na liście głosującego opcja dostaje 1 punkt.",
  sharedResultsTopPoints: "Punkty daje top {count} każdego głosującego: za pierwsze miejsce {count}, za każde następne o jeden mniej.",
  guidePictureOptionLetter: "Opcja {letter}",
  editorWrongImage: "To jest obraz. W tej ankiecie porównuje się filmy.",
  editorWrongVideo: "To jest film. W tej ankiecie porównuje się obrazy.",
  editorImageType: "Ten typ pliku nie jest obsługiwany. Użyj JPEG, PNG, WebP lub GIF.",
  editorVideoType: "Ten typ pliku nie jest obsługiwany. Użyj MP4 lub WebM.",
  editorImageSize: "Ten plik ma {size}. Obrazy mogą mieć do {limit} MB.",
  editorVideoSize: "Ten plik ma {size}. Filmy mogą mieć do {limit} MB.",
  editorImageLimit: "Ankieta mieści maksymalnie {limit} obrazów.",
  editorVideoLimit: "Ankieta mieści maksymalnie {limit} filmów.",
  editorMaximumImages: "Limit obrazów w tej ankiecie osiągnięty: {limit}",
  editorMaximumVideos: "Limit filmów w tej ankiecie osiągnięty: {limit}",
  editorDropVideosHere: "Upuść filmy tutaj",
  editorImageHint: "JPEG, PNG, WebP lub GIF, do {size} MB każdy. Od 2 do {limit} obrazów.",
  editorVideoHint: "MP4 lub WebM, do {size} MB każdy. Od 2 do {limit} filmów.",
  // Screen reader label for the left image pick button.
  voterPickFirstImage: "Wybierz pierwszy obraz",
  // Screen reader label for the right image pick button.
  voterPickSecondImage: "Wybierz drugi obraz",
  // Screen reader label for enlarging the left image.
  voterZoomFirstImage: "Powiększ pierwszy obraz",
  // Screen reader label for enlarging the right image.
  voterZoomSecondImage: "Powiększ drugi obraz",
  // Accessible name of the enlarged first image dialog.
  voterFirstImage: "Pierwszy obraz",
  // Accessible name of the enlarged second image dialog.
  voterSecondImage: "Drugi obraz",
  voterTopListTitle: "Twoja lista najlepszych | Pairpoll",
  // Screen reader suffix to the ranking position.
  voterVideoPlace: ": film {number} na twojej liście",
  // Screen reader suffix to the ranking position.
  voterImagePlace: ": obraz {number} na twojej liście",
  // Keyboard help below an image pair; left and right are rendered as keycaps.
  voterKeyboardInstructions: "Kliknij obraz, który bardziej ci się podoba, lub naciśnij {left} albo {right}",
  demoItemSunriseHike: "Wędrówka o świcie",
  demoItemRamenAtHome: "Ramen w domu",
  demoItemRocketLaunch: "Start rakiety",
  demoItemPlantCare: "Pielęgnacja roślin",
  demoItemBikeRepair: "Naprawa roweru",
  demoItemCityAtNight: "Miasto nocą",
  demoItemAdCanCloseUp: "Puszka z bliska",
  demoItemAdBoldHeadline: "Mocny nagłówek",
  demoItemAdNewBadge: "Znaczek „Nowość”",
  demoItemAdOnTheBeach: "Na plaży",
  demoItemLogoLeafMark: "Znak z liściem",
  demoItemLogoMonogram: "Monogram",
  demoItemLogoRoundBadge: "Okrągły znak",
  demoItemLogoWordmark: "Sam napis",
  demoItemDesignSplitHero: "Podział na pół",
  demoItemDesignBigPhoto: "Duże zdjęcie",
  demoItemDesignCardGrid: "Siatka kart",
  demoItemDesignCentered: "Układ wyśrodkowany",
  demoItemPhotoWideLake: "Szeroki kadr jeziora",
  demoItemPhotoBoatCloseUp: "Łódka z bliska",
  demoItemPhotoGoldenHour: "Złota godzina",
  demoItemPhotoFromTheDock: "Widok z pomostu",
  demoItemProductWhiteBackground: "Białe tło",
  demoItemProductOnADesk: "Na biurku",
  demoItemProductWithCoffee: "Z kawą",
  demoItemProductFromAbove: "Widok z góry",
  demoItemCutProblemFirst: "Najpierw problem",
  demoItemCutProductFirst: "Najpierw produkt",
  demoItemCutFaceFirst: "Najpierw twarz",
  demoItemCutResultFirst: "Najpierw efekt",
  demoItemAppCaptionAbove: "Podpis nad telefonem",
  demoItemAppOneBigFeature: "Wyeksponowana funkcja",
  demoItemAppDarkVersion: "Wersja ciemna",
  demoItemAppPlainScreen: "Sam ekran",
  demoQuestionWhichThumbnailWouldYouClick: "Która miniatura zachęca do kliknięcia?",
  demoQuestionWhichAdWouldMakeYouStopScrolling: "Przy której reklamie przestaniesz przewijać?",
  demoQuestionWhichLogoSuitsAGardenShop: "Które logo pasuje do sklepu ogrodniczego?",
  demoQuestionWhichPageWouldYouKeepReading: "Która strona zachęca do dalszego czytania?",
  demoQuestionWhichPhotoShouldGoOnTheWall: "Które zdjęcie powiesić na ścianie?",
  demoQuestionWhichPhotoWouldMakeYouOpenTheListing: "Które zdjęcie zachęca do otwarcia oferty?",
  demoQuestionWhichOpeningMakesYouWantToKeepWatching: "Który początek zachęca do dalszego oglądania?",
  demoQuestionWhichFirstScreenshotMakesYouWantTheApp: "Który zrzut ekranu zachęca do wypróbowania aplikacji?",
  clientKilobytes: "{size} KB",
  clientMegabytes: "{size} MB",

  // Language choice. In each file these name that file's own language.
  languageSuggestion: "Pairpoll jest dostępny po polsku.",
  // Button.
  languageSuggestionAction: "Zobacz po polsku",
  // Screen reader label of the button that closes the suggestion.
  languageSuggestionDismiss: "Zamknij",
  // Screen reader label and small heading of the language menu.
  languageMenuLabel: "Język",
} satisfies Messages;

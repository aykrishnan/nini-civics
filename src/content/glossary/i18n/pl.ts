import type { GlossaryLocale } from "../terms";

// Polish draft translation of the N-400 glossary, pending native-speaker
// review. English quotes from the Oath stay in English, because that is what
// the officer will say.
export const pl: GlossaryLocale = {
  status: "machine-draft",
  groups: {
    oath: "Przysięga wierności",
    security: "Państwo i bezpieczeństwo",
    conduct: "Postępowanie i przestępstwa",
    immigration: "Historia imigracyjna",
    military: "Służba wojskowa",
  },
  terms: {
    allegiance: {
      meaning: "Wierność wobec państwa. W Przysiędze wierności nowi obywatele obiecują lojalność wobec Stanów Zjednoczonych i ich Konstytucji.",
      example: "\"I will bear true faith and allegiance to the same\" oznacza „będę naprawdę wierny/wierna Konstytucji i prawu Stanów Zjednoczonych”.",
    },
    renounce: {
      meaning: "Formalnie z czegoś zrezygnować. W Przysiędze wyrzekasz się (renounce) wierności wobec każdego obcego władcy lub państwa, któremu byłeś/byłaś wcześniej wierny/wierna.",
      example: "\"I absolutely and entirely renounce and abjure all allegiance... to any foreign prince, potentate, state, or sovereignty\" oznacza, że nie jesteś już winien/winna wierności rządowi swojego dawnego kraju.",
    },
    "title-of-nobility": {
      meaning: "Szczególny tytuł przekazywany w rodzinie z pokolenia na pokolenie, np. książę, hrabia, markiz lub baron. W Stanach Zjednoczonych nie ma szlachty, więc nowi obywatele muszą zrzec się takiego tytułu.",
      example: "Jeśli ktoś odziedziczył w swoim kraju tytuł „hrabiego”, zrzeka się go, gdy zostaje obywatelem USA. Stopień naukowy ani tytuł zawodowy, np. „doktor”, nie jest tytułem szlacheckim.",
    },
    "bear-arms": {
      meaning: "\"Bear arms\" oznacza noszenie broni i walkę w wojsku USA. \"Noncombatant service\" (służba niebojowa) oznacza pomaganie wojsku bez udziału w walce, np. jako sanitariusz. \"Work of national importance under civilian direction\" oznacza ważną pracę niewojskową dla kraju pod kierownictwem cywilnym.",
      example: "Przysięga pyta, czy zrobisz te rzeczy, „gdy wymaga tego prawo” (when required by the law). Niektóre osoby mogą złożyć zmienioną przysięgę z powodów religijnych lub głębokich przekonań moralnych. Jeśli to może dotyczyć ciebie, zapytaj prawnika.",
    },
    overthrow: {
      meaning: "Odsunięcie rządu od władzy siłą, a nie w drodze wyborów lub zgodnie z prawem. \"Advocate\" oznacza publiczne popieranie lub zachęcanie do czegoś.",
      example: "Planowanie lub nawoływanie do zbrojnego ataku w celu przejęcia władzy to nawoływanie do obalenia rządu. Odwołanie przywódcy w wyborach albo pokojowy protest przeciwko jakiejś polityce nim nie jest.",
    },
    sabotage: {
      meaning: "Celowe uszkadzanie lub niszczenie mienia, sprzętu lub systemów w celu osłabienia rządu, wojska lub organizacji.",
      example: "Potajemne uszkodzenie elektrowni lub przecięcie wojskowych linii łączności w celu wyrządzenia szkody to sabotaż.",
    },
    "terrorist-organization": {
      meaning: "Grupa, która stosuje przemoc lub groźby wobec zwykłych ludzi, aby ich zastraszyć lub zmusić rząd do jakiegoś działania. Formularz N-400 pyta, czy kiedykolwiek byłeś/byłaś członkiem takiej grupy lub w jakikolwiek sposób jej pomagałeś/pomagałaś.",
      example: "Zamach bombowy na targowisku w celu wywarcia nacisku na rząd to terroryzm. Przekazanie takiej grupie pieniędzy, zaopatrzenia lub miejsca do zamieszkania może zostać uznane za „wsparcie” (support), nawet jeśli nie brałeś/brałaś udziału w przemocy.",
    },
    "totalitarian-party": {
      meaning: "Partia totalitarna to partia polityczna, która kontroluje każdą dziedzinę życia w kraju i nie dopuszcza żadnej opozycji. Przykładem jest partia komunistyczna. Formularz N-400 pyta, czy kiedykolwiek byłeś/byłaś członkiem takiej partii lub byłeś/byłaś z nią związany/związana.",
      example: "W niektórych krajach członkostwo w partii rządzącej było wymagane, aby dostać pewne stanowiska lub dostać się do niektórych szkół. Mimo to musisz odpowiedzieć zgodnie z prawdą; zapytaj prawnika, jak twoja sytuacja zostanie oceniona.",
    },
    genocide: {
      meaning: "Działania mające na celu zniszczenie, w całości lub w części, grupy narodowej, etnicznej, rasowej lub religijnej, np. zabijanie jej członków lub wyrządzanie im poważnej krzywdy z powodu tego, kim są.",
      example: "Holokaust, w którym nazistowskie Niemcy zamordowały około sześciu milionów Żydów, oraz zabijanie Tutsi w Rwandzie w 1994 roku są uznane za ludobójstwa.",
    },
    torture: {
      meaning: "Celowe zadawanie komuś silnego bólu fizycznego lub psychicznego, zwykle przez osobę działającą w imieniu rządu lub grupy zbrojnej, aby go ukarać, zastraszyć lub uzyskać od niego informacje.",
      example: "Bicie więźnia w celu wymuszenia przyznania się do winy to tortury.",
    },
    persecution: {
      meaning: "Poważne krzywdzenie lub karanie ludzi z powodu ich rasy, religii, narodowości, przynależności do określonej grupy społecznej lub poglądów politycznych. Formularz N-400 pyta, czy kiedykolwiek brałeś/brałaś udział w prześladowaniu innych.",
      example: "Aresztowanie i bicie ludzi dlatego, że należą do religijnej mniejszości, to prześladowanie.",
    },
    "armed-group": {
      meaning: "Grupy zbrojne, które nie są oficjalną armią państwa. Milicja lub straż obywatelska składa się z uzbrojonych cywilów; grupa paramilitarna jest zorganizowana jak wojsko; partyzanci, rebelianci i powstańcy walczą przeciwko rządowi.",
      example: "Uzbrojona osiedlowa „samoobrona” albo siły rebelianckie walczące z rządem byłyby takimi grupami. Formularz N-400 pyta, czy kiedykolwiek należałeś/należałaś do takiej grupy lub jej pomagałeś/pomagałaś, w jakiejkolwiek roli, nawet jako kucharz lub strażnik.",
    },
    "child-soldier": {
      meaning: "Wcielanie dziecka poniżej 15 roku życia do grupy zbrojnej lub wykorzystywanie dziecka do walki albo pomocy w walce (np. jako posłańca, strażnika lub szpiega).",
      example: "Grupa zbrojna, która zabiera z wioski 13-latków, aby nosili zaopatrzenie dla bojowników, wykorzystuje dzieci-żołnierzy.",
    },
    "arrested-cited-detained": {
      meaning: "Arrested (aresztowany): zatrzymany przez policję. Cited (ukarany mandatem/wezwany): otrzymał mandat lub pisemne wezwanie do sądu. Detained (zatrzymany): przetrzymywany przez policję lub urzędników, nawet krótko i nawet bez postawienia zarzutów.",
      example: "Mandat za jazdę bez prawa jazdy to citation. Formularz N-400 pyta o takie zdarzenia, nawet jeśli wpis został utajniony, usunięty lub zatarty, i nawet jeśli wydarzyło się to w innym kraju. Jeśli nie wiesz, czy coś wpisać, zapytaj prawnika.",
    },
    "habitual-drunkard": {
      meaning: "Osoba, która regularnie pije tak dużo alkoholu, że często jest pijana, na tyle często, że stało się to stałym elementem jej życia.",
      example: "Kieliszek wina do obiadu nie czyni nikogo nałogowym pijakiem. Bycie pijanym przez większość dni przez lata już tak.",
    },
    prostitution: {
      meaning: "Uprawianie seksu w zamian za pieniądze lub inną zapłatę. Formularz N-400 pyta też o \"procuring\" (stręczycielstwo): wyszukiwanie lub organizowanie osób do prostytucji albo czerpanie z niej pieniędzy.",
      example: "Prowadzenie działalności, która organizuje klientom płatny seks, to stręczycielstwo.",
    },
    "controlled-substance": {
      meaning: "Narkotyk lub substancja chemiczna, której produkcję, posiadanie lub sprzedaż reguluje amerykańskie prawo federalne, np. kokaina, heroina, metamfetamina oraz wiele leków na receptę używanych bez recepty. Marihuana nadal jest substancją kontrolowaną w świetle prawa federalnego, nawet w stanach, w których jest legalna.",
      example: "Legalny zakup marihuany w sklepie w twoim stanie nadal może mieć znaczenie w sprawach imigracyjnych, ponieważ imigracja podlega prawu federalnemu. Jeśli to cię dotyczy, zapytaj prawnika przed rozmową.",
    },
    smuggling: {
      meaning: "Potajemne przewożenie towarów lub ludzi przez granicę wbrew prawu. Formularz N-400 pyta, czy kiedykolwiek pomogłeś/pomogłaś komuś nielegalnie wjechać lub próbować wjechać do USA.",
      example: "Przewiezienie kogoś przez granicę w ukryciu w samochodzie albo zapłacenie przemytnikowi za sprowadzenie krewnego może się liczyć. Jeśli coś takiego się wydarzyło, nawet dawno temu, zapytaj prawnika.",
    },
    polygamy: {
      meaning: "Pozostawanie w związku małżeńskim z więcej niż jedną osobą w tym samym czasie.",
      example: "Mężczyzna, który ma jednocześnie dwie prawnie poślubione żony, nawet w kraju, w którym jest to dozwolone, praktykuje poligamię.",
    },
    "false-claim-citizenship": {
      meaning: "Powiedzenie, napisanie lub zaznaczenie w formularzu, że jesteś obywatelem USA, gdy nim nie byłeś/byłaś. Formularz N-400 pyta też, czy kiedykolwiek zarejestrowałeś/zarejestrowałaś się do głosowania lub głosowałeś/głosowałaś w wyborach w USA.",
      example: "Zaznaczenie „obywatel USA” w formularzu o pracę lub w formularzu rejestracji wyborców, zanim zostałeś/zostałaś obywatelem, liczy się. To może być poważne; jeśli tak się stało, porozmawiaj z prawnikiem przed złożeniem wniosku.",
    },
    removal: {
      meaning: "Removal (wydalenie, nazywane też deportacją) to formalne odesłanie kogoś z kraju przez rząd USA. \"Removal proceedings\" (postępowanie w sprawie wydalenia) to sprawa w sądzie imigracyjnym o to, czy dana osoba może pozostać.",
      example: "Jeśli kiedykolwiek otrzymałeś/otrzymałaś wezwanie do stawienia się w sądzie imigracyjnym (Notice to Appear), byłeś/byłaś w postępowaniu w sprawie wydalenia, nawet jeśli sprawa zakończyła się na twoją korzyść.",
    },
    "good-moral-character": {
      meaning: "Wymóg prawny dla uzyskania obywatelstwa: w wymaganym okresie przed złożeniem wniosku (zwykle ostatnie 5 lat albo 3 lata w przypadku małżeństwa z obywatelem USA) i aż do ceremonii przysięgi musisz zachowywać się tak, jak prawo oczekuje od odpowiedzialnego członka społeczności. Wiele pytań „Czy kiedykolwiek” to sprawdza.",
      example: "Płacenie podatków, utrzymywanie dzieci i przestrzeganie prawa pomagają wykazać dobry charakter moralny. Okłamanie urzędnika może działać na twoją niekorzyść, co jest kolejnym powodem, by zawsze mówić prawdę.",
    },
    "selective-service": {
      meaning: "Amerykański system prowadzący listę mężczyzn, którzy mogliby zostać powołani do wojska, gdyby Kongres przywrócił pobór. Większość mężczyzn mieszkających w USA, w tym posiadacze zielonej karty, musi się zarejestrować w wieku od 18 do 25 lat.",
      example: "Mężczyzna, który przeprowadził się do USA w wieku 20 lat z zieloną kartą, z reguły musiał się zarejestrować. Formularz N-400 pyta, czy to zrobiłeś. Jeśli masz ponad 26 lat i nigdy się nie zarejestrowałeś, zapytaj prawnika.",
    },
    desert: {
      meaning: "Opuszczenie służby wojskowej bez pozwolenia i bez zamiaru powrotu.",
      example: "Żołnierz, który w czasie wojny opuszcza bazę i nigdy nie wraca, zdezerterował. (Angielskie słowo pisze się tak samo jak \"desert\", czyli pustynia, ale oznacza porzucenie.)",
    },
  },
};

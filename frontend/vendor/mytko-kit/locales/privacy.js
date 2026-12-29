// The privacy policy of Mytko Factory and mytko.dev (0.22.0): one text for both services, in Polish (binding),
// Ukrainian and English, as data. js/privacy.js makes HTML of it (privacyHtml, privacyDocument) and
// tools/build-privacy.mjs the static pages in privacy/dist/. Source: the owner's drafts POLITYKA-{PL,UK,EN}-szkic.md;
// version 1.1 (0.24.0): their changes POLITYKA-1.1-ZMIANY.md (Stripe, the terms of service, one free project);
// version 1.2 (0.27.0): POLITYKA-1.2-ZMIANY.md (the import of the client's own Instagram or Facebook data export into
// the brief); version 1.3 (0.29.0): POLITYKA-1.3-ZMIANY.md (the brief sent without an account, its project waiting 3
// days to be assigned to an account); version 1.4 (0.30.0): POLITYKA-1.4-ZMIANY.md (the visit statistics of the
// clients' websites, Mytko Factory Analytics, and their Google Search Console data); version 1.5 (0.31.0):
// POLITYKA-1.5-ZMIANY.md (the basic statistics of the clients' websites, the map on the website with its address looked
// up in OpenStreetMap, external content on the clients' websites, the order record); version 1.6 (0.35.0):
// POLITYKA-1.6-ZMIANY.md (the new mytko.dev: its contact form, the confirmation e-mail, discount codes, browser storage);
// version 1.7 (0.37.0): POLITYKA-1.7-ZMIANY.md (mytko.dev: the "Sprawdź swoją stronę" website check and the new visit
// counters in 3.10: the first page of a visit, the source from utm_source, checks and reports, pages fetched by AI
// robots). Every published version stays in the archive as it
// was: locales/privacy-1.0.js … locales/privacy-1.6.js (js/privacy.js: PRIVACY_VERSIONS).
//
// A change of the text is a new kit version and, when it changes what the policy says, a new `version` here, a new
// `effective` day and a row in the "changes" table (the old row keeps its date in words, not {effective}).
//
//   version     the policy's version (apps store it with a consent: privacyAck { at, version })
//   effective   the day it applies from, "YYYY-MM-DD"; null while unpublished (the pages then say `unpublished`)
//   flags       the parts that apply only once something is launched, off by default until then:
//                 payments      payments and the subscription (Stripe; 1.0: bank transfer to PKO Bank Polski)
//                 mytkoDevForm  the contact form and the discount codes of the new mytko.dev (on from 1.6)
//                 ga4           Google Analytics 4 on the new mytko.dev (with consent)
//               an app turns one on with privacyHtml({ flags: { payments: true } }); once a part is launched for good,
//               its default here becomes true (a new policy version)
//   langs       pl, uk, en: the same sections (same ids, numbers, flags, links, references and placeholders: a test
//               checks it), each { title, subtitle, intro, unpublished, name, languages, sections }
//
// A section: { id, number?, title, anchor?, flag?, blocks, sections? } (id: stable, the page's anchor #privacy-<id>).
// A block: { p }, { ul: [item] }, { ol: [item], start? }, { address: [line] } (lines of a contact block), { table: { head, rows } }, each with
// an optional flag. A list item: inline, or { text, blocks?, flag? }. A table row: [cell] or { cells, flag }.
// Inline text: a string, or a list of strings and { b } (bold), { code }, { a, href } (https:, mailto:, tel:),
// { ref: sectionId, text } (a link to that section), { lang, text } (words in another language), { flag, text }
// (shown with the flag only). Placeholders in strings: {version}, {effective}. Never the em dash.
export const PRIVACY = deepFreeze({
  version: "1.7",
  effective: "2026-12-28",
  flags: { payments: false, mytkoDevForm: true, ga4: false },
  langs: {
    pl: {
      title: "Polityka prywatności",
      subtitle: "Mytko: strona mytko.dev i Mytko Factory",
      intro: ["Wersja {version}, obowiązuje od {effective}.", "Wiążąca jest wersja polska. Wersje ukraińska i angielska są tłumaczeniami."],
      unpublished: "dnia publikacji",
      name: "Polski",
      languages: "Język",
      sections: [
        { id: "summary", title: "W skrócie", blocks: [
          { ul: [
            ["Administratorem Twoich danych jestem ja, ", { b: "Dmytro Rohov" }, ". Prowadzę Mytko sam, jako jedna osoba."],
            "Zbieram tylko to, czego potrzebuję, żeby przygotować, opublikować i utrzymać Twoją stronę oraz odpowiedzieć na Twoje wiadomości.",
            [{ b: "Nie sprzedaję Twoich danych" }, " i nie używam ich do reklam."],
            ["Na factory.mytko.dev i mytko.dev ", { b: "nie ma śledzących ciasteczek" }, " ani reklam. Używam tylko ciasteczek potrzebnych do logowania i czatu."],
            ["Teksty i układ Twojej strony przygotowuje ", { b: "sztuczna inteligencja" }, " (Claude od firmy Anthropic). Dostawca AI nie trenuje swoich modeli na Twoich danych."],
            "Moje serwery są w Unii Europejskiej (OVHcloud) i w Polsce. Część usług (AI, wysyłka e-maili) działa w USA, na podstawie zabezpieczeń wymaganych przez RODO.",
            ["Swoje dane pobierzesz i konto usuniesz sam na stronie ", { b: "Moje konto" }, " (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, "). W innych sprawach napisz: ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, "."],
            "Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych."
          ] }
        ] },
        { id: "controller", number: "1", title: "Kto jest administratorem Twoich danych", blocks: [
          { p: "Administratorem Twoich danych osobowych jestem ja:" },
          { address: [
            [{ b: "Dmytro Rohov" }, " (Mytko)"],
            "ul. Ścinawska 24/26, 53-629 Wrocław",
            ["E-mail w sprawach danych osobowych: ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }],
            ["Telefon: ", { a: "+48 886 198 715", href: "tel:+48886198715" }],
            ["Kontakt biznesowy: ", { a: "hello@mytko.dev", href: "mailto:hello@mytko.dev" }]
          ] },
          { p: "Działam jako osoba fizyczna prowadząca działalność nierejestrowaną, więc nie mam numeru NIP ani wpisu w CEIDG. Gdy zarejestruję działalność, uzupełnię tu jej dane." },
          { p: "Nie wyznaczyłem inspektora ochrony danych (IOD), bo przy mojej skali nie jest to wymagane. We wszystkich sprawach pisz bezpośrednio do mnie." }
        ] },
        { id: "scope", number: "2", title: "Czego dotyczy ta polityka", blocks: [
          { p: "Ta polityka dotyczy:" },
          { ul: [
            ["strony ", { b: "mytko.dev" }, " (moja strona osobista i studia),"],
            ["serwisu ", { b: "Mytko Factory" }, " (factory.mytko.dev, także w wersji ukraińskiej i angielskiej), w którym zamawiasz i edytujesz stronę internetową,"],
            "e-maili, które wysyłam w związku z tymi usługami."
          ] },
          { p: [{ b: "Strony moich klientów" }, " (adresy *.preview.factory.mytko.dev, *.live.factory.mytko.dev oraz własne domeny klientów) mają własne polityki prywatności. Administratorem danych osób, które je odwiedzają lub piszą przez ich formularze, jest właściciel danej strony. Ja te strony tylko przygotowuję i utrzymuję na jego zlecenie (więcej w ", { ref: "client-sites", text: "punkcie 8" }, ")."] },
          { p: ["Zasady korzystania z Mytko Factory opisuje ", { a: "Regulamin", href: "https://factory.mytko.dev/regulamin" }, ". Ta polityka dotyczy wyłącznie danych osobowych."] }
        ] },
        { id: "data", number: "3", title: "Jakie dane przetwarzam, po co i na jakiej podstawie", blocks: [], sections: [
          { id: "account", number: "3.1", title: "Konto w Mytko Factory", blocks: [
            { ul: [
              [{ b: "Dane:" }, " adres e-mail, hasło (przechowuję tylko jego bezpieczny skrót, nigdy samo hasło), daty logowań i sposób logowania (ostatnie 50). Opcjonalnie: imię, telefon, język e-maili, ustawienia przypomnień, zdjęcie profilowe."],
              [{ b: "Po co:" }, " żebyś mógł zalogować się, zamawiać i edytować strony, oraz żebym mógł się z Tobą skontaktować w sprawie zamówienia. Imię i telefon z profilu wpisują się same w nowy brief."],
              [{ b: "Podstawa:" }, " umowa o świadczenie usługi (art. 6 ust. 1 lit. b RODO)."],
              [{ b: "Logowanie przez Google:" }, " jeśli wybierzesz tę opcję, dostaję od Google tylko potwierdzony adres e-mail Twojego konta. Nie dostaję imienia, zdjęcia, hasła ani dostępu do niczego innego na Twoim koncie Google (szczegóły w ", { ref: "google", text: "punkcie 6" }, ")."],
              [{ b: "Zdjęcie profilowe" }, " widzisz tylko Ty. Publicznie pokaże się wyłącznie przy Twojej opinii o Mytko Factory, jeśli ją dodasz (", { ref: "opinions", text: "punkt 3.6" }, ")."],
              [{ b: "Brief możesz wysłać bez konta." }, " Projekt przygotuję od razu, ale pokażę go rozmyty. Żeby go odsłonić, zakładasz konto albo logujesz się adresem e-mail podanym w briefie: wtedy projekt należy do Twojego konta. Jeśli w ciągu 3 dni od przygotowania projektu tego nie zrobisz, usuwam brief, jego zdjęcia i projekt, bez przypomnień. Projekt wysłany bez konta liczy się jako Twój bezpłatny projekt dopiero wtedy, gdy przypiszesz go do konta. Jeśli Twoje konto wykorzystało już bezpłatny projekt, kolejny pozostaje rozmyty i nie zostaje przypisany do konta, więc usuwam go po 3 dniach jak każdy nieprzypisany projekt (kolejne projekty są płatne zgodnie z regulaminem i Cennikiem)."],
              { text: [{ b: "Ochrona bezpłatnego projektu:" }], blocks: [
                { ul: [
                  "Każdy klient może dostać jeden bezpłatny projekt. Żeby ten sam adres e-mail nie dostał drugiego, przechowuję skrót tego adresu (HMAC-SHA256 z tajnym kluczem). Z samego skrótu nie da się odczytać adresu.",
                  "Skrót trzymam 24 miesiące od pierwszego bezpłatnego projektu, także po usunięciu konta.",
                  "Podstawa: mój prawnie uzasadniony interes w zapobieganiu nadużyciom (art. 6 ust. 1 lit. f RODO)."
                ] }
              ] }
            ] }
          ] },
          { id: "brief", number: "3.2", title: "Brief i projekt strony", blocks: [
            { ul: [
              { text: [{ b: "Dane:" }], blocks: [
                { ul: [
                  "Twoje dane kontaktowe (imię, e-mail, telefon);",
                  "dane firmy lub osoby, którą strona przedstawia (nazwa, adres, godziny, media społecznościowe, oferta, ceny);",
                  "dane rejestrowe firmy, jeśli je podasz (nazwa, NIP, REGON, KRS): opublikuję je w stopce i polityce prywatności Twojej strony;",
                  "opisy, logo i zdjęcia (do 24 w briefie i do 60 w bibliotece zdjęć), wpisy bloga, odpowiedzi na pytania uzupełniające, poprawki;",
                  "dane innych osób, które sam dodasz: zespół (imiona, role, opisy, zdjęcia), opinie Twoich klientów, prowadzący zajęcia."
                ] }
              ] },
              [{ b: "Po co:" }, " żeby przygotować projekt strony, pokazać Ci warianty, wprowadzić poprawki i opublikować stronę."],
              [{ b: "Podstawa:" }, " umowa i działania przed jej zawarciem (art. 6 ust. 1 lit. b RODO)."],
              [{ b: "Czy muszę je podać?" }, " Dane kontaktowe są potrzebne, żeby przyjąć zamówienie. Resztę podajesz według uznania. Bez niej strona będzie po prostu skromniejsza."],
              [{ b: "Dane innych osób:" }, " jeśli dodajesz dane zespołu, opinie klientów albo zdjęcia z ludźmi, upewnij się, że możesz je opublikować. Użyję ich tylko po to, żeby zbudować i utrzymać Twoją stronę."],
              { text: [{ b: "Wczytywanie opinii z Google i innych serwisów:" }], blocks: [
                { ul: [
                  "Jeśli wgrasz zrzuty ekranu ze swoimi opiniami (np. Google, Booksy, Facebook), AI odczyta z nich treść opinii.",
                  "Zrzutów nie przechowuję.",
                  "Zapisuję tylko opinie, które wybierzesz. Nazwiska autorów skracam do inicjału (np. \"Anna K.\")."
                ] }
              ] },
              { text: [{ b: "Import dokumentu lub strony:" }], blocks: [
                { ul: [
                  "Jeśli dodasz plik (np. ofertę w PDF), przekazuję go do AI, żeby wypełnić brief. Samego pliku nie zapisuję.",
                  "Jeśli wskażesz swoją obecną stronę, mój serwer pobiera jedną jej publiczną podstronę i przekazuje tekst do AI. Niczego z niej nie przechowuję."
                ] }
              ] },
              { text: [{ b: "Import danych z Instagrama lub Facebooka:" }], blocks: [
                { ul: [
                  "Możesz dodać plik z eksportem własnych danych, który pobierzesz z Instagrama lub Facebooka: plik ZIP (eksport w formacie JSON). Plik otwiera się tylko w Twojej przeglądarce i nie trafia na mój serwer.",
                  { text: "Z pliku biorę tylko dane z Twojego profilu i postów:", blocks: [
                    { ul: [
                      "nazwę, nazwę użytkownika, opis (bio), kategorię, stronę internetową, e-mail, telefon, miasto lub adres;",
                      "opisy i daty do 30 najnowszych postów."
                    ] },
                    { p: "Przekazuję je jako tekst do AI, żeby wypełnić brief. Samych danych przy tym nie zapisuję. Zostaje tylko to, co trafi do briefu." }
                  ] },
                  [{ b: "Zdjęcia:" }, " do 12 zdjęć z najnowszych postów zmniejszam w przeglądarce i dodaję do zdjęć briefu. Przechowuję je razem z briefem, tak jak zdjęcia, które dodajesz sam."],
                  [{ b: "Link do profilu:" }, " trafia do linków w briefie."],
                  { text: [{ b: "Czego nigdy nie otwieram ani nie wysyłam:" }], blocks: [
                    { ul: [
                      "wiadomości, obserwujących i obserwowanych, znajomych;",
                      "komentarzy, polubień, danych reklamowych;",
                      "danych logowania i bezpieczeństwa, wyszukiwań, kontaktów, urządzeń, lokalizacji;",
                      "zapisanych elementów, relacji (stories), postów innych osób, elementów usuniętych i zarchiwizowanych."
                    ] },
                    { p: "Jeśli plik profilu zawiera datę urodzenia lub płeć, nie pobieram ich z pliku i nigdzie ich nie wysyłam." }
                  ] },
                  [{ b: "Meta:" }, " nie łączę się z Twoim kontem na Instagramie ani na Facebooku, a Meta nie dostaje ode mnie żadnych danych."],
                  [{ b: "Dane innych osób:" }, " opisy i zdjęcia postów mogą dotyczyć innych osób. Obowiązuje wtedy zasada z punktu \"Dane innych osób\"."]
                ] }
              ] },
              { text: [{ b: "Dyktowanie opisu:" }], blocks: [
                { ul: [
                  "Korzysta z rozpoznawania mowy w Twojej przeglądarce.",
                  "W Chrome nagranie przetwarza Google, a w Safari Apple, według ich zasad.",
                  "Do mnie trafia tylko gotowy tekst."
                ] }
              ] },
              [{ b: "Usunięcie projektu:" }, " projekt możesz w każdej chwili usunąć na stronie Moje konto (nie dotyczy opublikowanej strony). Usuwam wtedy brief, zdjęcia i warianty. Usunięcie nie przywraca bezpłatnego projektu: skrót adresu e-mail zostaje na zasadach z ", { ref: "account", text: "punktu 3.1" }, "."]
            ] }
          ] },
          { id: "ai-generation", number: "3.3", title: "Generowanie strony przez AI", blocks: [
            { p: ["Szczegóły w ", { ref: "ai", text: "punkcie 5" }, ". W skrócie: żeby przygotować teksty, dobrać zdjęcia i ułożyć sekcje, przekazuję treść briefu do dostawcy AI. AI:"] },
            { ul: [
              "wyszukuje w internecie publiczne informacje o Twojej firmie i branży (notatki z tego wyszukiwania zapisuję przy projekcie);",
              "ogląda zrzuty ekranu gotowej strony, żeby wyłapać błędy."
            ] },
            { p: "Podstawa: umowa (art. 6 ust. 1 lit. b RODO)." }
          ] },
          { id: "publishing", number: "3.4", title: "Publikacja i utrzymanie strony", blocks: [
            { ul: [
              "Zaakceptowaną stronę publikuję pod adresem w domenie live.factory.mytko.dev albo w Twojej domenie.",
              [{ b: "Certyfikaty HTTPS:" }, " wystawia je Let's Encrypt. Nazwy domen trafiają przy tym do publicznych rejestrów certyfikatów, ale bez Twoich danych."],
              [{ b: "Zgłaszanie do wyszukiwarek:" }, " po publikacji albo zmianie strony zgłaszam jej publiczny adres przez IndexNow (korzystają z niego m.in. Bing, Yandex, Seznam i Naver), żeby wyszukiwarki szybciej ją znalazły. Przekazuję tylko adresy stron, bez Twoich danych."],
              { text: [{ b: "Mapa na stronie:" }], blocks: [
                { ul: [
                  "Jeśli w briefie podasz adres z ulicą, mój serwer wyszukuje go w usłudze Nominatim (OpenStreetMap Foundation), żeby pokazać na stronie mapę OpenStreetMap z pinezką. Przekazuję tylko adres firmy (ulica, kod pocztowy, miasto), bez nazwy firmy i Twoich danych kontaktowych. Wynik zapisuję przy projekcie, żeby nie wyszukiwać go ponownie.",
                  "Zamiast tego możesz wkleić w panelu link albo kod własnej mapy. Krótki link Google Maps (maps.app.goo.gl) mój serwer otwiera w Google, żeby odczytać z niego miejsce. Przekazuję wtedy tylko ten link.",
                  ["Podgląd w ustawieniach mapy ładuje mapę bezpośrednio z OpenStreetMap albo Google. Twoja przeglądarka łączy się wtedy z ich serwerami (", { ref: "cookies", text: "punkt 11" }, ")."],
                  "Możesz też wybrać stronę bez mapy."
                ] }
              ] },
              { text: [{ b: "Formularz kontaktowy na stronie:" }], blocks: [
                { ul: [
                  "Wysyła wiadomości na adres e-mail z zamówienia, dopóki nie potwierdzisz kodem adresu firmowego podanego na stronie.",
                  "Ten kod wysyłam na adres firmowy."
                ] }
              ] },
              [{ b: "Strona działa, dopóki trwa opłacona subskrypcja." }],
              { text: [{ b: "Gdy płatność się nie uda:" }, " przez 7 dni ponawiam ją i proszę Cię o aktualizację metody płatności. Potem blokuję stronę (przestaje być dostępna pod swoim adresem)."], flag: "payments" },
              { text: [{ b: "Gdy zrezygnujesz z subskrypcji:" }, " strona działa do końca opłaconego okresu, a potem ją blokuję."], flag: "payments" },
              { text: [{ b: "Po blokadzie:" }, " dane projektu przechowuję jeszcze 6 miesięcy, żebyś mógł wrócić, a potem usuwam stronę i dane projektu. Wcześniej kilka razy przypominam o terminie."], flag: "payments" },
              { text: [{ b: "Strony naruszające prawo:" }], blocks: [
                { ul: [
                  "Jeśli strona narusza prawo albo regulamin, mogę ją wyłączyć.",
                  "Pliki takiej strony przechowuję wtedy do 6 miesięcy, na wypadek wyjaśnień, a potem je usuwam."
                ] }
              ] },
              "Podstawa: umowa (art. 6 ust. 1 lit. b RODO) oraz mój prawnie uzasadniony interes w zapobieganiu nadużyciom i obronie przed roszczeniami (art. 6 ust. 1 lit. f RODO)."
            ] }
          ] },
          { id: "chat", number: "3.5", title: "Czat z asystentem (maskotką)", blocks: [
            { ul: [
              [{ b: "Dane:" }, " treść wiadomości. Opcjonalnie imię i e-mail, jeśli je podasz albo jeśli jesteś zalogowany. Do tego informacja, na której stronie i na jakim etapie zamówienia jesteś."],
              { text: [{ b: "Po co:" }, " żeby odpowiedzieć na Twoje pytania, tutaj i e-mailem."], blocks: [
                { ul: [
                  "Na pytania, na które nie odpowiem od razu, może odpowiedzieć AI. Takie odpowiedzi są oznaczone.",
                  "O nowej wiadomości dostaję powiadomienie na telefon (z imieniem i początkiem wiadomości)."
                ] }
              ] },
              [{ b: "Podstawa:" }, " umowa lub działania przed jej zawarciem (art. 6 ust. 1 lit. b RODO)."],
              [{ b: "Jak długo:" }, " 6 miesięcy od ostatniej wiadomości albo do usunięcia konta. Możesz poprosić o wcześniejsze usunięcie."]
            ] }
          ] },
          { id: "opinions", number: "3.6", title: "Opinie o Mytko Factory", blocks: [
            { ul: [
              [{ b: "Kto może dodać:" }, " opinię o swoim projekcie dodaje tylko zalogowany klient."],
              [{ b: "Co zapisuję:" }, " imię i nazwisko, ocenę (1–5 gwiazdek), treść, projekt, którego dotyczy (nazwa i branża), oraz datę zgody."],
              { text: [{ b: "Co jest publiczne:" }, " po moim sprawdzeniu opinia pojawia się na stronie Mytko Factory. Widać przy niej:"], blocks: [
                { ul: [
                  "Twoje imię i nazwisko i zdjęcie profilowe (jeśli je masz);",
                  "nazwę projektu i link do Twojej opublikowanej strony."
                ] },
                { p: "Opinia trafia też do danych strukturalnych strony, które czytają wyszukiwarki." }
              ] },
              { text: [{ b: "Jak sprawdzam opinie:" }], blocks: [
                { ul: [
                  "Tylko pod kątem spamu i treści niezgodnych z prawem.",
                  "Nigdy nie odrzucam opinii za niską ocenę."
                ] }
              ] },
              [{ b: "Powiadomienia:" }, " o nowej opinii dostaję powiadomienie e-mailem i na telefon."],
              [{ b: "Podstawa:" }, " Twoja zgoda (art. 6 ust. 1 lit. a RODO)."],
              [{ b: "Wycofanie zgody:" }, " możesz ją wycofać w każdej chwili, usuwając opinię na stronie Moje konto. Opinia znika też razem z kontem."]
            ] }
          ] },
          { id: "showcase", number: "3.6a", title: "Pokazanie Twojej strony jako przykładu", blocks: [
            { ul: [
              [{ b: "Co robię:" }, " jeśli się zgodzisz (dobrowolny checkbox przy zamówieniu), mogę pokazać Twoją opublikowaną stronę jako przykład realizacji Mytko Factory, z jej nazwą, zrzutem ekranu i linkiem."],
              [{ b: "Podstawa:" }, " Twoja zgoda (art. 6 ust. 1 lit. a RODO)."],
              [{ b: "Wycofanie:" }, " zgodę wycofasz w każdej chwili na stronie Moje konto. Wtedy usuwam przykład w ciągu 7 dni."]
            ] }
          ] },
          { id: "emails", number: "3.7", title: "E-maile", blocks: [
            { ul: [
              { text: [{ b: "Jakie wysyłam:" }], blocks: [
                { ul: [
                  "kody logowania i potwierdzenia adresu;",
                  "jeśli wysłałeś brief bez konta: wiadomość tylko wtedy, gdy przygotowanie strony się nie uda albo projekt czeka na moją decyzję (z linkiem do projektu);",
                  "informacje o postępie zamówienia;",
                  "przypomnienia przed usunięciem projektu (możesz je wyłączyć na stronie konta);",
                  "powiadomienie na stary adres, gdy zmieniasz e-mail."
                ] }
              ] },
              [{ b: "Czego nie wysyłam:" }, " newsletterów ani reklam."],
              [{ b: "Gdy wysyłka się nie uda:" }, " wiadomość czeka na ponowną próbę maksymalnie 24 godziny."],
              [{ b: "Twoje wiadomości do mnie:" }, " korespondencję e-mail przechowuję w swojej skrzynce. Zapytania, z których nie powstało zamówienie, trzymam 1 rok. Korespondencję z klientami trzymam 3 lata od końca współpracy (na wypadek roszczeń)."],
              [{ b: "Podstawa:" }, " umowa (art. 6 ust. 1 lit. b RODO) oraz mój prawnie uzasadniony interes w odpowiadaniu na wiadomości i obronie przed roszczeniami (art. 6 ust. 1 lit. f RODO)."]
            ] }
          ] },
          { id: "payments", number: "3.8", title: "Płatności", flag: "payments", blocks: [
            { ul: [
              [{ b: "Jak płacisz:" }, " subskrypcję opłacasz przez Stripe, na stronie płatności Stripe (karta, BLIK lub inne metody dostępne w Stripe)."],
              [{ b: "Czego nie widzę:" }, " pełnego numeru karty ani danych logowania do banku. Te dane przetwarza tylko Stripe."],
              [{ b: "Co przetwarzam:" }, " imię i nazwisko lub nazwę firmy, e-mail, kwotę, datę, status płatności i rodzaj metody płatności, a także dane potrzebne do dokumentu sprzedaży."],
              { text: [{ b: "Podstawa:" }], blocks: [
                { ul: [
                  "wykonanie umowy (art. 6 ust. 1 lit. b RODO);",
                  "obowiązki podatkowe i rachunkowe (art. 6 ust. 1 lit. c RODO)."
                ] }
              ] },
              [{ b: "Jak długo:" }, " 5 lat od końca roku, w którym nastąpiła płatność (tego wymaga prawo podatkowe)."],
              [{ b: "Stripe:" }, " Stripe Payments Europe, Ltd. (Irlandia) przetwarza dane płatnicze częściowo na moje zlecenie, a częściowo jako odrębny administrator, np. w celu zapobiegania oszustwom i wypełniania własnych obowiązków prawnych. Zasady Stripe: ", { a: "stripe.com/pl/privacy", href: "https://stripe.com/pl/privacy" }, "."]
            ] }
          ] },
          { id: "statistics", number: "3.9", title: "Statystyki i bezpieczeństwo", blocks: [
            { ul: [
              { text: [{ b: "Statystyki Mytko Factory:" }], blocks: [
                { ul: [
                  "Mój serwer liczy wejścia na strony: dzienne liczby wyświetleń, język strony i źródło wejścia (np. nazwa wyszukiwarki albo parametr z linku).",
                  "Liczy też kroki zamówień po numerze zamówienia (np. \"wysłany brief\", \"opublikowana strona\"), to, czy brief wysłano z kontem, czy bez, oraz koszt pracy AI przy zamówieniu, bez treści i danych kontaktowych.",
                  "Nie używam do tego ciasteczek i nie zapisuję adresu IP ani przeglądarki. Dane trzymam 180 dni.",
                  "Maskotka liczy anonimowo, jak często używane są pola briefu i ile jest w nich pomyłek."
                ] }
              ] },
              { text: [{ b: "Ochrona przed nadużyciami:" }], blocks: [
                { ul: [
                  "Adres IP wykorzystuję na bieżąco, w pamięci serwera, do limitów prób (np. logowania, wysyłki formularzy oraz briefów wysłanych bez konta: najwyżej 2 na dobę z jednego adresu). Nie zapisuję go.",
                  "Serwer nie prowadzi logów odwiedzin z adresami IP.",
                  "Logi techniczne aplikacji nie zawierają adresów IP ani e-maili, mają ograniczony rozmiar i nadpisują się po kilku dniach lub tygodniach."
                ] }
              ] },
              [{ b: "Podstawa:" }, " mój prawnie uzasadniony interes w ulepszaniu usługi i zapewnieniu jej bezpieczeństwa (art. 6 ust. 1 lit. f RODO)."]
            ] }
          ] },
          { id: "mytko-dev", number: "3.10", title: "Strona mytko.dev", blocks: [
            { ul: [
              [{ b: "Bez śledzenia:" }, " strona mytko.dev nie używa ciasteczek. Liczę tylko, ile razy danego dnia otwarto każdą stronę, ile wizyt zaczęło się na każdej z nich, z jakich stron internetowych przychodzą odwiedzający (sama domena, np. google.com, z adresu poprzedniej strony albo z oznaczenia w linku, np. utm_source=chatgpt.com), ile razy użyto formularza albo linku do Mytko Factory oraz ile razy zaczęto analizę strony i pobrano jej raport (bez adresu sprawdzanej strony). Liczę też, ile razy daną stronę pobrał robot asystenta AI, wyszukiwarki albo firmy uczącej modele AI: zapisuję tylko nazwę, którą robot sam podaje (np. GPTBot), i adres strony, nic o osobie, która mogła o nią zapytać. Zapisuję same liczby, bez adresu IP i bez niczego, co pozwala rozpoznać osobę, i usuwam je po 25 miesiącach. Jeśli Twoja przeglądarka prosi o brak śledzenia, nie liczę Twojej wizyty wcale. Twoje ustawienia (np. język i motyw) zapamiętuje tylko w pamięci Twojej przeglądarki (", { ref: "cookies", text: "punkt 11" }, ")."],
              { text: [{ b: "Formularz kontaktowy:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "Zbiera imię, e-mail, temat i treść wiadomości. Telefon i kod rabatowy podajesz tylko, jeśli chcesz. Jeśli trafisz na stronę z linku w Mytko Factory, dopisuję to do tematu.",
                  "Podanie danych jest dobrowolne, ale bez imienia, e-maila i treści nie mogę odpowiedzieć.",
                  ["Wiadomość wysyłam do siebie e-mailem (przez moją pocztę w OVHcloud) i nie zapisuję jej na serwerze strony. Jak długo trzymam korespondencję, opisuje ", { ref: "emails", text: "punkt 3.7" }, "."],
                  "Na podany adres wysyłam automatyczne potwierdzenie, że wiadomość dotarła. Nie ma w nim treści Twojej wiadomości.",
                  "Podstawa: działania przed zawarciem umowy, na Twoją prośbę (art. 6 ust. 1 lit. b RODO), i mój prawnie uzasadniony interes w odpowiedzi (art. 6 ust. 1 lit. f RODO)."
                ] }
              ] },
              { text: [{ b: "Kod rabatowy:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "Jeśli wpiszesz w formularzu działający kod, zapisuję w bazie na moim serwerze kod, imię, e-mail, temat i datę, a później także to, czy zniżka została naliczona.",
                  "Robię to, żeby naliczyć zniżkę i żeby każdy klient mógł użyć kodu tylko raz.",
                  "Podstawa: działania przed zawarciem umowy (art. 6 ust. 1 lit. b RODO) i mój prawnie uzasadniony interes w zapobieganiu nadużyciom (art. 6 ust. 1 lit. f RODO).",
                  "Te dane usuwam po 24 miesiącach od wysłania formularza."
                ] }
              ] },
              { text: [{ b: "Sprawdź swoją stronę:" }], blocks: [
                { ul: [
                  "Na stronie \"Sprawdź swoją stronę\" wpisujesz tylko adres strony, bez imienia i e-maila. Analizę robi mój serwer, bez AI. Adresu nie wysyłam do Google ani żadnej innej firmy.",
                  "Mój serwer i przeglądarka na nim otwierają podaną publiczną stronę jak zwykły odwiedzający (także stronę kontaktu i politykę prywatności tej samej firmy) i przedstawiają się jako MytkoCheck. W dwóch osobnych próbach przeglądarka odrzuca i akceptuje ciasteczka tej strony. Właściciel sprawdzanej strony może zobaczyć te wizyty w swoich statystykach, ale nie dowie się ode mnie, kto o nie poprosił.",
                  "Wynik (adres, oceny i zdjęcie pierwszego ekranu strony) trzymam tylko w pamięci serwera i usuwam najpóźniej po godzinie. Nie zapisuję go w bazie ani w dzienniku. Otworzy go tylko ktoś, kto zna jego losowy numer.",
                  "Liczby wpisane w \"Możliwy zysk\" liczy Twoja przeglądarka. Na serwer trafiają tylko przy pobraniu raportu PDF, żeby je w nim pokazać. Nie zapisuję ani tych liczb, ani raportu.",
                  "Twój adres IP służy tylko do limitu (6 sprawdzeń na 10 minut, 30 na dobę). Trzymam go w pamięci serwera najwyżej dobę i nigdzie nie zapisuję.",
                  "Na sprawdzanej stronie mogą być dane osób, np. imię i nazwisko, e-mail lub NIP właściciela firmy, także na zdjęciu pierwszego ekranu. Używam ich tylko do oceny strony i znikają razem z wynikiem.",
                  "Przycisk \"Zamów poprawki\" prowadzi do formularza kontaktowego. Nic nie wysyła się samo.",
                  "Podstawa: usługa, o którą prosisz (art. 6 ust. 1 lit. b RODO), oraz mój prawnie uzasadniony interes w ochronie serwera przed nadużyciami (limit), a wobec osób, których dane są na sprawdzanej stronie, w ocenie publicznie dostępnej strony na prośbę odwiedzającego (art. 6 ust. 1 lit. f RODO)."
                ] }
              ] },
              { text: [{ b: "Google Analytics 4:" }], flag: "ga4", blocks: [
                { ul: [
                  "Używam go tylko za Twoją zgodą, wyrażoną w okienku przy pierwszej wizycie (art. 6 ust. 1 lit. a RODO i art. 399 Prawa komunikacji elektronicznej).",
                  "Bez zgody nie ładuję żadnych skryptów Google.",
                  ["Google Analytics zapisuje ciasteczka ", { code: "_ga" }, " i ", { code: "_ga_<id>" }, " (do 14 miesięcy) i przekazuje Google dane o odwiedzinach."],
                  "Dane w Analytics przechowuję 14 miesięcy.",
                  "Zgodę zmienisz w każdej chwili linkiem \"Ustawienia ciasteczek\" w stopce."
                ] }
              ] }
            ] }
          ] },
          { id: "contract", number: "3.11", title: "Umowa, regulamin, zgłoszenia i reklamacje", blocks: [
            { ul: [
              { text: [{ b: "Zawarcie umowy:" }, " gdy zamawiasz publikację, zapisuję dowód zawarcia umowy:"], blocks: [
                { ul: [
                  "datę i godzinę;",
                  "konto i e-mail;",
                  "wersje zaakceptowanych dokumentów;",
                  "zaznaczone oświadczenia (np. żądanie rozpoczęcia usługi przed upływem 14 dni)."
                ] },
                { p: "Tworzę też umowę w PDF, którą znajdziesz na stronie konta i w e-mailu." }
              ] },
              [{ b: "Podstawa dla umowy:" }, " wykonanie umowy (art. 6 ust. 1 lit. b RODO) i mój prawnie uzasadniony interes w udowodnieniu jej zawarcia (art. 6 ust. 1 lit. f RODO)."],
              [{ b: "Jak długo trzymam umowę:" }, " do 1 roku od zakończenia umowy."],
              [{ b: "Akceptacja regulaminu przy koncie:" }, " zapisuję datę i wersję regulaminu."],
              { text: [{ b: "Zgłoszenia nielegalnych treści:" }, " zgłoszenia przez formularz \"Zgłoś treść\" (adres strony, opis, opcjonalnie imię i e-mail) rozpatruję zgodnie z aktem o usługach cyfrowych (DSA)."], blocks: [
                { ul: [
                  "Podstawa: obowiązek prawny (art. 6 ust. 1 lit. c RODO).",
                  "Jak długo: 1 rok od rozpatrzenia."
                ] }
              ] },
              { text: [{ b: "Reklamacje:" }], blocks: [
                { ul: [
                  "Podstawa: obowiązek prawny i umowa (art. 6 ust. 1 lit. b i c RODO).",
                  "Jak długo: 1 rok od rozpatrzenia."
                ] }
              ] }
            ] }
          ] }
        ] },
        { id: "recipients", number: "4", title: "Komu przekazuję dane", blocks: [
          { p: "Nie sprzedaję danych i nie udostępniam ich w celach reklamowych. Dane trafiają tylko do firm, które pomagają mi świadczyć usługę i przetwarzają je na moje zlecenie (podmioty przetwarzające), do kilku usług zewnętrznych, które dostają tylko to, co potrzebne do danej funkcji, i działają według własnych zasad, oraz do instytucji, jeśli wymaga tego prawo." },
          { table: {
            head: ["Odbiorca", "Do czego", "Jakie dane", "Gdzie"],
            rows: [
              ["OVH SAS (OVHcloud)", "serwery, hosting stron, poczta e-mail", "wszystkie dane serwisu i korespondencja", "UE (Francja)"],
              ["Anthropic (Anthropic Ireland Ltd, Anthropic PBC)", "AI: teksty, brief, czat, odczyt dokumentów i zdjęć, wyszukiwanie informacji o firmie, sprawdzanie zrzutów ekranu", "treść briefu, wiadomości, przesłane pliki i zdjęcia", "USA, standardowe klauzule umowne (SCC)"],
              ["Resend Inc.", "wysyłka e-maili (także wiadomości z formularzy na stronach klientów)", "adres e-mail, treść wiadomości", "USA, Data Privacy Framework i SCC"],
              ["Google (Google Ireland Ltd, Google LLC)", ["logowanie przez Google; Search Console dla stron klientów (pobieram dane o wyszukiwaniu ich domen, nie wysyłam danych odwiedzających); odczyt miejsca z linku Google Maps, który wkleisz w ustawieniach mapy", { flag: "ga4", text: "; Google Analytics na mytko.dev" }], ["adres e-mail konta Google; link do mapy, jeśli go wkleisz", { flag: "ga4", text: "; dane o odwiedzinach za zgodą" }], "UE i USA, Data Privacy Framework"],
              ["Let's Encrypt (ISRG)", "certyfikaty HTTPS", "tylko nazwy domen", "USA"],
              ["IndexNow (api.indexnow.org; m.in. Bing, Yandex, Seznam, Naver)", "zgłaszanie opublikowanych stron do wyszukiwarek", "tylko publiczne adresy stron", "różne kraje, także poza UE"],
              ["OpenStreetMap Foundation (Nominatim)", "wyszukanie adresu firmy, żeby pokazać go na mapie strony", "adres firmy z briefu (ulica, kod pocztowy, miasto)", "Wielka Brytania (decyzja Komisji Europejskiej o odpowiednim poziomie ochrony) i UE; odrębny administrator"],
              { cells: ["Stripe Payments Europe, Ltd. (i Stripe, Inc.)", "płatności za subskrypcję, dokumenty sprzedaży", "imię i nazwisko lub nazwa, e-mail, dane płatności", "UE (Irlandia) i USA, Data Privacy Framework i SCC; dla części danych odrębny administrator"], flag: "payments" }
            ]
          } },
          { p: "Wypłaty ze Stripe trafiają na moje konto bankowe w Polsce. Bank nie dostaje Twoich danych poza tymi, które wynikają z wypłaty.", flag: "payments" },
          { p: [{ b: "Moje własne narzędzia:" }] },
          { ul: [
            "Panel administracyjny i kopie zapasowe działają na moim własnym serwerze w Polsce. Dostęp mam tylko ja.",
            "Powiadomienia na telefon są szyfrowane od nadawcy do odbiorcy. Usługa push producenta telefonu (Apple) nie widzi ich treści.",
            "Danych klientów nie wklejam do narzędzi AI, z których korzystam przy programowaniu."
          ] },
          { p: [{ b: "Bez Twoich danych:" }, " zdjęcia stockowe pobieram z Pixabay (Canva Germany GmbH). Wysyłam tam tylko słowa wyszukiwania, bez Twoich danych."] }
        ] },
        { id: "ai", number: "5", title: "Sztuczna inteligencja", blocks: [
          { ul: [
            { text: [{ b: "Do czego używam AI w Mytko Factory:" }], blocks: [
              { ul: [
                "pisanie tekstów strony i dobór zdjęć;",
                "układ sekcji, sekcje specjalne i szkice wpisów na blog;",
                "wypełnianie briefu z Twojego opisu, dokumentu, obecnej strony albo eksportu danych z Instagrama lub Facebooka;",
                "pytania uzupełniające i poprawianie opisów;",
                "opisy zdjęć (tekst alternatywny);",
                "odczyt opinii ze zrzutów ekranu;",
                "wyszukiwanie w internecie publicznych informacji o Twojej firmie i branży;",
                "sprawdzanie zrzutów ekranu gotowej strony;",
                "odpowiedzi asystenta na czacie."
              ] }
            ] },
            [{ b: "Dostawca:" }, " Claude od Anthropic. Przekazuję tylko to, czego wymaga dana funkcja."],
            [{ b: "Trenowanie i przechowywanie:" }, " Anthropic nie trenuje modeli na danych przesyłanych przez API. Dane przechowuje do 30 dni, dłużej tylko przy podejrzeniu nadużycia lub gdy wymaga tego prawo."],
            { text: [{ b: "Oznaczenia:" }], blocks: [
              { ul: [
                "Odpowiedzi AI na czacie są oznaczone.",
                "Pola briefu wypełnione przez AI są oznaczone do sprawdzenia.",
                "Strony przygotowane w Mytko Factory mają w kodzie oznaczenie, że ich treść powstała z pomocą AI."
              ] }
            ] },
            [{ b: "Decyzje:" }, " nie podejmuję wobec Ciebie decyzji opartych wyłącznie na automatycznym przetwarzaniu, które wywołują skutki prawne albo podobnie istotnie na Ciebie wpływają. O zamówieniu, publikacji i opiniach decyduję ja."]
          ] }
        ] },
        { id: "google", number: "6", title: "Dane z konta Google", blocks: [
          { ul: [
            [{ b: "Co dostaję:" }, " jeśli logujesz się przez Google, Mytko Factory dostaje tylko potwierdzony adres e-mail Twojego konta (zakresy ", { code: "openid" }, " i ", { code: "email" }, ")."],
            [{ b: "Jak go używam:" }, " wyłącznie do założenia konta i logowania. Nie udostępniam go nikomu i nie używam go do reklam ani do trenowania modeli AI."],
            [{ b: "Usunięcie:" }, " adres usuwam razem z kontem."],
            [{ b: "Cofnięcie dostępu:" }, " dostęp możesz w każdej chwili cofnąć na stronie ", { a: "myaccount.google.com/permissions", href: "https://myaccount.google.com/permissions" }, "."]
          ] },
          { p: [{ lang: "en", text: "The use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements." }, " Wykorzystanie danych otrzymanych z interfejsów API Google jest zgodne z Google API Services User Data Policy, w tym z wymaganiami \"Limited Use\"."] },
          { p: "Ten sam projekt Google (\"Mytko\") obsługuje też moje prywatne narzędzie z kalendarzem. Korzystam z niego wyłącznie ja, na własnym koncie, i nie przetwarza ono danych użytkowników Mytko Factory." }
        ] },
        { id: "transfers", number: "7", title: "Przekazywanie danych poza Europejski Obszar Gospodarczy", blocks: [
          { p: "Anthropic, Resend, Google i Stripe przetwarzają część danych w USA:" },
          { ul: [
            [{ b: "Resend, Google i Stripe:" }, " na podstawie decyzji Komisji Europejskiej o odpowiednim poziomie ochrony (EU-US Data Privacy Framework), a Stripe dodatkowo na podstawie standardowych klauzul umownych."],
            [{ b: "Anthropic:" }, " na podstawie standardowych klauzul umownych zatwierdzonych przez Komisję Europejską."]
          ] },
          { p: [{ b: "OpenStreetMap Foundation:" }, " adres firmy do mapy przekazuję do Wielkiej Brytanii na podstawie decyzji Komisji Europejskiej o odpowiednim poziomie ochrony danych w Wielkiej Brytanii."] },
          { p: ["Kopię zabezpieczeń możesz dostać, pisząc na ", { a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }, "."] }
        ] },
        { id: "client-sites", number: "8", title: "Strony klientów, formularze i statystyki: przetwarzam dane na zlecenie", blocks: [
          { ul: [
            [{ b: "Rola:" }, " gdy przygotowuję i utrzymuję stronę klienta, przetwarzam dane jej odwiedzających na zlecenie właściciela strony (art. 28 RODO). Administratorem jest właściciel strony, a jego dane i zasady są w polityce prywatności danej strony."],
            [{ b: "Hosting:" }, " serwer nie zapisuje logów odwiedzin z adresami IP."],
            { text: [{ b: "Wiadomości z formularza:" }], blocks: [
              { ul: [
                "Przekazuję je e-mailem (przez Resend) na adres właściciela strony. Nie zapisuję ich na serwerze.",
                "Wiadomość, której nie udało się dostarczyć, przechowuję do 30 dni, żeby ponowić wysyłkę.",
                "Żeby chronić przed spamem, serwer przez 24 godziny pamięta skrót wysłanej treści (bez samej treści).",
                "Wiadomości z dużą liczbą linków albo powtórzone mogą zostać odrzucone."
              ] }
            ] },
            { text: [{ b: "Statystyki podstawowe:" }], blocks: [
              { ul: [
                "Działają na każdej opublikowanej stronie, dopóki właściciel strony ich nie wyłączy w panelu. Nie potrzebują skryptu na stronie, plików cookie ani okienka zgody.",
                "Liczy je mój serwer z danych o otwieranych podstronach. Adres IP i nagłówki identyfikujące usuwam, zanim cokolwiek zostanie policzone. Z opisu przeglądarki odczytuję tylko rodzaj urządzenia i nie zapisuję go.",
                "Zapisuję wyłącznie zbiorcze liczby dzienne: odsłony i wejścia według podstrony, rodzaju urządzenia (telefon, tablet, komputer) i źródła wejścia (nazwa strony odsyłającej, np. google.com, albo parametry kampanii). Nie ma zapisu pojedynczej wizyty ani żadnego identyfikatora, więc z tych liczb nie da się nikogo rozpoznać.",
                "Nie liczę robotów, plików, błędów ani wejść właściciela strony z panelu Mytko Factory.",
                "Pojedynczych wpisów nie zapisuję. Tylko gdy aplikacja jest chwilowo wyłączona (np. przy aktualizacji), wpisy, już bez adresu IP, trafiają do dziennika systemowego serwera o ograniczonym rozmiarze, który sam się nadpisuje.",
                "Liczby przechowuję 25 miesięcy na serwerach w UE (OVHcloud), a w zaszyfrowanych kopiach zapasowych do 6 miesięcy dłużej. Usuwam je razem z projektem albo gdy właściciel strony usunie je w panelu.",
                "Podstawą po stronie właściciela strony jest jego prawnie uzasadniony interes w wiedzy, jak używana jest strona (art. 6 ust. 1 lit. f RODO). Informuje o tym polityka prywatności strony."
              ] }
            ] },
            { text: [{ b: "Statystyki odwiedzin (Mytko Factory Analytics):" }], blocks: [
              { ul: [
                "Działają tylko wtedy, gdy właściciel strony je włączy, i tylko po zgodzie odwiedzającego w okienku zgody na stronie. Bez zgody skrypt statystyk w ogóle się nie uruchamia.",
                "Nie używam plików cookie. Losowy identyfikator jest przechowywany tylko w danej karcie przeglądarki i znika po jej zamknięciu.",
                "Zapisuję: oglądane podstrony, źródło wizyty (strona odsyłająca, parametry kampanii), rodzaj urządzenia, rodzinę przeglądarki i systemu, czas oraz kliknięcia, np. w numer telefonu, i wysłanie formularza (bez treści wiadomości). Nie zapisuję adresu IP ani pełnych danych przeglądarki.",
                "Wizyty z jednego dnia łączy tylko zaszyfrowany skrót identyfikatora karty. Nie da się na jego podstawie rozpoznać osoby ani połączyć wizyt na różnych stronach.",
                "Szczegółowe zapisy przechowuję 180 dni, a zbiorcze statystyki dzienne (bez żadnego identyfikatora) 25 miesięcy. Dane są na serwerach w UE (OVHcloud) i w zaszyfrowanych kopiach zapasowych w Polsce.",
                "Statystyki widzi tylko właściciel strony w swoim panelu. Nie używam ich do własnych celów."
              ] }
            ] },
            [{ b: "Google Search Console:" }, " jeśli właściciel strony włączy tę funkcję, pobieram od Google zbiorcze dane o wyszukiwaniu jego strony (zapytania zagregowane przez Google, kliknięcia, wyświetlenia, stan indeksowania). Nie zawierają one danych o odwiedzających. Przechowuję je do 25 miesięcy, a przy odłączeniu funkcji albo usunięciu projektu usuwam."],
            { text: [{ b: "Mapy i inne treści zewnętrzne:" }], blocks: [
              { ul: [
                "Strona z adresem firmy domyślnie pokazuje mapę OpenStreetMap. Właściciel strony może wybrać własną mapę (Google Maps albo OpenStreetMap) albo stronę bez mapy. Strona może też pokazywać filmy (YouTube, Vimeo) i kalendarz rezerwacji (Calendly).",
                "Takie treści ładują się dopiero po kliknięciu odwiedzającego albo po jego zgodzie na treści zewnętrzne w okienku zgody. Wcześniej strona nie łączy się z ich dostawcami.",
                "Potem przeglądarka odwiedzającego łączy się bezpośrednio z dostawcą, który dostaje jej adres IP i może zapisać własne pliki cookie. Dostawca przetwarza te dane według własnych zasad. Dostawców wymienia polityka prywatności strony."
              ] }
            ] },
            [{ b: "Kontakt dla odwiedzających:" }, " w sprawie swoich danych zwróć się do właściciela strony. Możesz też napisać do mnie, a przekażę sprawę."]
          ] }
        ] },
        { id: "retention", number: "9", title: "Jak długo przechowuję dane", blocks: [
          { table: {
            head: ["Dane", "Jak długo"],
            rows: [
              ["Konto", "do usunięcia przez Ciebie; po 12 miesiącach bez logowania usuwam je (przypomnienie wysyłam miesiąc wcześniej), chyba że masz działającą stronę"],
              ["Niepotwierdzona rejestracja", "7 dni"],
              ["Projekt przed publikacją (brief, zdjęcia, warianty)", "30 dni od przygotowania strony (raz można przedłużyć o 30 dni), potem usuwam; krótki zapis zamówienia (numer, nazwa, daty, czy brief wysłano z kontem, koszt pracy AI) zostaje 12 miesięcy"],
              ["Brief, zdjęcia i projekt wysłane bez konta", "3 dni od przygotowania projektu, jeśli nie założysz konta ani się nie zalogujesz; po przypisaniu do konta jak każdy projekt"],
              ["Opublikowana strona", ["dopóki trwa opłacona subskrypcja", { flag: "payments", text: "; po nieudanej płatności (7 dni) albo po końcu okresu po rezygnacji blokada, a po 6 miesiącach od blokady usunięcie" }]],
              ["Strona wyłączona za naruszenie prawa", "do 6 miesięcy"],
              ["Brief zapisany \"na później\"", "30 dni od ostatniej zmiany"],
              ["Szkic briefu w Twojej przeglądarce", "30 dni, na Twoim urządzeniu"],
              ["Czat z asystentem", "6 miesięcy od ostatniej wiadomości"],
              ["Opinia o Mytko Factory, zdjęcie profilowe", "do usunięcia przez Ciebie lub usunięcia konta"],
              ["Korespondencja e-mail", "zapytania: 1 rok; klienci: 3 lata od końca współpracy"],
              ["Kody z e-maili", "10 minut"],
              ["Statystyki", "180 dni"],
              ["Niedostarczone e-maile i wiadomości z formularzy", "24 godziny (e-maile do Ciebie), 30 dni (formularze stron klientów)"],
              { cells: ["Płatności i dokumenty sprzedaży", "5 lat od końca roku płatności (obowiązek podatkowy)"], flag: "payments" },
              ["Umowa (PDF) i dowód jej zawarcia", "1 rok od zakończenia umowy"],
              ["Zgłoszenia treści i reklamacje", "1 rok od rozpatrzenia"],
              ["Zgoda na pokazanie strony jako przykładu", "do wycofania zgody lub zakończenia umowy"],
              ["Skrót adresu e-mail (ochrona bezpłatnego projektu)", "24 miesiące od pierwszego bezpłatnego projektu, także po usunięciu konta"],
              { cells: ["Kod rabatowy podany w formularzu na mytko.dev (kod, imię, e-mail, temat, data)", "24 miesiące od wysłania formularza"], flag: "mytkoDevForm" },
              ["Analiza strony na mytko.dev (adres, wynik, zdjęcie pierwszego ekranu)", "do 1 godziny, tylko w pamięci serwera; raportu PDF i liczb z \"Możliwy zysk\" nie zapisuję"],
              ["Kopie zapasowe", "do 6 miesięcy; usunięte dane znikają z kopii najpóźniej po tym czasie"],
              ["Dane u dostawcy AI", "do 30 dni"],
              ["Statystyki podstawowe stron klientów (na zlecenie właściciela strony)", "zbiorcze liczby dzienne 25 miesięcy; usuwane razem z projektem albo przez właściciela strony w panelu"],
              ["Statystyki odwiedzin stron klientów (na zlecenie właściciela strony)", "szczegółowe zapisy 180 dni, zbiorcze statystyki dzienne 25 miesięcy; usuwane razem z projektem albo na żądanie właściciela strony"],
              ["Dane Google Search Console stron klientów", "do 25 miesięcy; usuwane przy odłączeniu funkcji lub usunięciu projektu"]
            ]
          } }
        ] },
        { id: "rights", number: "10", title: "Twoje prawa", blocks: [
          { p: "Masz prawo:" },
          { ul: [
            [{ b: "dostępu" }, " do swoich danych i otrzymania ich kopii;"],
            [{ b: "sprostowania" }, " danych;"],
            [{ b: "usunięcia" }, " danych;"],
            [{ b: "ograniczenia" }, " przetwarzania;"],
            [{ b: "przeniesienia" }, " danych;"],
            [{ b: "wycofania zgody" }, " w każdej chwili (dotyczy opinii, pokazania strony jako przykładu", { flag: "ga4", text: " i Google Analytics" }, "). Nie wpływa to na zgodność z prawem tego, co działo się przed wycofaniem."]
          ] },
          { p: [{ b: "Prawo sprzeciwu." }, " Jeśli przetwarzam Twoje dane na podstawie mojego prawnie uzasadnionego interesu (statystyki, bezpieczeństwo, korespondencja), możesz w każdej chwili wnieść sprzeciw z powodu swojej szczególnej sytuacji. Wtedy przestanę je przetwarzać, chyba że wykażę ważne powody albo dane są mi potrzebne do obrony przed roszczeniami."] },
          { p: [{ b: "Jak skorzystać z praw:" }] },
          { ul: [
            ["Na stronie ", { b: "Moje konto" }, " (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, ") sam pobierzesz swoje dane i usuniesz konto."],
            "Jeśli Twoja strona jest opublikowana, napisz do mnie: najpierw ją wyłączę, a potem usunę konto.",
            ["W innych sprawach napisz na ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, ". Odpowiem w ciągu miesiąca. Mogę poprosić o potwierdzenie, że to Twoje konto."],
            [{ flag: "payments", text: "Dane płatności i dokumenty sprzedaży muszę przechowywać 5 lat także po usunięciu konta, bo wymaga tego prawo podatkowe. " }, "Skrót adresu e-mail, który chroni bezpłatny projekt, zostaje do końca swojego okresu (24 miesiące, ", { ref: "account", text: "punkt 3.1" }, ")."]
          ] },
          { p: [{ b: "Skarga:" }, " masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Moniuszki 1A, 00-014 Warszawa, ", { a: "uodo.gov.pl", href: "https://uodo.gov.pl" }, ")."] }
        ] },
        { id: "cookies", number: "11", title: "Ciasteczka i pamięć przeglądarki", blocks: [
          { p: "Używam tylko tego, co jest niezbędne, żeby serwis działał. Na to nie potrzebuję Twojej zgody (art. 399 ust. 3 Prawa komunikacji elektronicznej). Nie używam ciasteczek reklamowych ani śledzących." },
          { table: {
            head: ["Nazwa", "Serwis", "Do czego", "Jak długo"],
            rows: [
              [[{ code: "__Host-factory-session" }], "Mytko Factory", "utrzymanie zalogowania", "30 dni"],
              [[{ code: "__Host-mytko-factory-oauth" }], "Mytko Factory", "bezpieczne logowanie przez Google", "10 minut"],
              [[{ code: "__Host-factory-chat" }], "Mytko Factory", "rozpoznanie Twojej rozmowy z asystentem", "6 miesięcy"],
              ["pamięć przeglądarki (localStorage, IndexedDB)", "Mytko Factory", "szkic briefu ze zdjęciami, niewysłane poprawki, język, podpowiedzi, numer ostatnio pokazanego nagłówka strony głównej", "szkic 30 dni, reszta do wyczyszczenia przez Ciebie"],
              ["pamięć karty przeglądarki (sessionStorage)", "Mytko Factory", "ekran powitalny pokazany raz na wizytę, otwarte zakładki i podpowiedzi w tej karcie", "do zamknięcia karty"],
              ["pamięć przeglądarki (localStorage)", "mytko.dev", "wybrany język, ustawienia wyglądu i ułatwień dostępu, wynik gry na stronie", "do wyczyszczenia przez Ciebie"],
              ["pamięć karty przeglądarki (sessionStorage)", "mytko.dev", "ekran powitalny pokazany raz na wizytę, ostatnie miejsce na liście projektów, język dobrany automatycznie, wejście z linku (np. w Mytko Factory), szkic niewysłanej wiadomości z formularza kontaktu", "do zamknięcia karty, a szkic do wysłania wiadomości"],
              { cells: [[{ code: "_ga" }, ", ", { code: "_ga_<id>" }], "mytko.dev", "Google Analytics, tylko za zgodą", "do 14 miesięcy"], flag: "ga4" }
            ]
          } },
          { p: "Płatność odbywa się na stronie Stripe (checkout.stripe.com). Na tej stronie obowiązują ciasteczka i zasady Stripe. Na factory.mytko.dev nie ładuję skryptów Stripe.", flag: "payments" },
          { ul: [
            [{ b: "Szkic briefu:" }, " zapisuje się w Twojej przeglądarce, żeby nic nie zginęło. Do mnie trafia dopiero po wysłaniu. Przycisk \"Zacznij od nowa\" usuwa go od razu (pamiętaj o tym na wspólnym komputerze)."],
            [{ b: "Podgląd mapy w panelu:" }, " gdy otworzysz ustawienia mapy, podgląd ładuje mapę bezpośrednio z OpenStreetMap (a przy wklejonym kodzie Google z Google). Ci dostawcy dostają wtedy adres IP Twojej przeglądarki i mogą zapisać własne ciasteczka według swoich zasad."],
            [{ b: "Jak to usunąć:" }, " wszystko możesz usunąć w ustawieniach przeglądarki (\"Wyczyść dane witryny\")."]
          ] }
        ] },
        { id: "security", number: "12", title: "Bezpieczeństwo", blocks: [
          { ul: [
            "Połączenia są szyfrowane (HTTPS).",
            "Hasła przechowuję tylko jako bezpieczne skróty.",
            "Sesje i linki zapisuję w postaci skrótów.",
            "Dostęp do serwerów i kopii zapasowych mam tylko ja."
          ] },
          { p: "Jeśli dojdzie do naruszenia ochrony Twoich danych, zgłoszę je Prezesowi UODO w ciągu 72 godzin, a gdy będzie wysokie ryzyko, poinformuję także Ciebie." }
        ] },
        { id: "minors", number: "13", title: "Osoby niepełnoletnie", blocks: [
          { p: "Mytko Factory i mytko.dev może przeglądać każdy. Zamówienie strony składa osoba pełnoletnia albo niepełnoletnia za zgodą rodzica lub opiekuna. Jeśli masz mniej niż 16 lat, opinię możesz dodać tylko za zgodą rodzica." }
        ] },
        { id: "changes", number: "14", title: "Zmiany polityki", blocks: [
          { p: "Gdy zmienię politykę, opublikuję nową wersję z datą. O ważnych zmianach poinformuję zalogowanych klientów e-mailem albo komunikatem w serwisie." },
          { table: {
            head: ["Wersja", "Data", "Co się zmieniło"],
            rows: [
              ["1.0", "1 grudnia 2026", "Pierwsza wersja dla mytko.dev i Mytko Factory"],
              ["1.1", "1 grudnia 2026", "Płatności przez Stripe, umowa i regulamin, zgłoszenia treści i reklamacje, zgoda na pokazanie strony jako przykładu, krótszy czas przechowywania umów, konto do wysłania briefu i jeden bezpłatny projekt (skrót e-maila 24 miesiące)"],
              ["1.2", "3 grudnia 2026", "Import własnych danych z Instagrama lub Facebooka do briefu"],
              ["1.3", "16 grudnia 2026", "Brief można wysłać bez konta; projekt bez konta czeka 3 dni na przypisanie do konta"],
              ["1.4", "21 grudnia 2026", "Statystyki odwiedzin stron klientów (za zgodą odwiedzających, bez plików cookie), dane Google Search Console i zgłaszanie stron przez IndexNow"],
              ["1.5", "21 grudnia 2026", "Statystyki podstawowe stron klientów (liczone na serwerze, bez plików cookie i adresów IP), mapa na stronie (adres wyszukiwany w OpenStreetMap), treści zewnętrzne na stronach klientów, sposób wysłania briefu i koszt pracy AI w zapisie zamówienia"],
              ["1.6", "27 grudnia 2026", "Nowa strona mytko.dev: formularz kontaktowy z automatycznym potwierdzeniem, kody rabatowe i ustawienia zapamiętywane w przeglądarce"],
              ["1.7", "{effective}", "Strona mytko.dev: analiza \"Sprawdź swoją stronę\" i nowe liczniki odwiedzin (pierwsza strona wizyty, źródło z oznaczenia w linku, analizy i raporty, strony pobrane przez roboty AI)"]
            ]
          } }
        ] }
      ]
    },
    uk: {
      title: "Політика конфіденційності",
      subtitle: "Mytko: сайт mytko.dev і Mytko Factory",
      intro: ["Версія {version}, діє з {effective}.", "Обов'язковою є польська версія. Українська та англійська версії є перекладами."],
      unpublished: "дня публікації",
      name: "Українська",
      languages: "Мова",
      sections: [
        { id: "summary", title: "Коротко", blocks: [
          { ul: [
            ["Адміністратор ваших даних: я, ", { b: "Дмитро Рогов" }, ". Я веду Mytko сам, як одна особа."],
            "Я збираю лише те, що потрібно, щоб підготувати, опублікувати й підтримувати ваш сайт і відповідати на ваші повідомлення.",
            [{ b: "Я не продаю ваші дані" }, " і не використовую їх для реклами."],
            ["На factory.mytko.dev і mytko.dev ", { b: "немає файлів cookie для стеження" }, " і немає реклами. Я використовую лише cookie, потрібні для входу в акаунт і для чату."],
            ["Тексти й макет вашого сайту готує ", { b: "штучний інтелект" }, " (Claude від компанії Anthropic). Постачальник ШІ не навчає свої моделі на ваших даних."],
            "Мої сервери розташовані в Європейському Союзі (OVHcloud) і в Польщі. Частина сервісів (ШІ, надсилання e-mail) працює в США, із гарантіями, яких вимагає GDPR.",
            ["Завантажити свої дані й видалити акаунт ви можете самостійно на сторінці ", { b: "Мій акаунт" }, " (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, "). З інших питань пишіть на ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, "."],
            "Ви можете подати скаргу до Голови Управління захисту персональних даних Польщі."
          ] }
        ] },
        { id: "controller", number: "1", title: "Хто є адміністратором ваших даних", blocks: [
          { p: "Адміністратор ваших персональних даних (контролер у розумінні GDPR): я." },
          { address: [
            [{ b: "Дмитро Рогов" }, " (Mytko)"],
            "ul. Ścinawska 24/26, 53-629 Wrocław, Польща",
            ["E-mail з питань персональних даних: ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }],
            ["Телефон: ", { a: "+48 886 198 715", href: "tel:+48886198715" }],
            ["Діловий контакт: ", { a: "hello@mytko.dev", href: "mailto:hello@mytko.dev" }]
          ] },
          { p: "Я дію як фізична особа, що веде незареєстровану підприємницьку діяльність (działalność nierejestrowana), тому не маю податкового номера (NIP) і запису в реєстрі підприємців CEIDG. Коли я зареєструю діяльність, додам тут її дані." },
          { p: "Я не призначав інспектора із захисту даних (DPO), бо в моєму масштабі це не обов'язково. З усіх питань пишіть безпосередньо мені." }
        ] },
        { id: "scope", number: "2", title: "Чого стосується ця політика", blocks: [
          { p: "Ця політика стосується:" },
          { ul: [
            ["сайту ", { b: "mytko.dev" }, " (мій особистий сайт і сайт студії),"],
            ["сервісу ", { b: "Mytko Factory" }, " (factory.mytko.dev, також в українській та англійській версіях), де ви замовляєте й редагуєте сайт,"],
            "листів, які я надсилаю у зв'язку з цими сервісами."
          ] },
          { p: [{ b: "Сайти моїх клієнтів" }, " (адреси *.preview.factory.mytko.dev, *.live.factory.mytko.dev і власні домени клієнтів) мають власні політики конфіденційності. Адміністратором даних людей, які їх відвідують або пишуть через їхні форми, є власник відповідного сайту. Я лише готую й підтримую ці сайти на його доручення (докладніше в ", { ref: "client-sites", text: "пункті 8" }, ")."] },
          { p: ["Правила користування Mytko Factory описує ", { a: "Регламент", href: "https://factory.mytko.dev/uk/rehlament" }, ". Ця політика стосується лише персональних даних."] }
        ] },
        { id: "data", number: "3", title: "Які дані я обробляю, навіщо і на якій підставі", blocks: [], sections: [
          { id: "account", number: "3.1", title: "Акаунт у Mytko Factory", blocks: [
            { ul: [
              [{ b: "Дані:" }, " адреса e-mail, пароль (я зберігаю лише його безпечний хеш, ніколи сам пароль), дати входів і спосіб входу (останні 50). За бажанням: ім'я, телефон, мова листів, налаштування нагадувань, фото профілю."],
              [{ b: "Навіщо:" }, " щоб ви могли входити в акаунт, замовляти й редагувати сайти, а я міг зв'язатися з вами щодо замовлення. Ім'я і телефон із профілю автоматично підставляються в новий бриф."],
              [{ b: "Підстава:" }, " договір про надання послуги (ст. 6 ч. 1 п. b GDPR)."],
              [{ b: "Вхід через Google:" }, " якщо ви оберете цей спосіб, Google передає мені лише підтверджену адресу e-mail вашого акаунта. Я не отримую вашого імені, фото, пароля чи доступу до чогось іншого у вашому акаунті Google (докладніше в ", { ref: "google", text: "пункті 6" }, ")."],
              [{ b: "Фото профілю" }, " бачите лише ви. Публічно воно з'явиться тільки біля вашого відгуку про Mytko Factory, якщо ви його додасте (", { ref: "opinions", text: "пункт 3.6" }, ")."],
              [{ b: "Бриф можна надіслати без акаунта." }, " Проєкт я підготую одразу, але покажу його розмитим. Щоб його відкрити, ви створюєте акаунт або входите в нього з адресою e-mail, вказаною в брифі: тоді проєкт належить вашому акаунту. Якщо протягом 3 днів від підготовки проєкту ви цього не зробите, я видаляю бриф, його фото й проєкт, без нагадувань. Проєкт, надісланий без акаунта, зараховується як ваш безкоштовний проєкт лише тоді, коли ви прив'яжете його до акаунта. Якщо ваш акаунт уже використав безкоштовний проєкт, наступний залишається розмитим і не прив'язується до акаунта, тому я видаляю його через 3 дні, як будь-який неприв'язаний проєкт (наступні проєкти платні відповідно до регламенту та прайс-листа)."],
              { text: [{ b: "Захист безкоштовного проєкту:" }], blocks: [
                { ul: [
                  "Кожен клієнт може отримати один безкоштовний проєкт. Щоб та сама адреса e-mail не отримала другого, я зберігаю хеш цієї адреси (HMAC-SHA256 із секретним ключем). Із самого хешу адресу прочитати неможливо.",
                  "Хеш я зберігаю 24 місяці від першого безкоштовного проєкту, також після видалення акаунта.",
                  "Підстава: мій законний інтерес у запобіганні зловживанням (ст. 6 ч. 1 п. f GDPR)."
                ] }
              ] }
            ] }
          ] },
          { id: "brief", number: "3.2", title: "Бриф і проєкт сайту", blocks: [
            { ul: [
              { text: [{ b: "Дані:" }], blocks: [
                { ul: [
                  "ваші контактні дані (ім'я, e-mail, телефон);",
                  "дані компанії або особи, яку представляє сайт (назва, адреса, години роботи, соцмережі, пропозиція, ціни);",
                  "реєстраційні дані компанії, якщо ви їх вкажете (назва, NIP, REGON, KRS): я опублікую їх у футері та політиці конфіденційності вашого сайту;",
                  "описи, логотип і фото (до 24 у брифі та до 60 у бібліотеці фото), записи блогу, відповіді на додаткові запитання, правки;",
                  "дані інших людей, які ви додаєте самі: команда (імена, ролі, описи, фото), відгуки ваших клієнтів, викладачі занять."
                ] }
              ] },
              [{ b: "Навіщо:" }, " щоб підготувати проєкт сайту, показати вам варіанти, внести правки й опублікувати сайт."],
              [{ b: "Підстава:" }, " договір і дії до його укладення (ст. 6 ч. 1 п. b GDPR)."],
              [{ b: "Чи обов'язково їх надавати?" }, " Контактні дані потрібні, щоб прийняти замовлення. Решту ви надаєте на власний розсуд. Без неї сайт буде просто скромнішим."],
              [{ b: "Дані інших людей:" }, " якщо ви додаєте дані команди, відгуки клієнтів або фото з людьми, переконайтеся, що маєте право їх опублікувати. Я використаю їх лише для того, щоб створити й підтримувати ваш сайт."],
              { text: [{ b: "Завантаження відгуків із Google та інших сервісів:" }], blocks: [
                { ul: [
                  "Якщо ви завантажите скриншоти зі своїми відгуками (наприклад, Google, Booksy, Facebook), ШІ прочитає з них текст відгуків.",
                  "Скриншоти я не зберігаю.",
                  "Я зберігаю лише відгуки, які ви оберете. Прізвища авторів скорочую до ініціала (наприклад, \"Anna K.\")."
                ] }
              ] },
              { text: [{ b: "Імпорт документа або сайту:" }], blocks: [
                { ul: [
                  "Якщо ви додасте файл (наприклад, пропозицію в PDF), я передаю його ШІ, щоб заповнити бриф. Сам файл я не зберігаю.",
                  "Якщо ви вкажете свій теперішній сайт, мій сервер завантажує одну його публічну сторінку й передає текст ШІ. Нічого з неї я не зберігаю."
                ] }
              ] },
              { text: [{ b: "Імпорт даних з Instagram або Facebook:" }], blocks: [
                { ul: [
                  "Ви можете додати файл з експортом власних даних, який завантажите з Instagram або Facebook: ZIP-файл (експорт у форматі JSON). Файл відкривається лише у вашому браузері й не потрапляє на мій сервер.",
                  { text: "З файлу я беру лише дані вашого профілю та дописів:", blocks: [
                    { ul: [
                      "назву, ім'я користувача, опис (біо), категорію, вебсайт, e-mail, телефон, місто або адресу;",
                      "підписи та дати до 30 найновіших дописів."
                    ] },
                    { p: "Я передаю їх як текст ШІ, щоб заповнити бриф. Самі дані при цьому я не зберігаю. Залишається лише те, що потрапить у бриф." }
                  ] },
                  [{ b: "Фото:" }, " до 12 фото з найновіших дописів я зменшую в браузері й додаю до фото брифу. Я зберігаю їх разом із брифом, так само як фото, які ви додаєте самі."],
                  [{ b: "Посилання на профіль:" }, " потрапляє до посилань у брифі."],
                  { text: [{ b: "Чого я ніколи не відкриваю й не надсилаю:" }], blocks: [
                    { ul: [
                      "повідомлень, підписників і підписок, друзів;",
                      "коментарів, вподобань, рекламних даних;",
                      "даних входу та безпеки, пошукових запитів, контактів, пристроїв, місцезнаходжень;",
                      "збережених елементів, історій (stories), дописів інших людей, видалених і заархівованих елементів."
                    ] },
                    { p: "Якщо файл профілю містить дату народження або стать, я не беру їх з файлу й нікуди не надсилаю." }
                  ] },
                  [{ b: "Meta:" }, " я не підключаюся до вашого акаунта в Instagram чи Facebook, а Meta не отримує від мене жодних даних."],
                  [{ b: "Дані інших людей:" }, " підписи й фото дописів можуть стосуватися інших людей. Тоді діє правило з пункту \"Дані інших людей\"."]
                ] }
              ] },
              { text: [{ b: "Диктування опису:" }], blocks: [
                { ul: [
                  "Використовує розпізнавання мовлення у вашому браузері.",
                  "У Chrome запис обробляє Google, у Safari Apple, за їхніми правилами.",
                  "До мене потрапляє лише готовий текст."
                ] }
              ] },
              [{ b: "Видалення проєкту:" }, " проєкт можна будь-коли видалити на сторінці Мій акаунт (не стосується опублікованого сайту). Тоді я видаляю бриф, фото й варіанти. Видалення не відновлює безкоштовного проєкту: хеш адреси e-mail залишається на умовах із ", { ref: "account", text: "пункту 3.1" }, "."]
            ] }
          ] },
          { id: "ai-generation", number: "3.3", title: "Створення сайту за допомогою ШІ", blocks: [
            { p: ["Подробиці в ", { ref: "ai", text: "пункті 5" }, ". Коротко: щоб підготувати тексти, підібрати фото й розставити секції, я передаю зміст брифу постачальнику ШІ. Крім того, ШІ:"] },
            { ul: [
              "шукає в інтернеті публічну інформацію про вашу компанію та галузь (нотатки з цього пошуку я зберігаю разом із проєктом);",
              "переглядає скриншоти готового сайту, щоб знайти помилки."
            ] },
            { p: "Підстава: договір (ст. 6 ч. 1 п. b GDPR)." }
          ] },
          { id: "publishing", number: "3.4", title: "Публікація й підтримка сайту", blocks: [
            { ul: [
              "Прийнятий сайт я публікую за адресою в домені live.factory.mytko.dev або у вашому домені.",
              [{ b: "Сертифікати HTTPS:" }, " їх видає Let's Encrypt. Назви доменів при цьому потрапляють до публічних реєстрів сертифікатів, але без ваших даних."],
              [{ b: "Повідомлення пошуковим системам:" }, " після публікації або зміни сайту я повідомляю його публічну адресу через IndexNow (ним користуються, зокрема, Bing, Yandex, Seznam і Naver), щоб пошукові системи швидше його знайшли. Я передаю лише адреси сторінок, без ваших даних."],
              { text: [{ b: "Мапа на сайті:" }], blocks: [
                { ul: [
                  "Якщо в брифі ви вкажете адресу з вулицею, мій сервер шукає її в сервісі Nominatim (OpenStreetMap Foundation), щоб показати на сайті мапу OpenStreetMap із позначкою. Я передаю лише адресу фірми (вулиця, поштовий індекс, місто), без назви фірми й ваших контактних даних. Результат я зберігаю разом із проєктом, щоб не шукати його повторно.",
                  "Натомість ви можете вставити в панелі посилання або код власної мапи. Коротке посилання Google Maps (maps.app.goo.gl) мій сервер відкриває в Google, щоб прочитати з нього місце. Тоді я передаю лише це посилання.",
                  ["Попередній перегляд у налаштуваннях мапи завантажує мапу безпосередньо з OpenStreetMap або Google. Тоді ваш браузер з'єднується з їхніми серверами (", { ref: "cookies", text: "пункт 11" }, ")."],
                  "Можна також обрати сайт без мапи."
                ] }
              ] },
              { text: [{ b: "Контактна форма на сайті:" }], blocks: [
                { ul: [
                  "Надсилає повідомлення на адресу e-mail із замовлення, доки ви не підтвердите кодом робочу адресу, вказану на сайті.",
                  "Цей код я надсилаю на робочу адресу."
                ] }
              ] },
              [{ b: "Сайт працює, поки триває оплачена підписка." }],
              { text: [{ b: "Якщо платіж не вдасться:" }, " протягом 7 днів я повторюю спробу й прошу вас оновити спосіб оплати. Потім я блокую сайт (він перестає бути доступним за своєю адресою)."], flag: "payments" },
              { text: [{ b: "Якщо ви скасуєте підписку:" }, " сайт працює до кінця оплаченого періоду, а потім я його блокую."], flag: "payments" },
              { text: [{ b: "Після блокування:" }, " дані проєкту я зберігаю ще 6 місяців, щоб ви могли повернутися, а потім видаляю сайт і дані проєкту. Перед цим я кілька разів нагадую про термін."], flag: "payments" },
              { text: [{ b: "Сайти, що порушують закон:" }], blocks: [
                { ul: [
                  "Якщо сайт порушує закон або правила сервісу, я можу його вимкнути.",
                  "Файли такого сайту я тоді зберігаю до 6 місяців, на випадок з'ясування обставин, а потім видаляю."
                ] }
              ] },
              "Підстава: договір (ст. 6 ч. 1 п. b GDPR) і мій законний інтерес у запобіганні зловживанням і захисті від претензій (ст. 6 ч. 1 п. f GDPR)."
            ] }
          ] },
          { id: "chat", number: "3.5", title: "Чат з асистентом (маскотом)", blocks: [
            { ul: [
              [{ b: "Дані:" }, " зміст повідомлень. За бажанням ім'я та e-mail, якщо ви їх вкажете або якщо ви увійшли в акаунт. Також інформація про те, на якій сторінці й на якому етапі замовлення ви перебуваєте."],
              { text: [{ b: "Навіщо:" }, " щоб відповідати на ваші запитання тут і через e-mail."], blocks: [
                { ul: [
                  "На запитання, на які я не відповім одразу, може відповісти ШІ. Такі відповіді позначені.",
                  "Про нове повідомлення я отримую сповіщення на телефон (з іменем і початком повідомлення)."
                ] }
              ] },
              [{ b: "Підстава:" }, " договір або дії до його укладення (ст. 6 ч. 1 п. b GDPR)."],
              [{ b: "Як довго:" }, " 6 місяців від останнього повідомлення або до видалення акаунта. Ви можете попросити видалити раніше."]
            ] }
          ] },
          { id: "opinions", number: "3.6", title: "Відгуки про Mytko Factory", blocks: [
            { ul: [
              [{ b: "Хто може додати:" }, " відгук про свій проєкт додає лише клієнт, який увійшов в акаунт."],
              [{ b: "Що я зберігаю:" }, " ім'я та прізвище, оцінку (1–5 зірок), текст, проєкт, якого він стосується (назва й галузь), і дату згоди."],
              { text: [{ b: "Що є публічним:" }, " після моєї перевірки відгук з'являється на сайті Mytko Factory. Біля нього видно:"], blocks: [
                { ul: [
                  "ваше ім'я та прізвище і фото профілю (якщо воно є);",
                  "назву проєкту та посилання на ваш опублікований сайт."
                ] },
                { p: "Відгук також потрапляє до структурованих даних сторінки, які читають пошукові системи." }
              ] },
              { text: [{ b: "Як я перевіряю відгуки:" }], blocks: [
                { ul: [
                  "Лише на спам і незаконний зміст.",
                  "Я ніколи не відхиляю відгук через низьку оцінку."
                ] }
              ] },
              [{ b: "Сповіщення:" }, " про новий відгук я отримую сповіщення на e-mail і на телефон."],
              [{ b: "Підстава:" }, " ваша згода (ст. 6 ч. 1 п. a GDPR)."],
              [{ b: "Відкликання згоди:" }, " ви можете відкликати її будь-коли, видаливши відгук на сторінці Мій акаунт. Відгук також зникає разом з акаунтом."]
            ] }
          ] },
          { id: "showcase", number: "3.6a", title: "Показ вашого сайту як прикладу", blocks: [
            { ul: [
              [{ b: "Що я роблю:" }, " якщо ви погодитеся (добровільна позначка під час замовлення), я можу показати ваш опублікований сайт як приклад роботи Mytko Factory, з його назвою, скриншотом і посиланням."],
              [{ b: "Підстава:" }, " ваша згода (ст. 6 ч. 1 п. a GDPR)."],
              [{ b: "Відкликання:" }, " згоду можна відкликати будь-коли на сторінці Мій акаунт. Тоді я видаляю приклад протягом 7 днів."]
            ] }
          ] },
          { id: "emails", number: "3.7", title: "Листи e-mail", blocks: [
            { ul: [
              { text: [{ b: "Що я надсилаю:" }], blocks: [
                { ul: [
                  "коди входу та підтвердження адреси;",
                  "якщо ви надіслали бриф без акаунта: лист лише тоді, коли підготовка сайту не вдасться або проєкт чекає на моє рішення (з посиланням на проєкт);",
                  "інформацію про хід замовлення;",
                  "нагадування перед видаленням проєкту (їх можна вимкнути на сторінці акаунта);",
                  "сповіщення на стару адресу, коли ви змінюєте e-mail."
                ] }
              ] },
              [{ b: "Чого я не надсилаю:" }, " розсилок і реклами."],
              [{ b: "Якщо доставка не вдалася:" }, " лист чекає на повторну спробу щонайбільше 24 години."],
              [{ b: "Ваші листи до мене:" }, " листування e-mail я зберігаю у своїй поштовій скриньці. Запити, з яких не виникло замовлення, зберігаю 1 рік. Листування з клієнтами зберігаю 3 роки від завершення співпраці (на випадок претензій)."],
              [{ b: "Підстава:" }, " договір (ст. 6 ч. 1 п. b GDPR) і мій законний інтерес у відповідях на повідомлення та захисті від претензій (ст. 6 ч. 1 п. f GDPR)."]
            ] }
          ] },
          { id: "payments", number: "3.8", title: "Оплати", flag: "payments", blocks: [
            { ul: [
              [{ b: "Як ви платите:" }, " підписку ви оплачуєте через Stripe, на сторінці оплати Stripe (картка, BLIK або інші способи, доступні в Stripe)."],
              [{ b: "Чого я не бачу:" }, " повного номера картки чи даних входу до банку. Ці дані обробляє лише Stripe."],
              [{ b: "Що я обробляю:" }, " ім'я та прізвище або назву компанії, e-mail, суму, дату, статус платежу та тип способу оплати, а також дані, потрібні для документа продажу."],
              { text: [{ b: "Підстава:" }], blocks: [
                { ul: [
                  "виконання договору (ст. 6 ч. 1 п. b GDPR);",
                  "податкові та облікові обов'язки (ст. 6 ч. 1 п. c GDPR)."
                ] }
              ] },
              [{ b: "Як довго:" }, " 5 років від кінця року, в якому було здійснено оплату (цього вимагає податкове законодавство)."],
              [{ b: "Stripe:" }, " Stripe Payments Europe, Ltd. (Ірландія) обробляє платіжні дані частково на моє доручення, а частково як окремий адміністратор, наприклад для запобігання шахрайству та виконання власних юридичних обов'язків. Правила Stripe: ", { a: "stripe.com/privacy", href: "https://stripe.com/privacy" }, "."]
            ] }
          ] },
          { id: "statistics", number: "3.9", title: "Статистика й безпека", blocks: [
            { ul: [
              { text: [{ b: "Статистика Mytko Factory:" }], blocks: [
                { ul: [
                  "Мій сервер рахує відвідування сторінок: щоденну кількість переглядів, мову сторінки та джерело переходу (наприклад, назву пошукової системи або параметр із посилання).",
                  "Він також рахує кроки замовлень за номером замовлення (наприклад, \"бриф надіслано\", \"сайт опубліковано\"), те, чи бриф надіслано з акаунтом, чи без нього, і вартість роботи ШІ для замовлення, без змісту й контактних даних.",
                  "Для цього я не використовую файлів cookie і не зберігаю IP-адрес чи даних браузера. Дані зберігаю 180 днів.",
                  "Маскот анонімно рахує, як часто використовуються поля брифу і скільки в них помилок."
                ] }
              ] },
              { text: [{ b: "Захист від зловживань:" }], blocks: [
                { ul: [
                  "IP-адресу я використовую поточно, у пам'яті сервера, для лімітів спроб (наприклад, входу, надсилання форм і брифів, надісланих без акаунта: щонайбільше 2 на добу з однієї адреси). Я її не зберігаю.",
                  "Сервер не веде журналів відвідувань з IP-адресами.",
                  "Технічні журнали застосунку не містять IP-адрес чи e-mail, мають обмежений розмір і перезаписуються через кілька днів або тижнів."
                ] }
              ] },
              [{ b: "Підстава:" }, " мій законний інтерес у покращенні сервісу та забезпеченні його безпеки (ст. 6 ч. 1 п. f GDPR)."]
            ] }
          ] },
          { id: "mytko-dev", number: "3.10", title: "Сайт mytko.dev", blocks: [
            { ul: [
              [{ b: "Без стеження:" }, " сайт mytko.dev не використовує файлів cookie. Я рахую лише, скільки разів за день відкрили кожну сторінку, скільки візитів почалося на кожній із них, з яких сайтів приходять відвідувачі (лише домен, наприклад google.com, з адреси попередньої сторінки або з позначки в посиланні, наприклад utm_source=chatgpt.com), скільки разів скористалися формою або посиланням на Mytko Factory, а також скільки разів почали аналіз сайту й завантажили його звіт (без адреси сайту, який перевіряли). Я також рахую, скільки разів певну сторінку завантажив робот AI-асистента, пошукової системи або компанії, що навчає моделі AI: зберігаю лише назву, яку робот сам повідомляє (наприклад, GPTBot), і адресу сторінки, нічого про людину, яка могла про неї запитати. Я записую самі числа, без IP-адреси й без нічого, що дозволяє впізнати людину, і видаляю їх через 25 місяців. Якщо ваш браузер просить не відстежувати вас, я взагалі не рахую ваш візит. Ваші налаштування (наприклад, мову й тему) він запам'ятовує лише в пам'яті вашого браузера (", { ref: "cookies", text: "пункт 11" }, ")."],
              { text: [{ b: "Контактна форма:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "Збирає ім'я, e-mail, тему й текст повідомлення. Телефон і код знижки ви вказуєте лише за бажанням. Якщо ви перейшли на сайт за посиланням у Mytko Factory, я дописую це до теми.",
                  "Надання даних добровільне, але без імені, e-mail і тексту я не зможу відповісти.",
                  ["Повідомлення я надсилаю собі e-mail (через мою пошту в OVHcloud) і не зберігаю його на сервері сайту. Як довго я зберігаю листування, описує ", { ref: "emails", text: "пункт 3.7" }, "."],
                  "На вказану адресу я надсилаю автоматичне підтвердження, що повідомлення надійшло. Тексту вашого повідомлення в ньому немає.",
                  "Підстава: дії до укладення договору на ваш запит (ст. 6 ч. 1 п. b GDPR) і мій законний інтерес у відповіді (ст. 6 ч. 1 п. f GDPR)."
                ] }
              ] },
              { text: [{ b: "Код знижки:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "Якщо ви введете у формі дійсний код, я зберігаю в базі на своєму сервері код, ім'я, e-mail, тему й дату, а пізніше також те, чи знижку враховано.",
                  "Роблю це, щоб врахувати знижку і щоб кожен клієнт міг використати код лише один раз.",
                  "Підстава: дії до укладення договору (ст. 6 ч. 1 п. b GDPR) і мій законний інтерес у запобіганні зловживанням (ст. 6 ч. 1 п. f GDPR).",
                  "Ці дані я видаляю через 24 місяці після надсилання форми."
                ] }
              ] },
              { text: [{ b: "Перевірте свій сайт:" }], blocks: [
                { ul: [
                  "На сторінці \"Перевірте свій сайт\" ви вводите лише адресу сайту, без імені й e-mail. Аналіз виконує мій сервер, без AI. Адресу я не надсилаю ні Google, ні жодній іншій компанії.",
                  "Мій сервер і браузер на ньому відкривають вказаний публічний сайт як звичайний відвідувач (також сторінку контактів і політику конфіденційності тієї самої компанії) і представляються як MytkoCheck. У двох окремих спробах браузер відхиляє та приймає файли cookie цього сайту. Власник сайту, який перевіряють, може побачити ці візити у своїй статистиці, але від мене не дізнається, хто про них попросив.",
                  "Результат (адресу, оцінки й знімок першого екрана сайту) я тримаю лише в пам'яті сервера і видаляю щонайпізніше через годину. Я не записую його ні в базу, ні в журнал. Відкрити його може лише той, хто знає його випадковий номер.",
                  "Числа, введені в \"Можлива вигода\", рахує ваш браузер. На сервер вони потрапляють лише під час завантаження звіту PDF, щоб показати їх у ньому. Я не зберігаю ні цих чисел, ні звіту.",
                  "Вашу IP-адресу я використовую лише для ліміту (6 перевірок за 10 хвилин, 30 на добу). Я тримаю її в пам'яті сервера щонайбільше добу і ніде не записую.",
                  "На сайті, який перевіряють, можуть бути дані людей, наприклад ім'я та прізвище, e-mail або податковий номер (NIP) власника компанії, також на знімку першого екрана. Я використовую їх лише для оцінки сайту, і вони зникають разом із результатом.",
                  "Кнопка \"Замовити виправлення\" веде до контактної форми. Нічого не надсилається само.",
                  "Підстава: послуга, про яку ви просите (ст. 6 ч. 1 п. b GDPR), і мій законний інтерес у захисті сервера від зловживань (ліміт), а щодо людей, чиї дані є на сайті, який перевіряють, в оцінці публічно доступного сайту на прохання відвідувача (ст. 6 ч. 1 п. f GDPR)."
                ] }
              ] },
              { text: [{ b: "Google Analytics 4:" }], flag: "ga4", blocks: [
                { ul: [
                  "Я використовую його лише за вашою згодою, наданою у вікні під час першого відвідування (ст. 6 ч. 1 п. a GDPR і ст. 399 польського Закону про електронні комунікації).",
                  "Без згоди я не завантажую жодних скриптів Google.",
                  ["Google Analytics зберігає файли cookie ", { code: "_ga" }, " і ", { code: "_ga_<id>" }, " (до 14 місяців) і передає Google дані про відвідування."],
                  "Дані в Analytics я зберігаю 14 місяців.",
                  "Згоду можна змінити будь-коли за посиланням \"Налаштування cookie\" у футері."
                ] }
              ] }
            ] }
          ] },
          { id: "contract", number: "3.11", title: "Договір, регламент, повідомлення та скарги", blocks: [
            { ul: [
              { text: [{ b: "Укладення договору:" }, " коли ви замовляєте публікацію, я зберігаю доказ укладення договору:"], blocks: [
                { ul: [
                  "дату й час;",
                  "акаунт і e-mail;",
                  "версії прийнятих документів;",
                  "позначені заяви (наприклад, вимогу почати надання послуги до спливу 14 днів)."
                ] },
                { p: "Я також створюю договір у PDF, який ви знайдете на сторінці акаунта та в листі." }
              ] },
              [{ b: "Підстава для договору:" }, " виконання договору (ст. 6 ч. 1 п. b GDPR) і мій законний інтерес у доведенні факту його укладення (ст. 6 ч. 1 п. f GDPR)."],
              [{ b: "Як довго я зберігаю договір:" }, " до 1 року від завершення договору."],
              [{ b: "Прийняття регламенту під час створення акаунта:" }, " я зберігаю дату й версію регламенту."],
              { text: [{ b: "Повідомлення про незаконний вміст:" }, " повідомлення через форму \"Повідомити про вміст\" (адреса сайту, опис, за бажанням ім'я та e-mail) я розглядаю відповідно до Акта про цифрові послуги (DSA)."], blocks: [
                { ul: [
                  "Підстава: юридичний обов'язок (ст. 6 ч. 1 п. c GDPR).",
                  "Як довго: 1 рік від розгляду."
                ] }
              ] },
              { text: [{ b: "Скарги (рекламації):" }], blocks: [
                { ul: [
                  "Підстава: юридичний обов'язок і договір (ст. 6 ч. 1 п. b і c GDPR).",
                  "Як довго: 1 рік від розгляду."
                ] }
              ] }
            ] }
          ] }
        ] },
        { id: "recipients", number: "4", title: "Кому я передаю дані", blocks: [
          { p: "Я не продаю даних і не надаю їх для реклами. Дані потрапляють лише до компаній, які допомагають мені надавати послугу й обробляють їх на моє доручення (обробники), до кількох зовнішніх сервісів, які отримують лише те, що потрібно для певної функції, і діють за власними правилами, а також до державних органів, якщо цього вимагає закон." },
          { table: {
            head: ["Одержувач", "Для чого", "Які дані", "Де"],
            rows: [
              ["OVH SAS (OVHcloud)", "сервери, хостинг сайтів, пошта e-mail", "усі дані сервісу та листування", "ЄС (Франція)"],
              ["Anthropic (Anthropic Ireland Ltd, Anthropic PBC)", "ШІ: тексти, бриф, чат, читання документів і фото, пошук інформації про компанію, перевірка скриншотів", "зміст брифу, повідомлення, надіслані файли й фото", "США, стандартні договірні положення (SCC)"],
              ["Resend Inc.", "надсилання листів (зокрема повідомлень із форм на сайтах клієнтів)", "адреса e-mail, зміст повідомлення", "США, Data Privacy Framework і SCC"],
              ["Google (Google Ireland Ltd, Google LLC)", ["вхід через Google; Search Console для сайтів клієнтів (я отримую дані про пошук їхніх доменів, не надсилаю даних відвідувачів); читання місця з посилання Google Maps, яке ви вставите в налаштуваннях мапи", { flag: "ga4", text: "; Google Analytics на mytko.dev" }], ["адреса e-mail акаунта Google; посилання на мапу, якщо ви його вставите", { flag: "ga4", text: "; дані про відвідування за згодою" }], "ЄС і США, Data Privacy Framework"],
              ["Let's Encrypt (ISRG)", "сертифікати HTTPS", "лише назви доменів", "США"],
              ["IndexNow (api.indexnow.org; зокрема Bing, Yandex, Seznam, Naver)", "повідомлення пошуковим системам про опубліковані сайти", "лише публічні адреси сторінок", "різні країни, зокрема поза ЄС"],
              ["OpenStreetMap Foundation (Nominatim)", "пошук адреси фірми, щоб показати її на мапі сайту", "адреса фірми з брифу (вулиця, поштовий індекс, місто)", "Велика Британія (рішення Європейської комісії про належний рівень захисту) і ЄС; окремий адміністратор"],
              { cells: ["Stripe Payments Europe, Ltd. (і Stripe, Inc.)", "оплата підписки, документи продажу", "ім'я та прізвище або назва, e-mail, платіжні дані", "ЄС (Ірландія) і США, Data Privacy Framework і SCC; для частини даних окремий адміністратор"], flag: "payments" }
            ]
          } },
          { p: "Виплати зі Stripe надходять на мій банківський рахунок у Польщі. Банк не отримує ваших даних, крім тих, що випливають із виплати.", flag: "payments" },
          { p: [{ b: "Мої власні інструменти:" }] },
          { ul: [
            "Панель адміністратора й резервні копії працюють на моєму власному сервері в Польщі. Доступ маю лише я.",
            "Сповіщення на телефон зашифровані від відправника до одержувача. Push-сервіс виробника телефону (Apple) не бачить їхнього змісту.",
            "Я не вставляю даних клієнтів в інструменти ШІ, якими користуюся під час програмування."
          ] },
          { p: [{ b: "Без ваших даних:" }, " стокові фото я беру з Pixabay (Canva Germany GmbH). Туди надсилаю лише пошукові слова, без ваших даних."] }
        ] },
        { id: "ai", number: "5", title: "Штучний інтелект", blocks: [
          { ul: [
            { text: [{ b: "Для чого я використовую ШІ в Mytko Factory:" }], blocks: [
              { ul: [
                "написання текстів сайту й підбір фото;",
                "розташування секцій, спеціальні секції та чернетки записів блогу;",
                "заповнення брифу з вашого опису, документа, теперішнього сайту або експорту даних з Instagram чи Facebook;",
                "додаткові запитання та покращення описів;",
                "описи фото (альтернативний текст);",
                "читання відгуків зі скриншотів;",
                "пошук в інтернеті публічної інформації про вашу компанію та галузь;",
                "перевірка скриншотів готового сайту;",
                "відповіді асистента в чаті."
              ] }
            ] },
            [{ b: "Постачальник:" }, " Claude від Anthropic. Я передаю лише те, чого потребує конкретна функція."],
            [{ b: "Навчання і зберігання:" }, " Anthropic не навчає моделей на даних, надісланих через API. Він зберігає дані до 30 днів, довше лише за підозри зловживання або якщо цього вимагає закон."],
            { text: [{ b: "Позначки:" }], blocks: [
              { ul: [
                "Відповіді ШІ в чаті позначені.",
                "Поля брифу, заповнені ШІ, позначені для перевірки.",
                "Сайти, підготовлені в Mytko Factory, мають у коді позначку про те, що їхній зміст створено за допомогою ШІ."
              ] }
            ] },
            [{ b: "Рішення:" }, " я не ухвалюю щодо вас рішень, що ґрунтуються виключно на автоматизованій обробці й мають юридичні наслідки або подібним чином істотно на вас впливають. Про замовлення, публікацію та відгуки вирішую я."]
          ] }
        ] },
        { id: "google", number: "6", title: "Дані з акаунта Google", blocks: [
          { ul: [
            [{ b: "Що я отримую:" }, " якщо ви входите через Google, Mytko Factory отримує лише підтверджену адресу e-mail вашого акаунта (області доступу ", { code: "openid" }, " і ", { code: "email" }, ")."],
            [{ b: "Як я її використовую:" }, " лише для створення акаунта та входу. Я нікому її не передаю й не використовую для реклами чи навчання моделей ШІ."],
            [{ b: "Видалення:" }, " адресу я видаляю разом з акаунтом."],
            [{ b: "Відкликання доступу:" }, " доступ можна будь-коли відкликати на сторінці ", { a: "myaccount.google.com/permissions", href: "https://myaccount.google.com/permissions" }, "."]
          ] },
          { p: [{ lang: "en", text: "The use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements." }, " Використання інформації, отриманої з API Google, відповідає Google API Services User Data Policy, зокрема вимогам \"Limited Use\"."] },
          { p: "Той самий проєкт Google (\"Mytko\") обслуговує також мій приватний інструмент із календарем. Ним користуюся лише я, на власному акаунті, і він не обробляє даних користувачів Mytko Factory." }
        ] },
        { id: "transfers", number: "7", title: "Передавання даних за межі Європейської економічної зони", blocks: [
          { p: "Anthropic, Resend, Google і Stripe обробляють частину даних у США:" },
          { ul: [
            [{ b: "Resend, Google і Stripe:" }, " на підставі рішення Європейської комісії про належний рівень захисту (EU-US Data Privacy Framework), а Stripe додатково на підставі стандартних договірних положень."],
            [{ b: "Anthropic:" }, " на підставі стандартних договірних положень, затверджених Європейською комісією."]
          ] },
          { p: [{ b: "OpenStreetMap Foundation:" }, " адресу фірми для мапи я передаю до Великої Британії на підставі рішення Європейської комісії про належний рівень захисту даних у Великій Британії."] },
          { p: ["Копію гарантій можна отримати, написавши на ", { a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }, "."] }
        ] },
        { id: "client-sites", number: "8", title: "Сайти клієнтів, форми й статистика: обробка на доручення", blocks: [
          { ul: [
            [{ b: "Роль:" }, " коли я готую й підтримую сайт клієнта, я обробляю дані його відвідувачів на доручення власника сайту (ст. 28 GDPR). Адміністратором є власник сайту, а його дані та правила вказано в політиці конфіденційності відповідного сайту."],
            [{ b: "Хостинг:" }, " сервер не веде журналів відвідувань з IP-адресами."],
            { text: [{ b: "Повідомлення з форми:" }], blocks: [
              { ul: [
                "Я передаю їх e-mail (через Resend) на адресу власника сайту. На сервері я їх не зберігаю.",
                "Повідомлення, яке не вдалося доставити, зберігаю до 30 днів, щоб повторити надсилання.",
                "Для захисту від спаму сервер 24 години пам'ятає хеш надісланого змісту (без самого змісту).",
                "Повідомлення з великою кількістю посилань або повторні можуть бути відхилені."
              ] }
            ] },
            { text: [{ b: "Базова статистика:" }], blocks: [
              { ul: [
                "Працює на кожному опублікованому сайті, поки власник сайту не вимкне її в панелі. Їй не потрібні скрипт на сайті, файли cookie чи вікно згоди.",
                "Її рахує мій сервер з даних про відкриті сторінки. IP-адресу та заголовки, що ідентифікують, я видаляю до того, як щось буде пораховано. З опису браузера я зчитую лише тип пристрою й не зберігаю його.",
                "Я зберігаю лише зведені щоденні цифри: перегляди й входи за сторінкою, типом пристрою (телефон, планшет, комп'ютер) і джерелом входу (назва сайту, з якого прийшов перехід, наприклад google.com, або параметри кампанії). Немає запису окремого відвідування чи будь-якого ідентифікатора, тож за цими цифрами неможливо нікого розпізнати.",
                "Я не рахую роботів, файлів, помилок і входів власника сайту з панелі Mytko Factory.",
                "Окремих записів я не зберігаю. Лише коли застосунок тимчасово вимкнено (наприклад, під час оновлення), записи, уже без IP-адреси, потрапляють до системного журналу сервера обмеженого розміру, який сам себе перезаписує.",
                "Цифри я зберігаю 25 місяців на серверах у ЄС (OVHcloud), а в зашифрованих резервних копіях до 6 місяців довше. Я видаляю їх разом із проєктом або коли власник сайту видалить їх у панелі.",
                "Підставою з боку власника сайту є його законний інтерес знати, як використовується сайт (ст. 6 ч. 1 п. f GDPR). Про це повідомляє політика конфіденційності сайту."
              ] }
            ] },
            { text: [{ b: "Статистика відвідувань (Mytko Factory Analytics):" }], blocks: [
              { ul: [
                "Працює лише тоді, коли власник сайту її ввімкне, і лише після згоди відвідувача у вікні згоди на сайті. Без згоди скрипт статистики взагалі не запускається.",
                "Я не використовую файлів cookie. Випадковий ідентифікатор зберігається лише в цій вкладці браузера й зникає після її закриття.",
                "Я зберігаю: переглянуті сторінки, джерело відвідування (сайт, з якого прийшов перехід, параметри кампанії), тип пристрою, сімейство браузера й системи, час, а також кліки, наприклад на номер телефону, і надсилання форми (без змісту повідомлення). Я не зберігаю IP-адреси й повних даних браузера.",
                "Відвідування одного дня пов'язує лише зашифрований хеш ідентифікатора вкладки. За ним неможливо розпізнати людину чи пов'язати відвідування різних сайтів.",
                "Детальні записи я зберігаю 180 днів, а зведену щоденну статистику (без жодного ідентифікатора) 25 місяців. Дані зберігаються на серверах у ЄС (OVHcloud) і в зашифрованих резервних копіях у Польщі.",
                "Статистику бачить лише власник сайту у своїй панелі. Я не використовую її для власних цілей."
              ] }
            ] },
            [{ b: "Google Search Console:" }, " якщо власник сайту ввімкне цю функцію, я отримую від Google зведені дані про пошук його сайту (запити, агреговані Google, кліки, покази, стан індексування). Вони не містять даних про відвідувачів. Я зберігаю їх до 25 місяців, а в разі вимкнення функції або видалення проєкту видаляю."],
            { text: [{ b: "Мапи та інший зовнішній вміст:" }], blocks: [
              { ul: [
                "Сайт з адресою фірми за замовчуванням показує мапу OpenStreetMap. Власник сайту може обрати власну мапу (Google Maps або OpenStreetMap) або сайт без мапи. Сайт може також показувати відео (YouTube, Vimeo) і календар бронювання (Calendly).",
                "Такий вміст завантажується лише після кліку відвідувача або після його згоди на зовнішній вміст у вікні згоди. До цього сайт не з'єднується з їхніми постачальниками.",
                "Після цього браузер відвідувача з'єднується безпосередньо з постачальником, який отримує його IP-адресу й може зберегти власні файли cookie. Постачальник обробляє ці дані за власними правилами. Постачальників перелічує політика конфіденційності сайту."
              ] }
            ] },
            [{ b: "Контакт для відвідувачів:" }, " з питань своїх даних звертайтеся до власника сайту. Ви також можете написати мені, і я передам справу."]
          ] }
        ] },
        { id: "retention", number: "9", title: "Як довго я зберігаю дані", blocks: [
          { table: {
            head: ["Дані", "Як довго"],
            rows: [
              ["Акаунт", "до видалення вами; через 12 місяців без входу я його видаляю (нагадування надсилаю за місяць), якщо у вас немає працюючого сайту"],
              ["Непідтверджена реєстрація", "7 днів"],
              ["Проєкт до публікації (бриф, фото, варіанти)", "30 днів від підготовки сайту (один раз можна продовжити на 30 днів), потім видаляю; короткий запис замовлення (номер, назва, дати, чи бриф надіслано з акаунтом, вартість роботи ШІ) зберігається 12 місяців"],
              ["Бриф, фото й проєкт, надіслані без акаунта", "3 дні від підготовки проєкту, якщо ви не створите акаунт і не ввійдете в нього; після прив'язки до акаунта як будь-який проєкт"],
              ["Опублікований сайт", ["поки триває оплачена підписка", { flag: "payments", text: "; після невдалого платежу (7 днів) або після кінця періоду після скасування блокування, а через 6 місяців від блокування видалення" }]],
              ["Сайт, вимкнений через порушення закону", "до 6 місяців"],
              ["Бриф, збережений \"на потім\"", "30 днів від останньої зміни"],
              ["Чернетка брифу у вашому браузері", "30 днів, на вашому пристрої"],
              ["Чат з асистентом", "6 місяців від останнього повідомлення"],
              ["Відгук про Mytko Factory, фото профілю", "до видалення вами або видалення акаунта"],
              ["Листування e-mail", "запити: 1 рік; клієнти: 3 роки від завершення співпраці"],
              ["Коди з листів", "10 хвилин"],
              ["Статистика", "180 днів"],
              ["Недоставлені листи й повідомлення з форм", "24 години (листи до вас), 30 днів (форми на сайтах клієнтів)"],
              { cells: ["Платежі та документи продажу", "5 років від кінця року оплати (податковий обов'язок)"], flag: "payments" },
              ["Договір (PDF) і доказ його укладення", "1 рік від завершення договору"],
              ["Повідомлення про вміст і скарги", "1 рік від розгляду"],
              ["Згода на показ сайту як прикладу", "до відкликання згоди або завершення договору"],
              ["Хеш адреси e-mail (захист безкоштовного проєкту)", "24 місяці від першого безкоштовного проєкту, також після видалення акаунта"],
              { cells: ["Код знижки, введений у формі на mytko.dev (код, ім'я, e-mail, тема, дата)", "24 місяці після надсилання форми"], flag: "mytkoDevForm" },
              ["Аналіз сайту на mytko.dev (адреса, результат, знімок першого екрана)", "до 1 години, лише в пам'яті сервера; звіт PDF і числа з \"Можлива вигода\" я не зберігаю"],
              ["Резервні копії", "до 6 місяців; видалені дані зникають із копій щонайпізніше після цього строку"],
              ["Дані в постачальника ШІ", "до 30 днів"],
              ["Базова статистика сайтів клієнтів (на доручення власника сайту)", "зведені щоденні цифри 25 місяців; видаляються разом із проєктом або власником сайту в панелі"],
              ["Статистика відвідувань сайтів клієнтів (на доручення власника сайту)", "детальні записи 180 днів, зведена щоденна статистика 25 місяців; видаляється разом із проєктом або на вимогу власника сайту"],
              ["Дані Google Search Console сайтів клієнтів", "до 25 місяців; видаляються в разі вимкнення функції або видалення проєкту"]
            ]
          } }
        ] },
        { id: "rights", number: "10", title: "Ваші права", blocks: [
          { p: "Ви маєте право:" },
          { ul: [
            ["на ", { b: "доступ" }, " до своїх даних і отримання їх копії;"],
            ["на ", { b: "виправлення" }, " даних;"],
            ["на ", { b: "видалення" }, " даних;"],
            ["на ", { b: "обмеження" }, " обробки;"],
            ["на ", { b: "перенесення" }, " даних;"],
            [{ b: "відкликати згоду" }, " будь-коли (стосується відгуків, показу сайту як прикладу", { flag: "ga4", text: " та Google Analytics" }, "). Це не впливає на законність того, що відбувалося до відкликання."]
          ] },
          { p: [{ b: "Право на заперечення." }, " Якщо я обробляю ваші дані на підставі свого законного інтересу (статистика, безпека, листування), ви можете будь-коли заперечити з причин, пов'язаних із вашою особливою ситуацією. Тоді я припиню їх обробляти, якщо не доведу вагомих підстав або якщо дані не потрібні мені для захисту від претензій."] },
          { p: [{ b: "Як скористатися правами:" }] },
          { ul: [
            ["На сторінці ", { b: "Мій акаунт" }, " (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, ") ви самостійно завантажите свої дані й видалите акаунт."],
            "Якщо ваш сайт опубліковано, напишіть мені: спочатку я його вимкну, а потім видалю акаунт.",
            ["З інших питань пишіть на ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, ". Я відповім протягом місяця. Я можу попросити підтвердити, що акаунт належить вам."],
            [{ flag: "payments", text: "Платіжні дані та документи продажу я мушу зберігати 5 років і після видалення акаунта, бо цього вимагає податкове законодавство. " }, "Хеш адреси e-mail, який захищає безкоштовний проєкт, залишається до кінця свого строку (24 місяці, ", { ref: "account", text: "пункт 3.1" }, ")."]
          ] },
          { p: [{ b: "Скарга:" }, " ви маєте право подати скаргу до Голови Управління захисту персональних даних (Prezes Urzędu Ochrony Danych Osobowych, ul. Moniuszki 1A, 00-014 Warszawa, Польща, ", { a: "uodo.gov.pl", href: "https://uodo.gov.pl" }, ")."] }
        ] },
        { id: "cookies", number: "11", title: "Файли cookie та пам'ять браузера", blocks: [
          { p: "Я використовую лише те, без чого сервіс не працюватиме. Для цього ваша згода не потрібна (ст. 399 ч. 3 польського Закону про електронні комунікації). Рекламних чи стежувальних файлів cookie я не використовую." },
          { table: {
            head: ["Назва", "Сервіс", "Для чого", "Як довго"],
            rows: [
              [[{ code: "__Host-factory-session" }], "Mytko Factory", "збереження входу в акаунт", "30 днів"],
              [[{ code: "__Host-mytko-factory-oauth" }], "Mytko Factory", "безпечний вхід через Google", "10 хвилин"],
              [[{ code: "__Host-factory-chat" }], "Mytko Factory", "розпізнавання вашої розмови з асистентом", "6 місяців"],
              ["пам'ять браузера (localStorage, IndexedDB)", "Mytko Factory", "чернетка брифу з фото, ненадіслані правки, мова, підказки, номер останнього показаного заголовка головної сторінки", "чернетка 30 днів, решта до очищення вами"],
              ["пам'ять вкладки браузера (sessionStorage)", "Mytko Factory", "вітальний екран, показаний один раз за відвідування, відкриті вкладки й підказки в цій вкладці", "до закриття вкладки"],
              ["пам'ять браузера (localStorage)", "mytko.dev", "обрана мова, налаштування вигляду та доступності, результат гри на сайті", "до очищення вами"],
              ["пам'ять вкладки браузера (sessionStorage)", "mytko.dev", "вітальний екран, показаний один раз за відвідування, останнє місце у списку проєктів, автоматично дібрана мова, перехід за посиланням (наприклад, у Mytko Factory), чернетка ненадісланого повідомлення з контактної форми", "до закриття вкладки, а чернетка до надсилання повідомлення"],
              { cells: [[{ code: "_ga" }, ", ", { code: "_ga_<id>" }], "mytko.dev", "Google Analytics, лише за згодою", "до 14 місяців"], flag: "ga4" }
            ]
          } },
          { p: "Оплата відбувається на сторінці Stripe (checkout.stripe.com). На цій сторінці діють файли cookie та правила Stripe. На factory.mytko.dev я не завантажую скриптів Stripe.", flag: "payments" },
          { ul: [
            [{ b: "Чернетка брифу:" }, " зберігається у вашому браузері, щоб нічого не загубилося. До мене вона потрапляє лише після надсилання. Кнопка \"Почати спочатку\" одразу її видаляє (пам'ятайте про це на спільному комп'ютері)."],
            [{ b: "Попередній перегляд мапи в панелі:" }, " коли ви відкриєте налаштування мапи, попередній перегляд завантажує мапу безпосередньо з OpenStreetMap (а з вставленим кодом Google з Google). Тоді ці постачальники отримують IP-адресу вашого браузера й можуть зберегти власні файли cookie за своїми правилами."],
            [{ b: "Як це видалити:" }, " усе це можна видалити в налаштуваннях браузера (\"Очистити дані сайту\")."]
          ] }
        ] },
        { id: "security", number: "12", title: "Безпека", blocks: [
          { ul: [
            "З'єднання зашифровані (HTTPS).",
            "Паролі я зберігаю лише у вигляді безпечних хешів.",
            "Сесії та посилання зберігаю у вигляді хешів.",
            "Доступ до серверів і резервних копій маю лише я."
          ] },
          { p: "Якщо станеться порушення захисту ваших даних, я повідомлю про це Голову Управління захисту персональних даних протягом 72 годин, а за високого ризику повідомлю також вас." }
        ] },
        { id: "minors", number: "13", title: "Неповнолітні", blocks: [
          { p: "Переглядати Mytko Factory і mytko.dev може кожен. Замовлення сайту оформлює повнолітня особа або неповнолітня за згодою батьків чи опікуна. Якщо вам менше 16 років, відгук можна додати лише за згодою батьків." }
        ] },
        { id: "changes", number: "14", title: "Зміни політики", blocks: [
          { p: "Коли я змінюю політику, я публікую нову версію з датою. Про важливі зміни я повідомлю клієнтів, які мають акаунт, листом або повідомленням у сервісі." },
          { table: {
            head: ["Версія", "Дата", "Що змінилося"],
            rows: [
              ["1.0", "1 грудня 2026 р.", "Перша версія для mytko.dev і Mytko Factory"],
              ["1.1", "1 грудня 2026 р.", "Оплата через Stripe, договір і регламент, повідомлення про вміст і скарги, згода на показ сайту як прикладу, коротший строк зберігання договорів, акаунт для надсилання брифу й один безкоштовний проєкт (хеш e-mail 24 місяці)"],
              ["1.2", "3 грудня 2026 р.", "Імпорт власних даних з Instagram або Facebook до брифу"],
              ["1.3", "16 грудня 2026 р.", "Бриф можна надіслати без акаунта; проєкт без акаунта чекає 3 дні на прив'язку до акаунта"],
              ["1.4", "21 грудня 2026 р.", "Статистика відвідувань сайтів клієнтів (за згодою відвідувачів, без файлів cookie), дані Google Search Console і повідомлення про сайти через IndexNow"],
              ["1.5", "21 грудня 2026 р.", "Базова статистика сайтів клієнтів (рахується на сервері, без файлів cookie та IP-адрес), мапа на сайті (адреса шукається в OpenStreetMap), зовнішній вміст на сайтах клієнтів, спосіб надсилання брифу й вартість роботи ШІ в записі замовлення"],
              ["1.6", "27 грудня 2026 р.", "Новий сайт mytko.dev: контактна форма з автоматичним підтвердженням, коди знижок і налаштування, що запам'ятовуються в браузері"],
              ["1.7", "{effective}", "Сайт mytko.dev: аналіз \"Перевірте свій сайт\" і нові лічильники відвідувань (перша сторінка візиту, джерело з позначки в посиланні, аналізи та звіти, сторінки, завантажені роботами AI)"]
            ]
          } }
        ] }
      ]
    },
    en: {
      title: "Privacy policy",
      subtitle: "Mytko: the mytko.dev website and Mytko Factory",
      intro: ["Version {version}, effective from {effective}.", "The Polish version is binding. The Ukrainian and English versions are translations."],
      unpublished: "the publication date",
      name: "English",
      languages: "Language",
      sections: [
        { id: "summary", title: "In short", blocks: [
          { ul: [
            ["The controller of your data is me, ", { b: "Dmytro Rohov" }, ". I run Mytko on my own, as one person."],
            "I collect only what I need to prepare, publish and maintain your website and to answer your messages.",
            [{ b: "I do not sell your data" }, " and I do not use it for advertising."],
            ["factory.mytko.dev and mytko.dev have ", { b: "no tracking cookies" }, " and no ads. I only use the cookies needed for signing in and for the chat."],
            ["The texts and layout of your website are prepared by ", { b: "artificial intelligence" }, " (Claude by Anthropic). The AI provider does not train its models on your data."],
            "My servers are in the European Union (OVHcloud) and in Poland. Some services (AI, e-mail delivery) run in the USA, with the safeguards required by the GDPR.",
            ["You can download your data and delete your account yourself on the ", { b: "My account" }, " page (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, "). For anything else, write to ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, "."],
            "You may lodge a complaint with the President of the Personal Data Protection Office (Poland)."
          ] }
        ] },
        { id: "controller", number: "1", title: "Who is the controller of your data", blocks: [
          { p: "The controller of your personal data is me:" },
          { address: [
            [{ b: "Dmytro Rohov" }, " (Mytko)"],
            "ul. Ścinawska 24/26, 53-629 Wrocław, Poland",
            ["E-mail for personal data matters: ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }],
            ["Phone: ", { a: "+48 886 198 715", href: "tel:+48886198715" }],
            ["Business contact: ", { a: "hello@mytko.dev", href: "mailto:hello@mytko.dev" }]
          ] },
          { p: "I act as a natural person running an unregistered business activity (działalność nierejestrowana), so I have no tax identification number (NIP) and no entry in the Polish business register (CEIDG). When I register the business, I will add its details here." },
          { p: "I have not appointed a data protection officer (DPO), because at my scale it is not required. For all matters, write directly to me." }
        ] },
        { id: "scope", number: "2", title: "What this policy covers", blocks: [
          { p: "This policy covers:" },
          { ul: [
            ["the ", { b: "mytko.dev" }, " website (my personal and studio website),"],
            ["the ", { b: "Mytko Factory" }, " service (factory.mytko.dev, including its Ukrainian and English versions), where you order and edit a website,"],
            "the e-mails I send in connection with these services."
          ] },
          { p: [{ b: "My clients' websites" }, " (addresses *.preview.factory.mytko.dev, *.live.factory.mytko.dev and clients' own domains) have their own privacy policies. The controller of the data of people who visit them or write through their forms is the owner of that website. I only prepare and maintain these websites on the owner's behalf (more in ", { ref: "client-sites", text: "section 8" }, ")."] },
          { p: ["The rules for using Mytko Factory are set out in the ", { a: "Terms of Service", href: "https://factory.mytko.dev/en/terms" }, ". This policy covers personal data only."] }
        ] },
        { id: "data", number: "3", title: "What data I process, why, and on what legal basis", blocks: [], sections: [
          { id: "account", number: "3.1", title: "Mytko Factory account", blocks: [
            { ul: [
              [{ b: "Data:" }, " e-mail address, password (I only store a secure hash of it, never the password itself), sign-in dates and sign-in method (the last 50). Optional: name, phone, e-mail language, reminder settings, profile picture."],
              [{ b: "Why:" }, " so that you can sign in, order and edit websites, and so that I can contact you about your order. The name and phone from your profile are filled in automatically in a new brief."],
              [{ b: "Legal basis:" }, " the service contract (Art. 6(1)(b) GDPR)."],
              [{ b: "Sign in with Google:" }, " if you choose this option, Google gives me only the confirmed e-mail address of your account. I do not receive your name, photo, password or access to anything else in your Google account (details in ", { ref: "google", text: "section 6" }, ")."],
              [{ b: "Your profile picture" }, " is visible only to you. It is shown publicly only next to your opinion about Mytko Factory, if you add one (", { ref: "opinions", text: "section 3.6" }, ")."],
              [{ b: "You can send the brief without an account." }, " I prepare the project right away, but show it blurred. To reveal it, you create an account or sign in with the e-mail address given in the brief: the project then belongs to your account. If you do not do this within 3 days of the project's preparation, I delete the brief, its photos and the project, without reminders. A project sent without an account counts as your free project only once you assign it to your account. If your account has already used its free project, the next one stays blurred and is not assigned to the account, so I delete it after 3 days like any unassigned project (further projects are paid under the terms of service and the price list)."],
              { text: [{ b: "Protecting the free project:" }], blocks: [
                { ul: [
                  "Each client can get one free project. So that the same e-mail address does not get a second one, I keep a hash of that address (HMAC-SHA256 with a secret key). The address cannot be read from the hash itself.",
                  "I keep the hash for 24 months from the first free project, also after the account is deleted.",
                  "Legal basis: my legitimate interest in preventing abuse (Art. 6(1)(f) GDPR)."
                ] }
              ] }
            ] }
          ] },
          { id: "brief", number: "3.2", title: "Brief and website project", blocks: [
            { ul: [
              { text: [{ b: "Data:" }], blocks: [
                { ul: [
                  "your contact details (name, e-mail, phone);",
                  "details of the business or person the website presents (name, address, opening hours, social media, offer, prices);",
                  "the business registration details, if you provide them (name, NIP, REGON, KRS): I publish them in the footer and the privacy policy of your website;",
                  "descriptions, logo and photos (up to 24 in the brief and up to 60 in the photo library), blog posts, answers to follow-up questions, revisions;",
                  "data of other people that you add yourself: your team (names, roles, descriptions, photos), your customers' reviews, class instructors."
                ] }
              ] },
              [{ b: "Why:" }, " to prepare the website design, show you the variants, make revisions and publish the website."],
              [{ b: "Legal basis:" }, " the contract and steps taken before entering into it (Art. 6(1)(b) GDPR)."],
              [{ b: "Do I have to provide them?" }, " Contact details are needed to accept an order. The rest is up to you. Without it, the website will simply be more modest."],
              [{ b: "Data of other people:" }, " if you add your team's details, customer reviews or photos showing people, make sure you are allowed to publish them. I use them only to build and maintain your website."],
              { text: [{ b: "Importing reviews from Google and other services:" }], blocks: [
                { ul: [
                  "If you upload screenshots of your reviews (e.g. Google, Booksy, Facebook), the AI reads the text of the reviews from them.",
                  "I do not store the screenshots.",
                  "I store only the reviews you choose. I shorten the authors' surnames to an initial (e.g. \"Anna K.\")."
                ] }
              ] },
              { text: [{ b: "Importing a document or a website:" }], blocks: [
                { ul: [
                  "If you add a file (e.g. an offer in PDF), I pass it to the AI to fill in the brief. I do not save the file itself.",
                  "If you point to your current website, my server downloads one public page of it and passes its text to the AI. I do not keep anything from it."
                ] }
              ] },
              { text: [{ b: "Importing your data from Instagram or Facebook:" }], blocks: [
                { ul: [
                  "You can add a file with the export of your own data, which you download from Instagram or Facebook: a ZIP file (the export in JSON format). The file is opened only in your browser and never reaches my server.",
                  { text: "From the file I take only data from your profile and posts:", blocks: [
                    { ul: [
                      "name, username, description (bio), category, website, e-mail, phone, city or address;",
                      "captions and dates of up to the 30 newest posts."
                    ] },
                    { p: "I pass them as text to the AI to fill in the brief. I do not save this data itself. Only what ends up in the brief stays." }
                  ] },
                  [{ b: "Photos:" }, " up to 12 photos from the newest posts are made smaller in your browser and added to the brief's photos. I keep them together with the brief, just like the photos you add yourself."],
                  [{ b: "Profile link:" }, " it goes into the brief's links."],
                  { text: [{ b: "What I never open or send:" }], blocks: [
                    { ul: [
                      "messages, followers and following, friends;",
                      "comments, likes, ads data;",
                      "login and security data, searches, contacts, devices, locations;",
                      "saved items, stories, other people's posts, deleted and archived items."
                    ] },
                    { p: "If the profile file contains your birthday or gender, I do not take them from the file or send them anywhere." }
                  ] },
                  [{ b: "Meta:" }, " I do not connect to your Instagram or Facebook account, and Meta receives no data from me."],
                  [{ b: "Data of other people:" }, " post captions and photos may concern other people. The \"Data of other people\" rule above then applies."]
                ] }
              ] },
              { text: [{ b: "Dictating a description:" }], blocks: [
                { ul: [
                  "This uses speech recognition in your browser.",
                  "In Chrome the recording is processed by Google, in Safari by Apple, under their own terms.",
                  "Only the finished text reaches me."
                ] }
              ] },
              [{ b: "Deleting a project:" }, " you can delete a project at any time on the My account page (this does not apply to a published website). I then delete the brief, photos and variants. Deleting it does not restore the free project: the e-mail address hash stays on the terms in ", { ref: "account", text: "section 3.1" }, "."]
            ] }
          ] },
          { id: "ai-generation", number: "3.3", title: "Website generation by AI", blocks: [
            { p: ["Details in ", { ref: "ai", text: "section 5" }, ". In short: to prepare the texts, choose photos and arrange sections, I pass the content of the brief to the AI provider. The AI also:"] },
            { ul: [
              "searches the internet for public information about your business and industry (I save the notes from this search with the project);",
              "looks at screenshots of the finished website to catch errors."
            ] },
            { p: "Legal basis: the contract (Art. 6(1)(b) GDPR)." }
          ] },
          { id: "publishing", number: "3.4", title: "Publishing and maintaining the website", blocks: [
            { ul: [
              "I publish an accepted website at an address in the live.factory.mytko.dev domain or in your own domain.",
              [{ b: "HTTPS certificates:" }, " they are issued by Let's Encrypt. The domain names are added to public certificate logs, but without your data."],
              [{ b: "Notifying search engines:" }, " after a website is published or changed, I submit its public address through IndexNow (used by Bing, Yandex, Seznam and Naver, among others), so that search engines find it sooner. I pass on only page addresses, without your data."],
              { text: [{ b: "Map on the website:" }], blocks: [
                { ul: [
                  "If your brief gives an address with a street, my server looks it up in the Nominatim service (OpenStreetMap Foundation) to show an OpenStreetMap map with a pin on the website. I pass on only the business address (street, postcode, city), without the business name or your contact details. I keep the result with the project so that it is not looked up again.",
                  "Instead, you can paste a link to your own map or its code in the panel. My server opens a short Google Maps link (maps.app.goo.gl) at Google to read the place from it. Only that link is passed on.",
                  ["The preview in the map settings loads the map directly from OpenStreetMap or Google. Your browser then connects to their servers (", { ref: "cookies", text: "section 11" }, ")."],
                  "You can also choose a website without a map."
                ] }
              ] },
              { text: [{ b: "Contact form on the website:" }], blocks: [
                { ul: [
                  "It sends messages to the e-mail address from the order until you confirm, with a code, the business address shown on the website.",
                  "I send this code to the business address."
                ] }
              ] },
              [{ b: "The website runs as long as the paid subscription continues." }],
              { text: [{ b: "If a payment fails:" }, " for 7 days I retry it and ask you to update your payment method. Then I block the website (it stops being available at its address)."], flag: "payments" },
              { text: [{ b: "If you cancel the subscription:" }, " the website runs until the end of the paid period, and then I block it."], flag: "payments" },
              { text: [{ b: "After blocking:" }, " I keep the project data for another 6 months so that you can come back, and then I delete the website and the project data. Before that, I remind you of the deadline several times."], flag: "payments" },
              { text: [{ b: "Websites that break the law:" }], blocks: [
                { ul: [
                  "If a website breaks the law or the terms of service, I may take it down.",
                  "I then keep its files for up to 6 months, in case clarification is needed, and then delete them."
                ] }
              ] },
              "Legal basis: the contract (Art. 6(1)(b) GDPR) and my legitimate interest in preventing abuse and defending against claims (Art. 6(1)(f) GDPR)."
            ] }
          ] },
          { id: "chat", number: "3.5", title: "Chat with the assistant (the mascot)", blocks: [
            { ul: [
              [{ b: "Data:" }, " the content of messages. Optionally your name and e-mail, if you provide them or if you are signed in. Also which page you are on and at which stage of the order."],
              { text: [{ b: "Why:" }, " to answer your questions, here and by e-mail."], blocks: [
                { ul: [
                  "Questions I cannot answer right away may be answered by the AI. Such answers are marked.",
                  "I get a notification on my phone about a new message (with the name and the beginning of the message)."
                ] }
              ] },
              [{ b: "Legal basis:" }, " the contract or steps taken before entering into it (Art. 6(1)(b) GDPR)."],
              [{ b: "How long:" }, " 6 months from the last message or until the account is deleted. You can ask for earlier deletion."]
            ] }
          ] },
          { id: "opinions", number: "3.6", title: "Opinions about Mytko Factory", blocks: [
            { ul: [
              [{ b: "Who can add one:" }, " only a signed-in client can add an opinion about their own project."],
              [{ b: "What I store:" }, " name and surname, rating (1–5 stars), text, the project it concerns (name and industry), and the date of consent."],
              { text: [{ b: "What is public:" }, " after I check it, the opinion appears on the Mytko Factory website. It shows:"], blocks: [
                { ul: [
                  "your name and surname and your profile picture (if you have one);",
                  "the project name and a link to your published website."
                ] },
                { p: "The opinion is also added to the structured data of the page, which search engines read." }
              ] },
              { text: [{ b: "How I check opinions:" }], blocks: [
                { ul: [
                  "Only for spam and unlawful content.",
                  "I never reject an opinion because of a low rating."
                ] }
              ] },
              [{ b: "Notifications:" }, " I get a notification about a new opinion by e-mail and on my phone."],
              [{ b: "Legal basis:" }, " your consent (Art. 6(1)(a) GDPR)."],
              [{ b: "Withdrawing consent:" }, " you can withdraw it at any time by deleting the opinion on the My account page. The opinion is also removed together with the account."]
            ] }
          ] },
          { id: "showcase", number: "3.6a", title: "Showing your website as an example", blocks: [
            { ul: [
              [{ b: "What I do:" }, " if you agree (an optional checkbox when ordering), I may show your published website as an example of Mytko Factory's work, with its name, a screenshot and a link."],
              [{ b: "Legal basis:" }, " your consent (Art. 6(1)(a) GDPR)."],
              [{ b: "Withdrawal:" }, " you can withdraw your consent at any time on the My account page. I then remove the example within 7 days."]
            ] }
          ] },
          { id: "emails", number: "3.7", title: "E-mails", blocks: [
            { ul: [
              { text: [{ b: "What I send:" }], blocks: [
                { ul: [
                  "sign-in codes and address confirmation codes;",
                  "if you sent the brief without an account: a message only if preparing the website fails or the project waits for my decision (with a link to the project);",
                  "updates on the progress of your order;",
                  "reminders before a project is deleted (you can turn them off on your account page);",
                  "a notice to your old address when you change your e-mail."
                ] }
              ] },
              [{ b: "What I do not send:" }, " newsletters or advertising."],
              [{ b: "If delivery fails:" }, " the message waits for another attempt for up to 24 hours."],
              [{ b: "Your messages to me:" }, " I keep e-mail correspondence in my mailbox. Inquiries that did not lead to an order are kept for 1 year. Correspondence with clients is kept for 3 years from the end of our cooperation (in case of claims)."],
              [{ b: "Legal basis:" }, " the contract (Art. 6(1)(b) GDPR) and my legitimate interest in answering messages and defending against claims (Art. 6(1)(f) GDPR)."]
            ] }
          ] },
          { id: "payments", number: "3.8", title: "Payments", flag: "payments", blocks: [
            { ul: [
              [{ b: "How you pay:" }, " you pay for the subscription through Stripe, on Stripe's payment page (card, BLIK or other methods available in Stripe)."],
              [{ b: "What I do not see:" }, " your full card number or your bank login details. Only Stripe processes these."],
              [{ b: "What I process:" }, " your name or company name, e-mail, amount, date, payment status and type of payment method, and the data needed for the sales document."],
              { text: [{ b: "Legal basis:" }], blocks: [
                { ul: [
                  "performance of the contract (Art. 6(1)(b) GDPR);",
                  "tax and accounting obligations (Art. 6(1)(c) GDPR)."
                ] }
              ] },
              [{ b: "How long:" }, " 5 years from the end of the year in which the payment was made (required by tax law)."],
              [{ b: "Stripe:" }, " Stripe Payments Europe, Ltd. (Ireland) processes payment data partly on my behalf and partly as a separate controller, for example to prevent fraud and to meet its own legal obligations. Stripe's rules: ", { a: "stripe.com/privacy", href: "https://stripe.com/privacy" }, "."]
            ] }
          ] },
          { id: "statistics", number: "3.9", title: "Statistics and security", blocks: [
            { ul: [
              { text: [{ b: "Mytko Factory statistics:" }], blocks: [
                { ul: [
                  "My server counts visits to pages: daily numbers of page views, the page language and the source of the visit (e.g. the name of a search engine or a parameter from the link).",
                  "It also counts order steps by order number (e.g. \"brief sent\", \"website published\"), whether the brief was sent with an account or without one, and the cost of the AI work on the order, without any content or contact details.",
                  "I use no cookies for this and I do not record IP addresses or browsers. I keep the data for 180 days.",
                  "The mascot counts anonymously how often brief fields are used and how many mistakes they contain."
                ] }
              ] },
              { text: [{ b: "Protection against abuse:" }], blocks: [
                { ul: [
                  "I use IP addresses on the fly, in the server's memory, for attempt limits (e.g. sign-ins, form submissions and briefs sent without an account: at most 2 a day from one address). I do not save them.",
                  "The server keeps no visit logs with IP addresses.",
                  "The application's technical logs contain no IP addresses or e-mails, have a limited size and are overwritten after a few days or weeks."
                ] }
              ] },
              [{ b: "Legal basis:" }, " my legitimate interest in improving the service and keeping it secure (Art. 6(1)(f) GDPR)."]
            ] }
          ] },
          { id: "mytko-dev", number: "3.10", title: "The mytko.dev website", blocks: [
            { ul: [
              [{ b: "No tracking:" }, " mytko.dev uses no cookies. I only count how many times each page was opened on a given day, how many visits started on each of them, which websites visitors come from (the domain alone, e.g. google.com, taken from the previous page's address or from a tag in the link, e.g. utm_source=chatgpt.com), how many times the form or the link to Mytko Factory was used, and how many times a website check was started and its report downloaded (without the checked website's address). I also count how many times a robot of an AI assistant, a search engine or a company training AI models fetched each page: I keep only the name the robot gives itself (e.g. GPTBot) and the page address, nothing about the person who may have asked about it. I store plain numbers, without an IP address or anything that could identify a person, and delete them after 25 months. If your browser asks not to be tracked, I do not count your visit at all. The website remembers your settings (such as language and theme) only in your browser's storage (", { ref: "cookies", text: "section 11" }, ")."],
              { text: [{ b: "Contact form:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "It collects your name, e-mail, topic and message. You give a phone number and a discount code only if you want to. If you come to the website from a link in Mytko Factory, I add that to the topic.",
                  "Giving the data is voluntary, but without a name, an e-mail and a message I cannot reply.",
                  ["I send the message to myself by e-mail (through my OVHcloud mailbox) and do not store it on the website's server. How long I keep correspondence is described in ", { ref: "emails", text: "section 3.7" }, "."],
                  "I send an automatic confirmation to the address you give, saying that the message has arrived. It does not contain the text of your message.",
                  "Legal basis: steps taken at your request before entering into a contract (Art. 6(1)(b) GDPR) and my legitimate interest in replying (Art. 6(1)(f) GDPR)."
                ] }
              ] },
              { text: [{ b: "Discount code:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "If you enter a valid code in the form, I store the code, your name, e-mail, topic and the date in a database on my server, and later also whether the discount was applied.",
                  "I do this to apply the discount and to let each client use a code only once.",
                  "Legal basis: steps taken before entering into a contract (Art. 6(1)(b) GDPR) and my legitimate interest in preventing abuse (Art. 6(1)(f) GDPR).",
                  "I delete this data 24 months after the form was sent."
                ] }
              ] },
              { text: [{ b: "Check your website:" }], blocks: [
                { ul: [
                  "On the \"Check your website\" page you enter only the website's address, without your name or e-mail. My server runs the check, without AI. I do not send the address to Google or any other company.",
                  "My server and a browser on it open the given public website like an ordinary visitor (also the contact page and the privacy policy of the same company) and introduce themselves as MytkoCheck. In two separate tries the browser rejects and accepts that website's cookies. The owner of the checked website may see these visits in their statistics, but will not learn from me who asked for them.",
                  "I keep the result (the address, the scores and a screenshot of the website's first screen) only in the server's memory and delete it after one hour at the latest. I do not store it in a database or in a log. Only someone who knows its random number can open it.",
                  "The numbers you enter in \"Possible gain\" are calculated by your browser. They reach the server only when you download the PDF report, to show them in it. I store neither these numbers nor the report.",
                  "Your IP address is used only for the limit (6 checks per 10 minutes, 30 per day). I keep it in the server's memory for one day at most and do not store it anywhere.",
                  "The checked website may contain people's data, e.g. the name, e-mail or tax number (NIP) of the company's owner, also on the screenshot of the first screen. I use them only to assess the website, and they disappear together with the result.",
                  "The \"Order the fixes\" button leads to the contact form. Nothing is sent by itself.",
                  "Legal basis: the service you ask for (Art. 6(1)(b) GDPR) and my legitimate interest in protecting the server against abuse (the limit) and, towards people whose data is on the checked website, in assessing a publicly available website at a visitor's request (Art. 6(1)(f) GDPR)."
                ] }
              ] },
              { text: [{ b: "Google Analytics 4:" }], flag: "ga4", blocks: [
                { ul: [
                  "I use it only with your consent, given in the window shown on your first visit (Art. 6(1)(a) GDPR and Art. 399 of the Polish Electronic Communications Law).",
                  "Without consent I load no Google scripts.",
                  ["Google Analytics sets the cookies ", { code: "_ga" }, " and ", { code: "_ga_<id>" }, " (up to 14 months) and passes visit data to Google."],
                  "I keep the data in Analytics for 14 months.",
                  "You can change your consent at any time with the \"Cookie settings\" link in the footer."
                ] }
              ] }
            ] }
          ] },
          { id: "contract", number: "3.11", title: "Contract, terms of service, notices and complaints", blocks: [
            { ul: [
              { text: [{ b: "Concluding the contract:" }, " when you order publication, I keep proof that the contract was concluded:"], blocks: [
                { ul: [
                  "the date and time;",
                  "your account and e-mail;",
                  "the versions of the documents you accepted;",
                  "the statements you ticked (e.g. the request to start the service before the 14-day period ends)."
                ] },
                { p: "I also create the contract as a PDF, which you will find on your account page and in an e-mail." }
              ] },
              [{ b: "Legal basis for the contract:" }, " performance of the contract (Art. 6(1)(b) GDPR) and my legitimate interest in proving that it was concluded (Art. 6(1)(f) GDPR)."],
              [{ b: "How long I keep the contract:" }, " up to 1 year from the end of the contract."],
              [{ b: "Accepting the terms when creating an account:" }, " I record the date and the version of the terms."],
              { text: [{ b: "Notices of illegal content:" }, " notices sent through the \"Report content\" form (website address, description, optionally name and e-mail) are handled under the Digital Services Act (DSA)."], blocks: [
                { ul: [
                  "Legal basis: a legal obligation (Art. 6(1)(c) GDPR).",
                  "How long: 1 year from handling."
                ] }
              ] },
              { text: [{ b: "Complaints:" }], blocks: [
                { ul: [
                  "Legal basis: a legal obligation and the contract (Art. 6(1)(b) and (c) GDPR).",
                  "How long: 1 year from handling."
                ] }
              ] }
            ] }
          ] }
        ] },
        { id: "recipients", number: "4", title: "Who receives the data", blocks: [
          { p: "I do not sell data and do not share it for advertising. Data goes only to companies that help me provide the service and process it on my behalf (processors), to a few external services that receive only what a given feature needs and act under their own rules, and to authorities where the law requires it." },
          { table: {
            head: ["Recipient", "Purpose", "Data", "Where"],
            rows: [
              ["OVH SAS (OVHcloud)", "servers, website hosting, e-mail", "all service data and correspondence", "EU (France)"],
              ["Anthropic (Anthropic Ireland Ltd, Anthropic PBC)", "AI: texts, brief, chat, reading documents and photos, searching for information about the business, checking screenshots", "brief content, messages, uploaded files and photos", "USA, Standard Contractual Clauses (SCC)"],
              ["Resend Inc.", "sending e-mails (including messages from forms on clients' websites)", "e-mail address, message content", "USA, Data Privacy Framework and SCC"],
              ["Google (Google Ireland Ltd, Google LLC)", ["sign in with Google; Search Console for clients' websites (I get search data about their domains, I send no visitor data); reading the place from a Google Maps link you paste in the map settings", { flag: "ga4", text: "; Google Analytics on mytko.dev" }], ["Google account e-mail address; the map link, if you paste one", { flag: "ga4", text: "; visit data with consent" }], "EU and USA, Data Privacy Framework"],
              ["Let's Encrypt (ISRG)", "HTTPS certificates", "domain names only", "USA"],
              ["IndexNow (api.indexnow.org; Bing, Yandex, Seznam, Naver and others)", "notifying search engines about published websites", "public page addresses only", "various countries, including outside the EU"],
              ["OpenStreetMap Foundation (Nominatim)", "looking up the business address to show it on the website's map", "the business address from the brief (street, postcode, city)", "United Kingdom (European Commission adequacy decision) and EU; a separate controller"],
              { cells: ["Stripe Payments Europe, Ltd. (and Stripe, Inc.)", "subscription payments, sales documents", "name or company name, e-mail, payment data", "EU (Ireland) and USA, Data Privacy Framework and SCC; a separate controller for part of the data"], flag: "payments" }
            ]
          } },
          { p: "Payouts from Stripe go to my bank account in Poland. The bank receives none of your data beyond what results from the payout.", flag: "payments" },
          { p: [{ b: "My own tools:" }] },
          { ul: [
            "The admin panel and backups run on my own server in Poland. Only I have access.",
            "Notifications to my phone are end-to-end encrypted. The phone maker's push service (Apple) cannot see their content.",
            "I do not paste clients' data into the AI tools I use for programming."
          ] },
          { p: [{ b: "Without your data:" }, " I get stock photos from Pixabay (Canva Germany GmbH). I send it only search words, without your data."] }
        ] },
        { id: "ai", number: "5", title: "Artificial intelligence", blocks: [
          { ul: [
            { text: [{ b: "What I use AI for in Mytko Factory:" }], blocks: [
              { ul: [
                "writing the website texts and choosing photos;",
                "arranging sections, special sections and blog post drafts;",
                "filling in the brief from your description, a document, your current website or an export of your Instagram or Facebook data;",
                "follow-up questions and improving descriptions;",
                "photo descriptions (alt text);",
                "reading reviews from screenshots;",
                "searching the internet for public information about your business and industry;",
                "checking screenshots of the finished website;",
                "the assistant's answers in the chat."
              ] }
            ] },
            [{ b: "Provider:" }, " Claude by Anthropic. I pass only what a given feature needs."],
            [{ b: "Training and storage:" }, " Anthropic does not train models on data sent through its API. It keeps the data for up to 30 days, longer only if abuse is suspected or the law requires it."],
            { text: [{ b: "Labels:" }], blocks: [
              { ul: [
                "AI answers in the chat are marked.",
                "Brief fields filled in by AI are marked for you to check.",
                "Websites prepared in Mytko Factory carry a mark in their code saying that their content was created with the help of AI."
              ] }
            ] },
            [{ b: "Decisions:" }, " I make no decisions about you based solely on automated processing that produce legal effects or similarly significantly affect you. I decide about orders, publication and opinions myself."]
          ] }
        ] },
        { id: "google", number: "6", title: "Data from your Google account", blocks: [
          { ul: [
            [{ b: "What I receive:" }, " if you sign in with Google, Mytko Factory receives only the confirmed e-mail address of your account (the ", { code: "openid" }, " and ", { code: "email" }, " scopes)."],
            [{ b: "How I use it:" }, " only to create your account and sign you in. I do not share it with anyone and do not use it for advertising or for training AI models."],
            [{ b: "Deletion:" }, " I delete the address together with the account."],
            [{ b: "Revoking access:" }, " you can revoke access at any time at ", { a: "myaccount.google.com/permissions", href: "https://myaccount.google.com/permissions" }, "."]
          ] },
          { p: "The use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements." },
          { p: "The same Google project (\"Mytko\") also serves my private calendar tool. Only I use it, with my own account, and it does not process data of Mytko Factory users." }
        ] },
        { id: "transfers", number: "7", title: "Transfers outside the European Economic Area", blocks: [
          { p: "Anthropic, Resend, Google and Stripe process part of the data in the USA:" },
          { ul: [
            [{ b: "Resend, Google and Stripe:" }, " on the basis of the European Commission's adequacy decision (EU-US Data Privacy Framework), and Stripe additionally on the basis of Standard Contractual Clauses."],
            [{ b: "Anthropic:" }, " on the basis of Standard Contractual Clauses approved by the European Commission."]
          ] },
          { p: [{ b: "OpenStreetMap Foundation:" }, " I pass the business address for the map to the United Kingdom on the basis of the European Commission's adequacy decision for the United Kingdom."] },
          { p: ["You can get a copy of the safeguards by writing to ", { a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }, "."] }
        ] },
        { id: "client-sites", number: "8", title: "Clients' websites, forms and statistics: processing on behalf of the client", blocks: [
          { ul: [
            [{ b: "Role:" }, " when I prepare and maintain a client's website, I process the data of its visitors on behalf of the website owner (Art. 28 GDPR). The controller is the website owner, and their details and rules are in that website's privacy policy."],
            [{ b: "Hosting:" }, " the server keeps no visit logs with IP addresses."],
            { text: [{ b: "Messages from the form:" }], blocks: [
              { ul: [
                "I deliver them by e-mail (through Resend) to the website owner's address. I do not store them on the server.",
                "A message that could not be delivered is kept for up to 30 days, to retry the delivery.",
                "To protect against spam, the server remembers a hash of the sent content (not the content itself) for 24 hours.",
                "Messages with many links or repeated messages may be rejected."
              ] }
            ] },
            { text: [{ b: "Basic statistics:" }], blocks: [
              { ul: [
                "They run on every published website unless the website owner turns them off in the panel. They need no script on the website, no cookies and no consent window.",
                "My server counts them from data about the pages opened. I remove the IP address and identifying headers before anything is counted. From the browser description I read only the device type, and I do not record it.",
                "I record only daily totals: page views and entries by page, device type (phone, tablet, computer) and source (the referring site's name, e.g. google.com, or campaign parameters). There is no record of a single visit and no identifier, so nobody can be recognised from these totals.",
                "I do not count robots, files, errors or the website owner's visits from the Mytko Factory panel.",
                "I do not record individual entries. Only while the application is briefly switched off (e.g. during an update) do entries, already without the IP address, go to the server's system log of limited size, which overwrites itself.",
                "I keep the totals for 25 months on servers in the EU (OVHcloud), and in encrypted backups for up to 6 months longer. I delete them with the project or when the website owner deletes them in the panel.",
                "The legal basis on the website owner's side is their legitimate interest in knowing how the website is used (Art. 6(1)(f) GDPR). The website's privacy policy says so."
              ] }
            ] },
            { text: [{ b: "Visit statistics (Mytko Factory Analytics):" }], blocks: [
              { ul: [
                "They run only if the website owner turns them on, and only after the visitor's consent in the website's consent window. Without consent the statistics script does not start at all.",
                "I use no cookies. A random identifier is kept only in that browser tab and disappears when the tab is closed.",
                "I record: the pages viewed, the source of the visit (referring site, campaign parameters), device type, browser and system family, the time, and clicks, e.g. on the phone number, and form submissions (without the message content). I do not record IP addresses or full browser data.",
                "Visits within one day are linked only by an encrypted hash of the tab identifier. It cannot be used to recognise a person or to link visits across different websites.",
                "I keep detailed records for 180 days and daily summary statistics (without any identifier) for 25 months. The data is on servers in the EU (OVHcloud) and in encrypted backups in Poland.",
                "Only the website owner sees the statistics, in their panel. I do not use them for my own purposes."
              ] }
            ] },
            [{ b: "Google Search Console:" }, " if the website owner turns this feature on, I get summary search data about their website from Google (queries aggregated by Google, clicks, impressions, index status). It contains no data about visitors. I keep it for up to 25 months and delete it when the feature is disconnected or the project is deleted."],
            { text: [{ b: "Maps and other external content:" }], blocks: [
              { ul: [
                "A website with a business address shows an OpenStreetMap map by default. The website owner can choose their own map (Google Maps or OpenStreetMap) or a website without a map. A website can also show videos (YouTube, Vimeo) and a booking calendar (Calendly).",
                "Such content loads only after the visitor's click or after their consent to external content in the consent window. Before that, the website does not connect to their providers.",
                "Then the visitor's browser connects directly to the provider, which receives its IP address and may store its own cookies. The provider processes this data under its own rules. The website's privacy policy lists the providers."
              ] }
            ] },
            [{ b: "Contact for visitors:" }, " for matters concerning your data, contact the website owner. You can also write to me and I will pass the matter on."]
          ] }
        ] },
        { id: "retention", number: "9", title: "How long I keep data", blocks: [
          { table: {
            head: ["Data", "How long"],
            rows: [
              ["Account", "until you delete it; after 12 months without signing in I delete it (with a reminder a month earlier), unless you have a live website"],
              ["Unconfirmed registration", "7 days"],
              ["Project before publication (brief, photos, variants)", "30 days from the website's preparation (can be extended once by 30 days), then deleted; a short order record (number, name, dates, whether the brief was sent with an account, the cost of the AI work) stays for 12 months"],
              ["Brief, photos and project sent without an account", "3 days from the project's preparation if you do not create an account or sign in; once assigned to an account, like any project"],
              ["Published website", ["as long as the paid subscription continues", { flag: "payments", text: "; after a failed payment (7 days) or at the end of the period after cancellation, blocked, and deleted 6 months after blocking" }]],
              ["Website taken down for breaking the law", "up to 6 months"],
              ["Brief saved \"for later\"", "30 days from the last change"],
              ["Brief draft in your browser", "30 days, on your device"],
              ["Chat with the assistant", "6 months from the last message"],
              ["Opinion about Mytko Factory, profile picture", "until you delete them or delete the account"],
              ["E-mail correspondence", "inquiries: 1 year; clients: 3 years from the end of cooperation"],
              ["Codes from e-mails", "10 minutes"],
              ["Statistics", "180 days"],
              ["Undelivered e-mails and form messages", "24 hours (e-mails to you), 30 days (forms on clients' websites)"],
              { cells: ["Payments and sales documents", "5 years from the end of the year of payment (tax obligation)"], flag: "payments" },
              ["Contract (PDF) and proof of its conclusion", "1 year from the end of the contract"],
              ["Content notices and complaints", "1 year from handling"],
              ["Consent to show the website as an example", "until consent is withdrawn or the contract ends"],
              ["E-mail address hash (protecting the free project)", "24 months from the first free project, also after the account is deleted"],
              { cells: ["Discount code entered in the form on mytko.dev (code, name, e-mail, topic, date)", "24 months after the form was sent"], flag: "mytkoDevForm" },
              ["Website check on mytko.dev (address, result, screenshot of the first screen)", "up to 1 hour, only in the server's memory; the PDF report and the \"Possible gain\" numbers are not stored"],
              ["Backups", "up to 6 months; deleted data disappears from backups at the latest after this time"],
              ["Data at the AI provider", "up to 30 days"],
              ["Basic statistics of clients' websites (on behalf of the website owner)", "daily totals 25 months; deleted with the project or by the website owner in the panel"],
              ["Visit statistics of clients' websites (on behalf of the website owner)", "detailed records 180 days, daily summary statistics 25 months; deleted with the project or at the website owner's request"],
              ["Google Search Console data of clients' websites", "up to 25 months; deleted when the feature is disconnected or the project is deleted"]
            ]
          } }
        ] },
        { id: "rights", number: "10", title: "Your rights", blocks: [
          { p: "You have the right to:" },
          { ul: [
            [{ b: "access" }, " your data and receive a copy;"],
            [{ b: "rectify" }, " your data;"],
            [{ b: "erase" }, " your data;"],
            [{ b: "restrict" }, " processing;"],
            [{ b: "data portability" }, ";"],
            [{ b: "withdraw consent" }, " at any time (this concerns opinions, showing your website as an example", { flag: "ga4", text: " and Google Analytics" }, "). This does not affect the lawfulness of what happened before the withdrawal."]
          ] },
          { p: [{ b: "Right to object." }, " If I process your data on the basis of my legitimate interest (statistics, security, correspondence), you can object at any time on grounds relating to your particular situation. I will then stop processing it, unless I demonstrate compelling grounds or need the data to defend against claims."] },
          { p: [{ b: "How to exercise your rights:" }] },
          { ul: [
            ["On the ", { b: "My account" }, " page (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, ") you can download your data and delete your account yourself."],
            "If your website is published, write to me: I will first take it offline and then delete the account.",
            ["For anything else, write to ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, ". I will reply within one month. I may ask you to confirm that the account is yours."],
            [{ flag: "payments", text: "I must keep payment data and sales documents for 5 years even after the account is deleted, because tax law requires it. " }, "The e-mail address hash that protects the free project stays until the end of its period (24 months, ", { ref: "account", text: "section 3.1" }, ")."]
          ] },
          { p: [{ b: "Complaint:" }, " you have the right to lodge a complaint with the President of the Personal Data Protection Office (Prezes Urzędu Ochrony Danych Osobowych, ul. Moniuszki 1A, 00-014 Warszawa, Poland, ", { a: "uodo.gov.pl", href: "https://uodo.gov.pl" }, ")."] }
        ] },
        { id: "cookies", number: "11", title: "Cookies and browser storage", blocks: [
          { p: "I use only what is necessary for the service to work. This does not require your consent (Art. 399(3) of the Polish Electronic Communications Law). I use no advertising or tracking cookies." },
          { table: {
            head: ["Name", "Service", "Purpose", "How long"],
            rows: [
              [[{ code: "__Host-factory-session" }], "Mytko Factory", "keeping you signed in", "30 days"],
              [[{ code: "__Host-mytko-factory-oauth" }], "Mytko Factory", "secure sign-in with Google", "10 minutes"],
              [[{ code: "__Host-factory-chat" }], "Mytko Factory", "recognising your conversation with the assistant", "6 months"],
              ["browser storage (localStorage, IndexedDB)", "Mytko Factory", "brief draft with photos, unsent revisions, language, hints, the number of the home page heading shown last", "draft 30 days, the rest until you clear it"],
              ["browser tab storage (sessionStorage)", "Mytko Factory", "the welcome screen shown once per visit, open tabs and hints in that tab", "until the tab is closed"],
              ["browser storage (localStorage)", "mytko.dev", "chosen language, appearance and accessibility settings, the result of the game on the website", "until you clear it"],
              ["browser tab storage (sessionStorage)", "mytko.dev", "the welcome screen shown once per visit, your last place in the list of projects, the language chosen automatically, arriving from a link (for example in Mytko Factory), the draft of an unsent message from the contact form", "until the tab is closed, the draft until the message is sent"],
              { cells: [[{ code: "_ga" }, ", ", { code: "_ga_<id>" }], "mytko.dev", "Google Analytics, only with consent", "up to 14 months"], flag: "ga4" }
            ]
          } },
          { p: "Payment takes place on Stripe's page (checkout.stripe.com). Stripe's cookies and rules apply on that page. I do not load Stripe scripts on factory.mytko.dev.", flag: "payments" },
          { ul: [
            [{ b: "Brief draft:" }, " it is saved in your browser so that nothing gets lost. It reaches me only once you send it. The \"Start over\" button deletes it right away (remember this on a shared computer)."],
            [{ b: "Map preview in the panel:" }, " when you open the map settings, the preview loads the map directly from OpenStreetMap (or, with pasted Google code, from Google). These providers then receive your browser's IP address and may store their own cookies under their own rules."],
            [{ b: "How to delete it:" }, " you can delete all of it in your browser settings (\"Clear site data\")."]
          ] }
        ] },
        { id: "security", number: "12", title: "Security", blocks: [
          { ul: [
            "Connections are encrypted (HTTPS).",
            "I store passwords only as secure hashes.",
            "Sessions and links are stored as hashes.",
            "Only I have access to the servers and backups."
          ] },
          { p: "If a breach of your data occurs, I will report it to the President of the Personal Data Protection Office within 72 hours and, where the risk is high, I will also inform you." }
        ] },
        { id: "minors", number: "13", title: "Minors", blocks: [
          { p: "Anyone can browse Mytko Factory and mytko.dev. A website order is placed by an adult, or by a minor with the consent of a parent or guardian. If you are under 16, you can add an opinion only with a parent's consent." }
        ] },
        { id: "changes", number: "14", title: "Changes to this policy", blocks: [
          { p: "When I change this policy, I will publish a new version with a date. I will inform signed-in clients about important changes by e-mail or with a notice in the service." },
          { table: {
            head: ["Version", "Date", "What changed"],
            rows: [
              ["1.0", "1 December 2026", "First version for mytko.dev and Mytko Factory"],
              ["1.1", "1 December 2026", "Payments through Stripe, contract and terms of service, content notices and complaints, consent to show the website as an example, shorter retention of contracts, an account to send the brief and one free project (e-mail hash for 24 months)"],
              ["1.2", "3 December 2026", "Importing your own Instagram or Facebook data into the brief"],
              ["1.3", "16 December 2026", "The brief can be sent without an account; a project without an account waits 3 days to be assigned to an account"],
              ["1.4", "21 December 2026", "Visit statistics of clients' websites (with visitors' consent, without cookies), Google Search Console data and notifying search engines through IndexNow"],
              ["1.5", "21 December 2026", "Basic statistics of clients' websites (counted on the server, without cookies or IP addresses), the map on the website (address looked up in OpenStreetMap), external content on clients' websites, how the brief was sent and the cost of the AI work in the order record"],
              ["1.6", "27 December 2026", "The new mytko.dev website: the contact form with an automatic confirmation, discount codes and settings remembered in the browser"],
              ["1.7", "{effective}", "The mytko.dev website: the \"Check your website\" analysis and new visit counters (the first page of a visit, the source from a tag in the link, checks and reports, pages fetched by AI robots)"]
            ]
          } }
        ] }
      ]
    }
  }
});

export default PRIVACY;

function deepFreeze(value) {
  if (value && typeof value === "object") {
    for (const inner of Object.values(value)) deepFreeze(inner);
    Object.freeze(value);
  }
  return value;
}

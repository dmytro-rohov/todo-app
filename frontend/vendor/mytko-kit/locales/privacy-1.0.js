// The privacy policy 1.0 of Mytko Factory and mytko.dev as published (effective 2026-12-01; Mytko Kit 0.22.1 to
// 0.23.x), frozen for the archive (0.24.0): js/privacy.js gives it as PRIVACY_VERSIONS["1.0"] and
// privacyHtml({ version: "1.0" }), so an app shows it at a fixed address (e.g. /polityka-prywatnosci/1.0) and a client
// sees what they accepted. Never edit it: a change of the policy goes to locales/privacy.js as a new version. A test
// checks that it renders exactly as Mytko Kit 0.22.2 did. The shape of the data: locales/privacy.js.
export const PRIVACY_1_0 = deepFreeze({
  version: "1.0",
  effective: "2026-12-01",
  flags: { payments: false, mytkoDevForm: false, ga4: false },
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
          { p: [{ b: "Strony moich klientów" }, " (adresy *.preview.factory.mytko.dev, *.live.factory.mytko.dev oraz własne domeny klientów) mają własne polityki prywatności. Administratorem danych osób, które je odwiedzają lub piszą przez ich formularze, jest właściciel danej strony. Ja te strony tylko przygotowuję i utrzymuję na jego zlecenie (więcej w ", { ref: "client-sites", text: "punkcie 8" }, ")."] }
        ] },
        { id: "data", number: "3", title: "Jakie dane przetwarzam, po co i na jakiej podstawie", blocks: [], sections: [
          { id: "account", number: "3.1", title: "Konto w Mytko Factory", blocks: [
            { ul: [
              [{ b: "Dane:" }, " adres e-mail, hasło (przechowuję tylko jego bezpieczny skrót, nigdy samo hasło), daty logowań i sposób logowania (ostatnie 50). Opcjonalnie: imię, telefon, język e-maili, ustawienia przypomnień, zdjęcie profilowe."],
              [{ b: "Po co:" }, " żebyś mógł zalogować się, zamawiać i edytować strony, oraz żebym mógł się z Tobą skontaktować w sprawie zamówienia. Imię i telefon z profilu wpisują się same w nowy brief."],
              [{ b: "Podstawa:" }, " umowa o świadczenie usługi (art. 6 ust. 1 lit. b RODO)."],
              [{ b: "Logowanie przez Google:" }, " jeśli wybierzesz tę opcję, dostaję od Google tylko potwierdzony adres e-mail Twojego konta. Nie dostaję imienia, zdjęcia, hasła ani dostępu do niczego innego na Twoim koncie Google (szczegóły w ", { ref: "google", text: "punkcie 6" }, ")."],
              [{ b: "Zdjęcie profilowe" }, " widzisz tylko Ty. Publicznie pokaże się wyłącznie przy Twojej opinii o Mytko Factory, jeśli ją dodasz (", { ref: "opinions", text: "punkt 3.6" }, ")."]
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
              { text: [{ b: "Dyktowanie opisu:" }], blocks: [
                { ul: [
                  "Korzysta z rozpoznawania mowy w Twojej przeglądarce.",
                  "W Chrome nagranie przetwarza Google, a w Safari Apple, według ich zasad.",
                  "Do mnie trafia tylko gotowy tekst."
                ] }
              ] }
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
              { text: [{ b: "Formularz kontaktowy na stronie:" }], blocks: [
                { ul: [
                  "Wysyła wiadomości na adres e-mail z zamówienia, dopóki nie potwierdzisz kodem adresu firmowego podanego na stronie.",
                  "Ten kod wysyłam na adres firmowy."
                ] }
              ] },
              [{ b: "Strona działa, dopóki trwa usługa." }, { flag: "payments", text: " Jeśli subskrypcja nie zostanie opłacona, blokuję stronę (przestaje być dostępna pod swoim adresem). Po 6 miesiącach usuwam ją razem z danymi projektu. Wcześniej kilka razy przypominam o terminie." }],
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
          { id: "emails", number: "3.7", title: "E-maile", blocks: [
            { ul: [
              { text: [{ b: "Jakie wysyłam:" }], blocks: [
                { ul: [
                  "kody logowania i potwierdzenia adresu;",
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
              [{ b: "Jak płacisz:" }, " przelewem na moje konto w PKO Banku Polskim."],
              [{ b: "Co przetwarzam:" }, " dane z przelewu (imię i nazwisko lub nazwa, numer rachunku, kwota, tytuł) oraz dane potrzebne do rachunku."],
              { text: [{ b: "Podstawa:" }], blocks: [
                { ul: [
                  "wykonanie umowy (art. 6 ust. 1 lit. b RODO);",
                  "obowiązki podatkowe i rachunkowe (art. 6 ust. 1 lit. c RODO)."
                ] }
              ] },
              [{ b: "Jak długo:" }, " 5 lat od końca roku, w którym nastąpiła płatność."],
              [{ b: "Bank:" }, " PKO Bank Polski przetwarza te dane jako osobny administrator."]
            ] }
          ] },
          { id: "statistics", number: "3.9", title: "Statystyki i bezpieczeństwo", blocks: [
            { ul: [
              { text: [{ b: "Statystyki Mytko Factory:" }], blocks: [
                { ul: [
                  "Mój serwer liczy wejścia na strony: dzienne liczby wyświetleń, język strony i źródło wejścia (np. nazwa wyszukiwarki albo parametr z linku).",
                  "Liczy też kroki zamówień po numerze zamówienia (np. \"wysłany brief\", \"opublikowana strona\"), bez treści i danych kontaktowych.",
                  "Nie używam do tego ciasteczek i nie zapisuję adresu IP ani przeglądarki. Dane trzymam 180 dni.",
                  "Maskotka liczy anonimowo, jak często używane są pola briefu i ile jest w nich pomyłek."
                ] }
              ] },
              { text: [{ b: "Ochrona przed nadużyciami:" }], blocks: [
                { ul: [
                  "Adres IP wykorzystuję na bieżąco, w pamięci serwera, do limitów prób (np. logowania i wysyłki formularzy). Nie zapisuję go.",
                  "Serwer nie prowadzi logów odwiedzin z adresami IP.",
                  "Logi techniczne aplikacji nie zawierają adresów IP ani e-maili, mają ograniczony rozmiar i nadpisują się po kilku dniach lub tygodniach."
                ] }
              ] },
              [{ b: "Podstawa:" }, " mój prawnie uzasadniony interes w ulepszaniu usługi i zapewnieniu jej bezpieczeństwa (art. 6 ust. 1 lit. f RODO)."]
            ] }
          ] },
          { id: "mytko-dev", number: "3.10", title: "Strona mytko.dev", blocks: [
            { ul: [
              [{ b: "Dziś:" }, " strona mytko.dev nie używa ciasteczek i nie zbiera danych. Zapamiętuje tylko wybrany język w pamięci Twojej przeglądarki. Kontakt odbywa się e-mailem lub telefonicznie (", { ref: "emails", text: "punkt 3.7" }, ")."],
              { text: [{ b: "Formularz kontaktowy:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "Zbiera imię, e-mail, temat, etap projektu, opis i budżet.",
                  "Wiadomość wysyłam do siebie e-mailem (przez Resend) i nie zapisuję jej na serwerze.",
                  "Podstawa: działania przed zawarciem umowy (art. 6 ust. 1 lit. b RODO) i mój prawnie uzasadniony interes w odpowiedzi (art. 6 ust. 1 lit. f RODO)."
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
          ] }
        ] },
        { id: "recipients", number: "4", title: "Komu przekazuję dane", blocks: [
          { p: "Nie sprzedaję danych i nie udostępniam ich w celach reklamowych. Dane trafiają tylko do firm, które pomagają mi świadczyć usługę i przetwarzają je na moje zlecenie (podmioty przetwarzające), oraz do instytucji, jeśli wymaga tego prawo." },
          { table: {
            head: ["Odbiorca", "Do czego", "Jakie dane", "Gdzie"],
            rows: [
              ["OVH SAS (OVHcloud)", "serwery, hosting stron, poczta e-mail", "wszystkie dane serwisu i korespondencja", "UE (Francja)"],
              ["Anthropic (Anthropic Ireland Ltd, Anthropic PBC)", "AI: teksty, brief, czat, odczyt dokumentów i zdjęć, wyszukiwanie informacji o firmie, sprawdzanie zrzutów ekranu", "treść briefu, wiadomości, przesłane pliki i zdjęcia", "USA, standardowe klauzule umowne (SCC)"],
              ["Resend Inc.", "wysyłka e-maili (także wiadomości z formularzy na stronach klientów)", "adres e-mail, treść wiadomości", "USA, Data Privacy Framework i SCC"],
              ["Google (Google Ireland Ltd, Google LLC)", ["logowanie przez Google", { flag: "ga4", text: "; Google Analytics na mytko.dev" }], ["adres e-mail konta Google", { flag: "ga4", text: "; dane o odwiedzinach za zgodą" }], "UE i USA, Data Privacy Framework"],
              ["Let's Encrypt (ISRG)", "certyfikaty HTTPS", "tylko nazwy domen", "USA"],
              { cells: ["PKO Bank Polski", "płatności przelewem", "dane z przelewu", "Polska (osobny administrator)"], flag: "payments" }
            ]
          } },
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
                "wypełnianie briefu z Twojego opisu, dokumentu albo obecnej strony;",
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
          { p: "Anthropic, Resend i Google przetwarzają część danych w USA:" },
          { ul: [
            [{ b: "Resend i Google:" }, " dane przekazuję na podstawie decyzji Komisji Europejskiej o odpowiednim poziomie ochrony (EU-US Data Privacy Framework)."],
            [{ b: "Anthropic:" }, " na podstawie standardowych klauzul umownych zatwierdzonych przez Komisję Europejską."]
          ] },
          { p: ["Kopię zabezpieczeń możesz dostać, pisząc na ", { a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }, "."] }
        ] },
        { id: "client-sites", number: "8", title: "Strony klientów i formularze: przetwarzam dane na zlecenie", blocks: [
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
            [{ b: "Kontakt dla odwiedzających:" }, " w sprawie swoich danych zwróć się do właściciela strony. Możesz też napisać do mnie, a przekażę sprawę."]
          ] }
        ] },
        { id: "retention", number: "9", title: "Jak długo przechowuję dane", blocks: [
          { table: {
            head: ["Dane", "Jak długo"],
            rows: [
              ["Konto", "do usunięcia przez Ciebie; po 12 miesiącach bez logowania usuwam je (przypomnienie wysyłam miesiąc wcześniej), chyba że masz działającą stronę"],
              ["Niepotwierdzona rejestracja", "7 dni"],
              ["Projekt przed publikacją (brief, zdjęcia, warianty)", "30 dni od przygotowania strony (raz można przedłużyć o 30 dni), potem usuwam; krótki zapis zamówienia (numer, nazwa, daty) zostaje 12 miesięcy"],
              ["Opublikowana strona", ["dopóki trwa usługa", { flag: "payments", text: "; po zakończeniu płatności blokada i usunięcie po 6 miesiącach" }]],
              ["Strona wyłączona za naruszenie prawa", "do 6 miesięcy"],
              ["Brief zapisany \"na później\"", "30 dni od ostatniej zmiany"],
              ["Szkic briefu w Twojej przeglądarce", "30 dni, na Twoim urządzeniu"],
              ["Czat z asystentem", "6 miesięcy od ostatniej wiadomości"],
              ["Opinia o Mytko Factory, zdjęcie profilowe", "do usunięcia przez Ciebie lub usunięcia konta"],
              ["Korespondencja e-mail", "zapytania: 1 rok; klienci: 3 lata od końca współpracy"],
              ["Kody z e-maili", "10 minut"],
              ["Statystyki", "180 dni"],
              ["Niedostarczone e-maile i wiadomości z formularzy", "24 godziny (e-maile do Ciebie), 30 dni (formularze stron klientów)"],
              { cells: ["Dane rozliczeniowe", "5 lat od końca roku płatności"], flag: "payments" },
              ["Kopie zapasowe", "do 6 miesięcy; usunięte dane znikają z kopii najpóźniej po tym czasie"],
              ["Dane u dostawcy AI", "do 30 dni"]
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
            [{ b: "wycofania zgody" }, " w każdej chwili (dotyczy opinii", { flag: "ga4", text: " i Google Analytics" }, "). Nie wpływa to na zgodność z prawem tego, co działo się przed wycofaniem."]
          ] },
          { p: [{ b: "Prawo sprzeciwu." }, " Jeśli przetwarzam Twoje dane na podstawie mojego prawnie uzasadnionego interesu (statystyki, bezpieczeństwo, korespondencja), możesz w każdej chwili wnieść sprzeciw z powodu swojej szczególnej sytuacji. Wtedy przestanę je przetwarzać, chyba że wykażę ważne powody albo dane są mi potrzebne do obrony przed roszczeniami."] },
          { p: [{ b: "Jak skorzystać z praw:" }] },
          { ul: [
            ["Na stronie ", { b: "Moje konto" }, " (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, ") sam pobierzesz swoje dane i usuniesz konto."],
            "Jeśli Twoja strona jest opublikowana, napisz do mnie: najpierw ją wyłączę, a potem usunę konto.",
            ["W innych sprawach napisz na ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, ". Odpowiem w ciągu miesiąca. Mogę poprosić o potwierdzenie, że to Twoje konto."]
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
              ["pamięć przeglądarki (localStorage, IndexedDB)", "Mytko Factory", "szkic briefu ze zdjęciami, niewysłane poprawki, język, podpowiedzi", "szkic 30 dni, reszta do wyczyszczenia przez Ciebie"],
              ["pamięć przeglądarki (localStorage)", "mytko.dev", "wybrany język", "do wyczyszczenia przez Ciebie"],
              { cells: [[{ code: "_ga" }, ", ", { code: "_ga_<id>" }], "mytko.dev", "Google Analytics, tylko za zgodą", "do 14 miesięcy"], flag: "ga4" }
            ]
          } },
          { ul: [
            [{ b: "Szkic briefu:" }, " zapisuje się w Twojej przeglądarce, żeby nic nie zginęło. Do mnie trafia dopiero po wysłaniu. Przycisk \"Zacznij od nowa\" usuwa go od razu (pamiętaj o tym na wspólnym komputerze)."],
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
              ["1.0", "{effective}", "Pierwsza wersja dla mytko.dev i Mytko Factory"]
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
            ["Адміністратор ваших даних: я, ", { b: "Dmytro Rohov" }, ". Я веду Mytko сам, як одна особа."],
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
            [{ b: "Dmytro Rohov" }, " (Mytko)"],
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
          { p: [{ b: "Сайти моїх клієнтів" }, " (адреси *.preview.factory.mytko.dev, *.live.factory.mytko.dev і власні домени клієнтів) мають власні політики конфіденційності. Адміністратором даних людей, які їх відвідують або пишуть через їхні форми, є власник відповідного сайту. Я лише готую й підтримую ці сайти на його доручення (докладніше в ", { ref: "client-sites", text: "пункті 8" }, ")."] }
        ] },
        { id: "data", number: "3", title: "Які дані я обробляю, навіщо і на якій підставі", blocks: [], sections: [
          { id: "account", number: "3.1", title: "Акаунт у Mytko Factory", blocks: [
            { ul: [
              [{ b: "Дані:" }, " адреса e-mail, пароль (я зберігаю лише його безпечний хеш, ніколи сам пароль), дати входів і спосіб входу (останні 50). За бажанням: ім'я, телефон, мова листів, налаштування нагадувань, фото профілю."],
              [{ b: "Навіщо:" }, " щоб ви могли входити в акаунт, замовляти й редагувати сайти, а я міг зв'язатися з вами щодо замовлення. Ім'я і телефон із профілю автоматично підставляються в новий бриф."],
              [{ b: "Підстава:" }, " договір про надання послуги (ст. 6 ч. 1 п. b GDPR)."],
              [{ b: "Вхід через Google:" }, " якщо ви оберете цей спосіб, Google передає мені лише підтверджену адресу e-mail вашого акаунта. Я не отримую вашого імені, фото, пароля чи доступу до чогось іншого у вашому акаунті Google (докладніше в ", { ref: "google", text: "пункті 6" }, ")."],
              [{ b: "Фото профілю" }, " бачите лише ви. Публічно воно з'явиться тільки біля вашого відгуку про Mytko Factory, якщо ви його додасте (", { ref: "opinions", text: "пункт 3.6" }, ")."]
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
              { text: [{ b: "Диктування опису:" }], blocks: [
                { ul: [
                  "Використовує розпізнавання мовлення у вашому браузері.",
                  "У Chrome запис обробляє Google, у Safari Apple, за їхніми правилами.",
                  "До мене потрапляє лише готовий текст."
                ] }
              ] }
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
              { text: [{ b: "Контактна форма на сайті:" }], blocks: [
                { ul: [
                  "Надсилає повідомлення на адресу e-mail із замовлення, доки ви не підтвердите кодом робочу адресу, вказану на сайті.",
                  "Цей код я надсилаю на робочу адресу."
                ] }
              ] },
              [{ b: "Сайт працює, поки триває послуга." }, { flag: "payments", text: " Якщо підписку не буде оплачено, я блокую сайт (він перестає бути доступним за своєю адресою). Через 6 місяців я видаляю його разом із даними проєкту. Перед цим я кілька разів нагадую про термін." }],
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
          { id: "emails", number: "3.7", title: "Листи e-mail", blocks: [
            { ul: [
              { text: [{ b: "Що я надсилаю:" }], blocks: [
                { ul: [
                  "коди входу та підтвердження адреси;",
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
              [{ b: "Як ви платите:" }, " банківським переказом на мій рахунок у PKO Bank Polski."],
              [{ b: "Що я обробляю:" }, " дані з переказу (ім'я та прізвище або назва, номер рахунку, сума, призначення платежу) і дані, потрібні для квитанції (rachunek)."],
              { text: [{ b: "Підстава:" }], blocks: [
                { ul: [
                  "виконання договору (ст. 6 ч. 1 п. b GDPR);",
                  "податкові та облікові обов'язки (ст. 6 ч. 1 п. c GDPR)."
                ] }
              ] },
              [{ b: "Як довго:" }, " 5 років від кінця року, в якому було здійснено оплату."],
              [{ b: "Банк:" }, " PKO Bank Polski обробляє ці дані як окремий адміністратор."]
            ] }
          ] },
          { id: "statistics", number: "3.9", title: "Статистика й безпека", blocks: [
            { ul: [
              { text: [{ b: "Статистика Mytko Factory:" }], blocks: [
                { ul: [
                  "Мій сервер рахує відвідування сторінок: щоденну кількість переглядів, мову сторінки та джерело переходу (наприклад, назву пошукової системи або параметр із посилання).",
                  "Він також рахує кроки замовлень за номером замовлення (наприклад, \"бриф надіслано\", \"сайт опубліковано\"), без змісту й контактних даних.",
                  "Для цього я не використовую файлів cookie і не зберігаю IP-адрес чи даних браузера. Дані зберігаю 180 днів.",
                  "Маскот анонімно рахує, як часто використовуються поля брифу і скільки в них помилок."
                ] }
              ] },
              { text: [{ b: "Захист від зловживань:" }], blocks: [
                { ul: [
                  "IP-адресу я використовую поточно, у пам'яті сервера, для лімітів спроб (наприклад, входу та надсилання форм). Я її не зберігаю.",
                  "Сервер не веде журналів відвідувань з IP-адресами.",
                  "Технічні журнали застосунку не містять IP-адрес чи e-mail, мають обмежений розмір і перезаписуються через кілька днів або тижнів."
                ] }
              ] },
              [{ b: "Підстава:" }, " мій законний інтерес у покращенні сервісу та забезпеченні його безпеки (ст. 6 ч. 1 п. f GDPR)."]
            ] }
          ] },
          { id: "mytko-dev", number: "3.10", title: "Сайт mytko.dev", blocks: [
            { ul: [
              [{ b: "Сьогодні:" }, " сайт mytko.dev не використовує файлів cookie і не збирає даних. Він лише запам'ятовує обрану мову в пам'яті вашого браузера. Зв'язок через e-mail або телефон (", { ref: "emails", text: "пункт 3.7" }, ")."],
              { text: [{ b: "Контактна форма:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "Збирає ім'я, e-mail, тему, етап проєкту, опис і бюджет.",
                  "Повідомлення я надсилаю собі e-mail (через Resend) і не зберігаю його на сервері.",
                  "Підстава: дії до укладення договору (ст. 6 ч. 1 п. b GDPR) і мій законний інтерес у відповіді (ст. 6 ч. 1 п. f GDPR)."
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
          ] }
        ] },
        { id: "recipients", number: "4", title: "Кому я передаю дані", blocks: [
          { p: "Я не продаю даних і не надаю їх для реклами. Дані потрапляють лише до компаній, які допомагають мені надавати послугу й обробляють їх на моє доручення (обробники), а також до державних органів, якщо цього вимагає закон." },
          { table: {
            head: ["Одержувач", "Для чого", "Які дані", "Де"],
            rows: [
              ["OVH SAS (OVHcloud)", "сервери, хостинг сайтів, пошта e-mail", "усі дані сервісу та листування", "ЄС (Франція)"],
              ["Anthropic (Anthropic Ireland Ltd, Anthropic PBC)", "ШІ: тексти, бриф, чат, читання документів і фото, пошук інформації про компанію, перевірка скриншотів", "зміст брифу, повідомлення, надіслані файли й фото", "США, стандартні договірні положення (SCC)"],
              ["Resend Inc.", "надсилання листів (зокрема повідомлень із форм на сайтах клієнтів)", "адреса e-mail, зміст повідомлення", "США, Data Privacy Framework і SCC"],
              ["Google (Google Ireland Ltd, Google LLC)", ["вхід через Google", { flag: "ga4", text: "; Google Analytics на mytko.dev" }], ["адреса e-mail акаунта Google", { flag: "ga4", text: "; дані про відвідування за згодою" }], "ЄС і США, Data Privacy Framework"],
              ["Let's Encrypt (ISRG)", "сертифікати HTTPS", "лише назви доменів", "США"],
              { cells: ["PKO Bank Polski", "оплата переказом", "дані з переказу", "Польща (окремий адміністратор)"], flag: "payments" }
            ]
          } },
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
                "заповнення брифу з вашого опису, документа або теперішнього сайту;",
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
          { p: "Anthropic, Resend і Google обробляють частину даних у США:" },
          { ul: [
            [{ b: "Resend і Google:" }, " дані передаються на підставі рішення Європейської комісії про належний рівень захисту (EU-US Data Privacy Framework)."],
            [{ b: "Anthropic:" }, " на підставі стандартних договірних положень, затверджених Європейською комісією."]
          ] },
          { p: ["Копію гарантій можна отримати, написавши на ", { a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }, "."] }
        ] },
        { id: "client-sites", number: "8", title: "Сайти клієнтів і форми: обробка на доручення", blocks: [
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
            [{ b: "Контакт для відвідувачів:" }, " з питань своїх даних звертайтеся до власника сайту. Ви також можете написати мені, і я передам справу."]
          ] }
        ] },
        { id: "retention", number: "9", title: "Як довго я зберігаю дані", blocks: [
          { table: {
            head: ["Дані", "Як довго"],
            rows: [
              ["Акаунт", "до видалення вами; через 12 місяців без входу я його видаляю (нагадування надсилаю за місяць), якщо у вас немає працюючого сайту"],
              ["Непідтверджена реєстрація", "7 днів"],
              ["Проєкт до публікації (бриф, фото, варіанти)", "30 днів від підготовки сайту (один раз можна продовжити на 30 днів), потім видаляю; короткий запис замовлення (номер, назва, дати) зберігається 12 місяців"],
              ["Опублікований сайт", ["поки триває послуга", { flag: "payments", text: "; після припинення оплат блокування й видалення через 6 місяців" }]],
              ["Сайт, вимкнений через порушення закону", "до 6 місяців"],
              ["Бриф, збережений \"на потім\"", "30 днів від останньої зміни"],
              ["Чернетка брифу у вашому браузері", "30 днів, на вашому пристрої"],
              ["Чат з асистентом", "6 місяців від останнього повідомлення"],
              ["Відгук про Mytko Factory, фото профілю", "до видалення вами або видалення акаунта"],
              ["Листування e-mail", "запити: 1 рік; клієнти: 3 роки від завершення співпраці"],
              ["Коди з листів", "10 хвилин"],
              ["Статистика", "180 днів"],
              ["Недоставлені листи й повідомлення з форм", "24 години (листи до вас), 30 днів (форми на сайтах клієнтів)"],
              { cells: ["Платіжні дані", "5 років від кінця року оплати"], flag: "payments" },
              ["Резервні копії", "до 6 місяців; видалені дані зникають із копій щонайпізніше після цього строку"],
              ["Дані в постачальника ШІ", "до 30 днів"]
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
            [{ b: "відкликати згоду" }, " будь-коли (стосується відгуків", { flag: "ga4", text: " і Google Analytics" }, "). Це не впливає на законність того, що відбувалося до відкликання."]
          ] },
          { p: [{ b: "Право на заперечення." }, " Якщо я обробляю ваші дані на підставі свого законного інтересу (статистика, безпека, листування), ви можете будь-коли заперечити з причин, пов'язаних із вашою особливою ситуацією. Тоді я припиню їх обробляти, якщо не доведу вагомих підстав або якщо дані не потрібні мені для захисту від претензій."] },
          { p: [{ b: "Як скористатися правами:" }] },
          { ul: [
            ["На сторінці ", { b: "Мій акаунт" }, " (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, ") ви самостійно завантажите свої дані й видалите акаунт."],
            "Якщо ваш сайт опубліковано, напишіть мені: спочатку я його вимкну, а потім видалю акаунт.",
            ["З інших питань пишіть на ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, ". Я відповім протягом місяця. Я можу попросити підтвердити, що акаунт належить вам."]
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
              ["пам'ять браузера (localStorage, IndexedDB)", "Mytko Factory", "чернетка брифу з фото, ненадіслані правки, мова, підказки", "чернетка 30 днів, решта до очищення вами"],
              ["пам'ять браузера (localStorage)", "mytko.dev", "обрана мова", "до очищення вами"],
              { cells: [[{ code: "_ga" }, ", ", { code: "_ga_<id>" }], "mytko.dev", "Google Analytics, лише за згодою", "до 14 місяців"], flag: "ga4" }
            ]
          } },
          { ul: [
            [{ b: "Чернетка брифу:" }, " зберігається у вашому браузері, щоб нічого не загубилося. До мене вона потрапляє лише після надсилання. Кнопка \"Почати спочатку\" одразу її видаляє (пам'ятайте про це на спільному комп'ютері)."],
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
              ["1.0", "{effective}", "Перша версія для mytko.dev і Mytko Factory"]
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
          { p: [{ b: "My clients' websites" }, " (addresses *.preview.factory.mytko.dev, *.live.factory.mytko.dev and clients' own domains) have their own privacy policies. The controller of the data of people who visit them or write through their forms is the owner of that website. I only prepare and maintain these websites on the owner's behalf (more in ", { ref: "client-sites", text: "section 8" }, ")."] }
        ] },
        { id: "data", number: "3", title: "What data I process, why, and on what legal basis", blocks: [], sections: [
          { id: "account", number: "3.1", title: "Mytko Factory account", blocks: [
            { ul: [
              [{ b: "Data:" }, " e-mail address, password (I only store a secure hash of it, never the password itself), sign-in dates and sign-in method (the last 50). Optional: name, phone, e-mail language, reminder settings, profile picture."],
              [{ b: "Why:" }, " so that you can sign in, order and edit websites, and so that I can contact you about your order. The name and phone from your profile are filled in automatically in a new brief."],
              [{ b: "Legal basis:" }, " the service contract (Art. 6(1)(b) GDPR)."],
              [{ b: "Sign in with Google:" }, " if you choose this option, Google gives me only the confirmed e-mail address of your account. I do not receive your name, photo, password or access to anything else in your Google account (details in ", { ref: "google", text: "section 6" }, ")."],
              [{ b: "Your profile picture" }, " is visible only to you. It is shown publicly only next to your opinion about Mytko Factory, if you add one (", { ref: "opinions", text: "section 3.6" }, ")."]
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
              { text: [{ b: "Dictating a description:" }], blocks: [
                { ul: [
                  "This uses speech recognition in your browser.",
                  "In Chrome the recording is processed by Google, in Safari by Apple, under their own terms.",
                  "Only the finished text reaches me."
                ] }
              ] }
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
              { text: [{ b: "Contact form on the website:" }], blocks: [
                { ul: [
                  "It sends messages to the e-mail address from the order until you confirm, with a code, the business address shown on the website.",
                  "I send this code to the business address."
                ] }
              ] },
              [{ b: "The website runs as long as the service continues." }, { flag: "payments", text: " If the subscription is not paid, I block the website (it stops being available at its address). After 6 months I delete it together with the project data. Before that, I remind you of the deadline several times." }],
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
          { id: "emails", number: "3.7", title: "E-mails", blocks: [
            { ul: [
              { text: [{ b: "What I send:" }], blocks: [
                { ul: [
                  "sign-in codes and address confirmation codes;",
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
              [{ b: "How you pay:" }, " by bank transfer to my account at PKO Bank Polski."],
              [{ b: "What I process:" }, " the transfer details (name or company name, account number, amount, transfer title) and the data needed for the receipt (rachunek)."],
              { text: [{ b: "Legal basis:" }], blocks: [
                { ul: [
                  "performance of the contract (Art. 6(1)(b) GDPR);",
                  "tax and accounting obligations (Art. 6(1)(c) GDPR)."
                ] }
              ] },
              [{ b: "How long:" }, " 5 years from the end of the year in which the payment was made."],
              [{ b: "Bank:" }, " PKO Bank Polski processes this data as a separate controller."]
            ] }
          ] },
          { id: "statistics", number: "3.9", title: "Statistics and security", blocks: [
            { ul: [
              { text: [{ b: "Mytko Factory statistics:" }], blocks: [
                { ul: [
                  "My server counts visits to pages: daily numbers of page views, the page language and the source of the visit (e.g. the name of a search engine or a parameter from the link).",
                  "It also counts order steps by order number (e.g. \"brief sent\", \"website published\"), without any content or contact details.",
                  "I use no cookies for this and I do not record IP addresses or browsers. I keep the data for 180 days.",
                  "The mascot counts anonymously how often brief fields are used and how many mistakes they contain."
                ] }
              ] },
              { text: [{ b: "Protection against abuse:" }], blocks: [
                { ul: [
                  "I use IP addresses on the fly, in the server's memory, for attempt limits (e.g. sign-ins and form submissions). I do not save them.",
                  "The server keeps no visit logs with IP addresses.",
                  "The application's technical logs contain no IP addresses or e-mails, have a limited size and are overwritten after a few days or weeks."
                ] }
              ] },
              [{ b: "Legal basis:" }, " my legitimate interest in improving the service and keeping it secure (Art. 6(1)(f) GDPR)."]
            ] }
          ] },
          { id: "mytko-dev", number: "3.10", title: "The mytko.dev website", blocks: [
            { ul: [
              [{ b: "Today:" }, " mytko.dev uses no cookies and collects no data. It only remembers the chosen language in your browser's storage. Contact is by e-mail or phone (", { ref: "emails", text: "section 3.7" }, ")."],
              { text: [{ b: "Contact form:" }], flag: "mytkoDevForm", blocks: [
                { ul: [
                  "It collects name, e-mail, topic, project stage, description and budget.",
                  "I send the message to myself by e-mail (through Resend) and do not store it on the server.",
                  "Legal basis: steps taken before entering into a contract (Art. 6(1)(b) GDPR) and my legitimate interest in replying (Art. 6(1)(f) GDPR)."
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
          ] }
        ] },
        { id: "recipients", number: "4", title: "Who receives the data", blocks: [
          { p: "I do not sell data and do not share it for advertising. Data goes only to companies that help me provide the service and process it on my behalf (processors), and to authorities where the law requires it." },
          { table: {
            head: ["Recipient", "Purpose", "Data", "Where"],
            rows: [
              ["OVH SAS (OVHcloud)", "servers, website hosting, e-mail", "all service data and correspondence", "EU (France)"],
              ["Anthropic (Anthropic Ireland Ltd, Anthropic PBC)", "AI: texts, brief, chat, reading documents and photos, searching for information about the business, checking screenshots", "brief content, messages, uploaded files and photos", "USA, Standard Contractual Clauses (SCC)"],
              ["Resend Inc.", "sending e-mails (including messages from forms on clients' websites)", "e-mail address, message content", "USA, Data Privacy Framework and SCC"],
              ["Google (Google Ireland Ltd, Google LLC)", ["sign in with Google", { flag: "ga4", text: "; Google Analytics on mytko.dev" }], ["Google account e-mail address", { flag: "ga4", text: "; visit data with consent" }], "EU and USA, Data Privacy Framework"],
              ["Let's Encrypt (ISRG)", "HTTPS certificates", "domain names only", "USA"],
              { cells: ["PKO Bank Polski", "bank transfer payments", "transfer details", "Poland (separate controller)"], flag: "payments" }
            ]
          } },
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
                "filling in the brief from your description, a document or your current website;",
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
          { p: "Anthropic, Resend and Google process part of the data in the USA:" },
          { ul: [
            [{ b: "Resend and Google:" }, " I transfer data on the basis of the European Commission's adequacy decision (EU-US Data Privacy Framework)."],
            [{ b: "Anthropic:" }, " on the basis of Standard Contractual Clauses approved by the European Commission."]
          ] },
          { p: ["You can get a copy of the safeguards by writing to ", { a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }, "."] }
        ] },
        { id: "client-sites", number: "8", title: "Clients' websites and forms: processing on behalf of the client", blocks: [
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
            [{ b: "Contact for visitors:" }, " for matters concerning your data, contact the website owner. You can also write to me and I will pass the matter on."]
          ] }
        ] },
        { id: "retention", number: "9", title: "How long I keep data", blocks: [
          { table: {
            head: ["Data", "How long"],
            rows: [
              ["Account", "until you delete it; after 12 months without signing in I delete it (with a reminder a month earlier), unless you have a live website"],
              ["Unconfirmed registration", "7 days"],
              ["Project before publication (brief, photos, variants)", "30 days from the website's preparation (can be extended once by 30 days), then deleted; a short order record (number, name, dates) stays for 12 months"],
              ["Published website", ["as long as the service continues", { flag: "payments", text: "; after payments end, blocked and deleted after 6 months" }]],
              ["Website taken down for breaking the law", "up to 6 months"],
              ["Brief saved \"for later\"", "30 days from the last change"],
              ["Brief draft in your browser", "30 days, on your device"],
              ["Chat with the assistant", "6 months from the last message"],
              ["Opinion about Mytko Factory, profile picture", "until you delete them or delete the account"],
              ["E-mail correspondence", "inquiries: 1 year; clients: 3 years from the end of cooperation"],
              ["Codes from e-mails", "10 minutes"],
              ["Statistics", "180 days"],
              ["Undelivered e-mails and form messages", "24 hours (e-mails to you), 30 days (forms on clients' websites)"],
              { cells: ["Billing data", "5 years from the end of the year of payment"], flag: "payments" },
              ["Backups", "up to 6 months; deleted data disappears from backups at the latest after this time"],
              ["Data at the AI provider", "up to 30 days"]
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
            [{ b: "withdraw consent" }, " at any time (this concerns opinions", { flag: "ga4", text: " and Google Analytics" }, "). This does not affect the lawfulness of what happened before the withdrawal."]
          ] },
          { p: [{ b: "Right to object." }, " If I process your data on the basis of my legitimate interest (statistics, security, correspondence), you can object at any time on grounds relating to your particular situation. I will then stop processing it, unless I demonstrate compelling grounds or need the data to defend against claims."] },
          { p: [{ b: "How to exercise your rights:" }] },
          { ul: [
            ["On the ", { b: "My account" }, " page (", { a: "factory.mytko.dev/konto", href: "https://factory.mytko.dev/konto" }, ") you can download your data and delete your account yourself."],
            "If your website is published, write to me: I will first take it offline and then delete the account.",
            ["For anything else, write to ", { b: [{ a: "factory@mytko.dev", href: "mailto:factory@mytko.dev" }] }, ". I will reply within one month. I may ask you to confirm that the account is yours."]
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
              ["browser storage (localStorage, IndexedDB)", "Mytko Factory", "brief draft with photos, unsent revisions, language, hints", "draft 30 days, the rest until you clear it"],
              ["browser storage (localStorage)", "mytko.dev", "chosen language", "until you clear it"],
              { cells: [[{ code: "_ga" }, ", ", { code: "_ga_<id>" }], "mytko.dev", "Google Analytics, only with consent", "up to 14 months"], flag: "ga4" }
            ]
          } },
          { ul: [
            [{ b: "Brief draft:" }, " it is saved in your browser so that nothing gets lost. It reaches me only once you send it. The \"Start over\" button deletes it right away (remember this on a shared computer)."],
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
              ["1.0", "{effective}", "First version for mytko.dev and Mytko Factory"]
            ]
          } }
        ] }
      ]
    }
  }
});

export default PRIVACY_1_0;

function deepFreeze(value) {
  if (value && typeof value === "object") {
    for (const inner of Object.values(value)) deepFreeze(inner);
    Object.freeze(value);
  }
  return value;
}

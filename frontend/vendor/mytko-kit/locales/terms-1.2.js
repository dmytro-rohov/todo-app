// The terms of service 1.2 of Mytko Factory as published (effective 2026-12-21; Mytko Kit 0.30.0), frozen for the
// archive (0.31.0): js/terms.js gives it as TERMS_VERSIONS["1.2"] and termsHtml({ version: "1.2" }), so an app shows
// it at a fixed address (e.g. /regulamin/1.2) and a client sees what they accepted. Never edit it: a change of the
// terms goes to the owner's REGULAMIN-*.md and, through tools/legal-from-md.mjs, to locales/terms.js as a new version.
// A test checks that it renders exactly as Mytko Kit 0.30.0 did. The shape of the data: locales/terms.js.
export const TERMS_1_2 = deepFreeze({
  version: "1.2",
  effective: "2026-12-21",
  langs: {
    pl: {
      title: "Regulamin Mytko Factory",
      intro: ["Wersja {version}, obowiązuje od {effective}."],
      unpublished: "dnia publikacji",
      name: "Polski",
      languages: "Język",
      sections: [
        { id: "general", number: "§ 1", title: "Postanowienia ogólne", blocks: [
          { ol: [
            "Regulamin określa zasady korzystania z serwisu Mytko Factory dostępnego pod adresem factory.mytko.dev (wraz z wersjami językowymi) oraz zasady zawierania i wykonywania umów o przygotowanie, publikację i utrzymanie stron internetowych.",
            "Regulamin jest regulaminem świadczenia usług drogą elektroniczną w rozumieniu ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.",
            "Regulamin jest dostępny bezpłatnie na stronie factory.mytko.dev/regulamin, w formie pozwalającej go pobrać, zapisać i wydrukować.",
            ["Zasady przetwarzania danych osobowych opisuje ", { a: "Polityka prywatności", href: "https://factory.mytko.dev/polityka-prywatnosci" }, "."]
          ] }
        ] },
        { id: "definitions", number: "§ 2", title: "Definicje", blocks: [
          { ol: [
            [{ b: "Usługodawca" }, ": Dmytro Rohov, prowadzący działalność nierejestrowaną pod nazwą Mytko, ul. Ścinawska 24/26, 53-629 Wrocław, e-mail: factory@mytko.dev, tel. +48 886 198 715."],
            [{ b: "Klient" }, ": osoba fizyczna, osoba prawna lub jednostka organizacyjna, która korzysta z Serwisu."],
            [{ b: "Konsument" }, ": Klient będący osobą fizyczną, który zawiera umowę niezwiązaną bezpośrednio z jego działalnością gospodarczą lub zawodową."],
            [{ b: "Przedsiębiorca na prawach konsumenta" }, ": Klient będący osobą fizyczną prowadzącą działalność gospodarczą, który zawiera umowę bezpośrednio związaną z tą działalnością, gdy z treści umowy wynika, że nie ma ona dla niego charakteru zawodowego (w szczególności na podstawie przedmiotu jego działalności ujawnionego w CEIDG). Przedsiębiorcy na prawach konsumenta przysługują uprawnienia Konsumenta wskazane w § 9 i § 10."],
            [{ b: "Serwis" }, ": serwis internetowy Mytko Factory pod adresem factory.mytko.dev."],
            [{ b: "Konto" }, ": konto Klienta w Serwisie, zabezpieczone adresem e-mail i hasłem albo logowaniem przez Google."],
            [{ b: "Brief" }, ": formularz, w którym Klient opisuje firmę lub osobę i oczekiwania wobec strony."],
            [{ b: "Projekt" }, ": projekt strony internetowej przygotowany w Serwisie na podstawie Briefu, przed publikacją."],
            [{ b: "Strona" }, ": opublikowana strona internetowa Klienta przygotowana w Serwisie."],
            [{ b: "Subskrypcja" }, ": odpłatna usługa publikacji i utrzymania Strony, rozliczana w okresach wskazanych w Cenniku."],
            [{ b: "Cennik" }, ": aktualne ceny i zakres usług dostępne na stronie factory.mytko.dev/cennik."],
            [{ b: "Umowa" }, ": umowa o świadczenie Subskrypcji zawarta zgodnie z § 6."]
          ] }
        ] },
        { id: "services", number: "§ 3", title: "Usługi i wymagania techniczne", blocks: [
          { ol: [
            { text: "W Serwisie Usługodawca świadczy:", blocks: [
              { ol: [
                { text: [{ b: "bezpłatnie" }, ":"], blocks: [
                  { ul: [
                    "prowadzenie Konta;",
                    "przyjęcie Briefu;",
                    "przygotowanie jednego Projektu na Klienta, w zakresie opisanym w Cenniku (§ 5);",
                    "czat z asystentem;"
                  ] }
                ] },
                [{ b: "odpłatnie" }, ": Subskrypcję (publikacja i utrzymanie Strony) oraz dodatki wskazane w Cenniku."]
              ] }
            ] },
            { text: "Do korzystania z Serwisu potrzebne są:", blocks: [
              { ul: [
                "urządzenie z dostępem do Internetu;",
                "aktualna przeglądarka internetowa z włączoną obsługą JavaScript i ciasteczek niezbędnych;",
                "aktywny adres e-mail."
              ] }
            ] },
            "Zakazane jest dostarczanie przez Klienta treści o charakterze bezprawnym.",
            "Klient może włączyć dla Strony statystyki odwiedzin (Mytko Factory Analytics) i pobieranie danych z Google Search Console, w zakresie opisanym w Cenniku. Zasady opisuje § 18."
          ] }
        ] },
        { id: "account", number: "§ 4", title: "Konto", blocks: [
          { ol: [
            { text: "Konto zakłada się:", blocks: [
              { ul: [
                "podając adres e-mail i hasło oraz potwierdzając adres kodem wysłanym e-mailem; albo",
                "przez logowanie Google."
              ] }
            ] },
            "Zakładając Konto, Klient akceptuje Regulamin. Umowa o prowadzenie Konta jest zawarta na czas nieoznaczony i jest bezpłatna.",
            "Klient nie udostępnia hasła innym osobom i odpowiada za działania wykonane z jego Konta.",
            "Klient może w każdej chwili usunąć Konto na stronie Moje konto. Jeśli Klient ma opublikowaną Stronę, najpierw pisze do Usługodawcy, który wyłącza Stronę, a potem usuwa Konto.",
            "Usługodawca usuwa Konto po 12 miesiącach bez logowania, uprzedzając o tym e-mailem miesiąc wcześniej, chyba że Klient ma aktywną Subskrypcję.",
            "Usługodawca może zablokować Konto, jeśli Klient rażąco narusza Regulamin, w szczególności dostarcza treści bezprawne lub próbuje zakłócić działanie Serwisu. Usługodawca informuje Klienta o blokadzie i jej powodzie.",
            "Zamówienie składa osoba pełnoletnia albo osoba niepełnoletnia za zgodą przedstawiciela ustawowego."
          ] }
        ] },
        { id: "free-project", number: "§ 5", title: "Bezpłatny Projekt", blocks: [
          { ol: [
            "Brief można wypełnić i wysłać bez Konta. Wysyłając Brief bez Konta, Klient akceptuje Regulamin. Projekt przygotowany z takiego Briefu jest pokazywany w formie rozmytej. Aby go zobaczyć i z niego korzystać, Klient zakłada Konto albo loguje się adresem e-mail podanym w Briefie; Projekt zostaje wtedy przypisany do Konta. Brief i Projekt nieprzypisane do Konta w ciągu 3 dni od przygotowania Projektu są usuwane. Z jednego adresu IP można wysłać najwyżej 2 Briefy bez Konta na dobę.",
            "Każdy Klient może bezpłatnie zamówić jeden Projekt. Kolejne Projekty są płatne zgodnie z Cennikiem. Aby zapobiec nadużyciom, Usługodawca przechowuje skrót adresu e-mail, dla którego przygotował bezpłatny Projekt, na zasadach opisanych w Polityce prywatności. Projekt wysłany bez Konta jest liczony jako bezpłatny Projekt dopiero z chwilą przypisania go do Konta. Jeśli Klient wykorzystał już bezpłatny Projekt, kolejny Projekt pozostaje w formie rozmytej, nie zostaje przypisany do Konta i jest usuwany po 3 dniach od przygotowania, jak każdy Projekt nieprzypisany do Konta.",
            "Na podstawie Briefu Serwis przygotowuje Projekt z pomocą sztucznej inteligencji (§ 12). Zakres bezpłatnych zmian (np. liczbę poprawek i ponownych generowań) określa Cennik.",
            "Projekt jest dostępny dla Klienta przez 30 dni od jego przygotowania. Klient może raz bezpłatnie przedłużyć ten termin o 30 dni. Po upływie terminu Projekt jest usuwany zgodnie z Polityką prywatności.",
            "Klient może w każdej chwili usunąć Projekt na stronie Moje konto. Nie dotyczy to opublikowanej Strony (§ 9 i § 15). Usunięcie Projektu nie przywraca prawa do bezpłatnego Projektu.",
            "Przygotowanie Projektu nie zobowiązuje Klienta do zakupu Subskrypcji."
          ] }
        ] },
        { id: "order", number: "§ 6", title: "Zamówienie publikacji i zawarcie Umowy", blocks: [
          { ol: [
            "Aby opublikować Stronę, Klient zamawia Subskrypcję na stronie zamówienia w Serwisie.",
            { text: "Przed złożeniem zamówienia Klient widzi podsumowanie, a w nim:", blocks: [
              { ul: [
                "dane Usługodawcy;",
                "zakres usługi;",
                "cenę całkowitą i okres rozliczeniowy;",
                "informację o automatycznym odnawianiu i sposobie rezygnacji;",
                "skutki braku płatności;",
                "informacje o prawie odstąpienia od Umowy i o reklamacjach."
              ] }
            ] },
            "Klient składa zamówienie, akceptując Regulamin wraz z Umową powierzenia (Załącznik nr 1) i klikając przycisk \"Zamawiam z obowiązkiem zapłaty\". Następnie opłaca zamówienie na stronie płatności Stripe.",
            "Umowa zostaje zawarta z chwilą potwierdzenia płatności przez operatora płatności.",
            "Niezwłocznie po zawarciu Umowy Usługodawca przesyła Klientowi na adres e-mail potwierdzenie zawarcia Umowy w formacie PDF, wraz z Regulaminem w wersji zaakceptowanej przez Klienta i wzorem formularza odstąpienia od Umowy. Potwierdzenie jest także dostępne na stronie Moje konto.",
            "Po zawarciu Umowy Strona zostaje opublikowana pod adresem w domenie live.factory.mytko.dev albo w domenie Klienta (§ 14)."
          ] }
        ] },
        { id: "prices", number: "§ 7", title: "Ceny i płatności", blocks: [
          { ol: [
            "Ceny są podane w Cenniku w złotych polskich i są cenami końcowymi. Usługodawca nie jest czynnym podatnikiem VAT (korzysta ze zwolnienia podmiotowego), więc do cen nie dolicza się podatku VAT.",
            "Wiąże cena z Cennika obowiązująca w chwili złożenia zamówienia.",
            "Płatności obsługuje Stripe Payments Europe, Ltd. Dostępne metody płatności Klient widzi na stronie płatności.",
            "Subskrypcja jest płatna z góry za każdy okres rozliczeniowy i odnawia się automatycznie, do czasu rezygnacji (§ 9). Opłata za kolejny okres jest pobierana na początku tego okresu.",
            "Po każdej płatności Klient otrzymuje e-mailem dokument sprzedaży.",
            "Usługodawca może zmienić cenę Subskrypcji na przyszłe okresy z ważnych przyczyn, takich jak wzrost kosztów hostingu, usług AI lub płatności, albo zmiana przepisów. O zmianie informuje Klienta e-mailem co najmniej 30 dni przed jej wejściem w życie. Klient, który nie akceptuje nowej ceny, może zrezygnować z Subskrypcji przed tym terminem. Wtedy do końca opłaconego okresu obowiązuje dotychczasowa cena."
          ] }
        ] },
        { id: "free-part", number: "§ 8", title: "Bezpłatna część Serwisu a Umowa", blocks: [
          { p: "Zasady § 9 dotyczą Subskrypcji. Z bezpłatnych usług (Konto, Brief, Projekt, czat) Klient może zrezygnować w każdej chwili, usuwając Konto." }
        ] },
        { id: "cancellation", number: "§ 9", title: "Rezygnacja, brak płatności, odstąpienie od Umowy i zwroty", anchor: "zwroty", blocks: [], sections: [
          { id: "subscription-cancellation", title: "Rezygnacja z Subskrypcji", blocks: [
            { ol: [
              "Klient może zrezygnować z Subskrypcji w każdej chwili na stronie Moje konto (przycisk \"Zrezygnuj z subskrypcji\") albo e-mailem na adres factory@mytko.dev.",
              "Rezygnacja działa na koniec opłaconego okresu rozliczeniowego. Do tego czasu Strona działa. Za rozpoczęty, opłacony okres nie przysługuje zwrot, z zastrzeżeniem pkt 9–14 poniżej."
            ] }
          ] },
          { id: "non-payment", title: "Brak płatności", blocks: [
            { ol: [
              "Jeśli płatność za kolejny okres się nie powiedzie, Usługodawca przez 7 dni ponawia płatność i prosi Klienta o aktualizację metody płatności. Przez ten czas Strona działa.",
              "Jeśli w ciągu 7 dni płatność nie zostanie uregulowana, Usługodawca blokuje Stronę (Strona przestaje być dostępna pod swoim adresem), a Umowa wygasa."
            ], start: 3 }
          ] },
          { id: "after-blocking", title: "Po zablokowaniu Strony", blocks: [
            { ol: [
              "Strona jest blokowana również po zakończeniu opłaconego okresu po rezygnacji oraz po odstąpieniu od Umowy.",
              "Po zablokowaniu Usługodawca przechowuje Stronę i dane Projektu przez 6 miesięcy. W tym czasie Klient może wznowić Subskrypcję, opłacając ją ponownie, a Strona wraca bez potrzeby tworzenia jej od nowa.",
              "Usługodawca kilka razy przypomina Klientowi e-mailem o terminie usunięcia, w tym 14 dni i 3 dni przed nim.",
              "Po 6 miesiącach od zablokowania Usługodawca usuwa Stronę i dane Projektu. Przed usunięciem Klient może pobrać swoje dane i treści (§ 15)."
            ], start: 5 }
          ] },
          { id: "withdrawal", title: "Odstąpienie od Umowy (Konsumenci i Przedsiębiorcy na prawach konsumenta)", blocks: [
            { ol: [
              "Konsument i Przedsiębiorca na prawach konsumenta mogą odstąpić od Umowy bez podawania przyczyny w terminie 14 dni od dnia jej zawarcia.",
              { text: "Aby odstąpić, wystarczy przed upływem terminu wysłać oświadczenie:", blocks: [
                { ul: [
                  "przyciskiem \"Odstąp od umowy\" na stronie Moje konto;",
                  "e-mailem na adres factory@mytko.dev; albo",
                  "pocztą na adres Usługodawcy."
                ] },
                { p: "Można skorzystać ze wzoru formularza (Załącznik nr 2), ale nie jest to obowiązkowe. Usługodawca niezwłocznie potwierdza e-mailem otrzymanie oświadczenia." }
              ] },
              "Subskrypcja jest świadczona od razu po zawarciu Umowy. Dlatego, składając zamówienie, Klient wyraźnie żąda rozpoczęcia świadczenia usługi przed upływem terminu do odstąpienia od Umowy (zaznaczając odpowiednie pole w podsumowaniu zamówienia). Jeśli Klient następnie odstąpi od Umowy, płaci za usługę świadczoną do chwili odstąpienia, proporcjonalnie do liczby dni w opłaconym okresie.",
              { text: "Jeśli Cennik przewiduje jednorazową opłatę za przygotowanie Strony do publikacji, Klient traci prawo odstąpienia od Umowy w tej części po pełnym wykonaniu tej usługi, jeżeli:", blocks: [
                { ul: [
                  "przed jej rozpoczęciem wyraźnie zażądał wcześniejszego rozpoczęcia; i",
                  "został poinformowany, że po pełnym wykonaniu usługi utraci prawo odstąpienia, i przyjął to do wiadomości."
                ] }
              ] },
              "Usługodawca zwraca Klientowi płatność (albo jej część zgodnie z pkt 11) w ciągu 14 dni od otrzymania oświadczenia o odstąpieniu, tą samą metodą płatności, chyba że Klient zgodzi się na inną, bez kosztów dla Klienta. Po odstąpieniu Strona zostaje zablokowana zgodnie z pkt 5–8.",
              "Klientowi, który nie jest Konsumentem ani Przedsiębiorcą na prawach konsumenta, prawo odstąpienia nie przysługuje."
            ], start: 9 }
          ] }
        ] },
        { id: "complaints", number: "§ 10", title: "Reklamacje i zgodność usługi z Umową", blocks: [
          { ol: [
            "Usługodawca odpowiada za zgodność usługi z Umową.",
            { text: "Reklamację można złożyć:", blocks: [
              { ul: [
                "na stronie Moje konto (\"Zgłoś reklamację\");",
                "e-mailem na adres factory@mytko.dev; albo",
                "pocztą na adres Usługodawcy."
              ] },
              { p: "Reklamacja powinna wskazywać numer Umowy lub adres Strony oraz opis problemu." }
            ] },
            "Usługodawca odpowiada na reklamację w ciągu 14 dni od jej otrzymania. Jeśli Usługodawca nie odpowie w tym terminie reklamacji Konsumenta lub Przedsiębiorcy na prawach konsumenta, uważa się, że uznał reklamację.",
            "Jeśli usługa nie jest zgodna z Umową, Konsument i Przedsiębiorca na prawach konsumenta mogą żądać doprowadzenia jej do zgodności. W przypadkach przewidzianych w ustawie o prawach konsumenta mogą też złożyć oświadczenie o obniżeniu ceny albo o odstąpieniu od Umowy.",
            "Wobec Klientów, którzy nie są Konsumentami ani Przedsiębiorcami na prawach konsumenta, odpowiedzialność Usługodawcy określa § 17."
          ] }
        ] },
        { id: "client-content", number: "§ 11", title: "Treści Klienta", blocks: [
          { ol: [
            "Klient oświadcza, że ma prawo do treści, które dostarcza: tekstów, zdjęć, logo, znaków towarowych, opinii klientów i danych innych osób (np. zespołu). Klient oświadcza też, że ich publikacja nie narusza praw innych osób.",
            "Klient udziela Usługodawcy nieodpłatnej, niewyłącznej licencji na korzystanie z tych treści w zakresie potrzebnym do świadczenia usług: przechowywanie, przetwarzanie (także przez narzędzia AI), łączenie z innymi elementami Strony, publiczne udostępnianie na Stronie. Licencja trwa przez czas świadczenia usług i okres przechowywania określony w Regulaminie.",
            { text: "Klient odpowiada za prawdziwość i zgodność z prawem treści na Stronie, w szczególności:", blocks: [
              { ul: [
                "cen i danych kontaktowych;",
                "informacji, których publikacji wymagają przepisy dotyczące jego działalności;",
                "twierdzeń o zdrowiu, wynikach i kwalifikacjach."
              ] }
            ] },
            "Jeśli Klient wczytuje do Briefu opinie ze swoich profili w innych serwisach, oświadcza, że to opinie jego klientów i może je opublikować na swojej Stronie.",
            "Usługodawca może pokazać Stronę Klienta jako przykład realizacji Mytko Factory tylko za odrębną, dobrowolną zgodą Klienta. Klient może ją w każdej chwili wycofać na stronie Moje konto."
          ] }
        ] },
        { id: "ai", number: "§ 12", title: "Sztuczna inteligencja", blocks: [
          { ol: [
            "Teksty, układ, dobór zdjęć i część opisów Projektu i Strony przygotowuje sztuczna inteligencja (model Claude firmy Anthropic), na podstawie Briefu. Mogą przy tym zostać użyte publiczne informacje o firmie Klienta znalezione w internecie.",
            "Treści przygotowane przez AI mogą zawierać błędy lub nieścisłości. Klient sprawdza Projekt przed publikacją i może go poprawić w edytorze. Pola Briefu wypełnione przez AI są oznaczone.",
            "Strony przygotowane w Serwisie zawierają w kodzie oznaczenie, że ich treść powstała z pomocą AI.",
            "Usługodawca nie podejmuje wobec Klienta decyzji opartych wyłącznie na automatycznym przetwarzaniu, które wywołują skutki prawne."
          ] }
        ] },
        { id: "rights", number: "§ 13", title: "Prawa do Strony", blocks: [
          { ol: [
            [{ b: "Teksty przygotowane dla Klienta:" }, " w zakresie, w jakim Usługodawcy przysługują do nich prawa, Usługodawca udziela Klientowi nieodpłatnej, niewyłącznej, nieograniczonej w czasie licencji na korzystanie z nich, także po zakończeniu Umowy. Treści wygenerowane przez AI mogą nie być utworem w rozumieniu prawa autorskiego."],
            [{ b: "Kod, szablony i układy sekcji:" }, " należą do Usługodawcy. Klient korzysta z nich w ramach Strony przez czas trwania Subskrypcji."],
            [{ b: "Zdjęcia stockowe:" }, " pochodzą z serwisu Pixabay i są udostępniane na licencji tego serwisu."],
            [{ b: "Czcionki:" }, " są udostępniane na licencjach otwartych."]
          ] }
        ] },
        { id: "domains", number: "§ 14", title: "Domeny", blocks: [
          { ol: [
            "Strona może działać pod bezpłatnym adresem w domenie live.factory.mytko.dev. Adres ten należy do Usługodawcy i nie podlega przeniesieniu.",
            "Klient może podłączyć własną domenę, ustawiając jej rekordy DNS zgodnie z instrukcją w Serwisie. Domena pozostaje własnością Klienta, a Klient odpowiada za jej opłacenie i odnowienie u swojego rejestratora.",
            "Usługodawca może w przyszłości oferować zakup domen. Zasady takiej usługi zostaną wtedy dodane do Regulaminu."
          ] }
        ] },
        { id: "termination", number: "§ 15", title: "Zakończenie Umowy i dane Klienta", blocks: [
          { ol: [
            { text: "Umowa kończy się:", blocks: [
              { ul: [
                "z końcem opłaconego okresu po rezygnacji;",
                "po bezskutecznym upływie terminu płatności (§ 9 pkt 4);",
                "po odstąpieniu od Umowy;",
                "po rozwiązaniu jej przez Usługodawcę zgodnie z § 16 pkt 6."
              ] }
            ] },
            "Klient może w każdej chwili, także po zakończeniu Umowy, aż do usunięcia danych, pobrać na stronie Moje konto swoje dane: teksty Strony, przesłane zdjęcia, wpisy bloga i dane Konta.",
            "Terminy usunięcia danych po zakończeniu Umowy określają § 9 oraz Polityka prywatności."
          ] }
        ] },
        { id: "content-rules", number: "§ 16", title: "Zasady dotyczące treści i zgłaszanie treści nielegalnych", blocks: [
          { ol: [
            { text: "Na Stronie nie wolno publikować treści:", blocks: [
              { ul: [
                "bezprawnych;",
                "naruszających prawa innych osób (w tym prawa autorskie, znaki towarowe, dobra osobiste);",
                "wprowadzających w błąd co do tożsamości lub oferty;",
                "nawołujących do przemocy lub nienawiści;",
                "pornograficznych;",
                "służących wyłudzaniu danych lub pieniędzy;",
                "złośliwego oprogramowania."
              ] }
            ] },
            { text: "Każdy może zgłosić treść, którą uważa za nielegalną:", blocks: [
              { ul: [
                "przez formularz factory.mytko.dev/zglos-tresc (link \"Zgłoś treść\" znajduje się też w stopce każdej Strony); albo",
                "e-mailem na adres factory@mytko.dev."
              ] },
              { p: "Zgłoszenie powinno zawierać:" },
              { ul: [
                "dokładny adres treści;",
                "wyjaśnienie, dlaczego jest nielegalna;",
                "imię i nazwisko oraz e-mail zgłaszającego (nie są wymagane przy zgłoszeniach dotyczących niektórych przestępstw przeciwko dzieciom);",
                "oświadczenie, że zgłoszenie jest dokonane w dobrej wierze."
              ] }
            ] },
            "Usługodawca potwierdza otrzymanie zgłoszenia, rozpatruje je bez zbędnej zwłoki i informuje zgłaszającego o decyzji.",
            { text: "Jeśli Usługodawca ograniczy dostęp do Strony lub jej części, informuje Klienta:", blocks: [
              { ul: [
                "o decyzji;",
                "o jej uzasadnieniu, w tym o podstawie i faktach;",
                "o tym, czy decyzja była skutkiem zgłoszenia;",
                "o możliwości odwołania (odpowiedź na e-mail w ciągu 14 dni) i drogi sądowej."
              ] },
              { p: "Usługodawca rozpatruje odwołanie w ciągu 14 dni." }
            ] },
            "Pliki Strony wyłączonej z powodu naruszenia Usługodawca przechowuje do 6 miesięcy, a następnie je usuwa.",
            "W razie rażącego lub powtarzającego się naruszenia Usługodawca może rozwiązać Umowę bez zachowania terminu wypowiedzenia. Klientowi przysługuje wtedy zwrot opłaty za niewykorzystaną część okresu, chyba że naruszenie polegało na umyślnym publikowaniu treści przestępczych.",
            [{ b: "Punkt kontaktowy" }, " dla organów państw członkowskich UE, Komisji Europejskiej i odbiorców usług (art. 11 i 12 aktu o usługach cyfrowych): factory@mytko.dev. Języki kontaktu: polski, ukraiński, angielski."]
          ] }
        ] },
        { id: "liability", number: "§ 17", title: "Odpowiedzialność i dostępność", blocks: [
          { ol: [
            "Usługodawca dokłada starań, aby Serwis i Strony działały bez przerw. Może jednak wystąpić przerwa techniczna, w szczególności z powodu konserwacji, awarii dostawców lub działania siły wyższej. O planowanych dłuższych przerwach Usługodawca informuje z wyprzedzeniem, jeśli to możliwe.",
            "Usługodawca wykonuje kopie zapasowe zgodnie z Polityką prywatności. Zaleca się, aby Klient przechowywał też własne kopie dostarczanych materiałów.",
            "Wobec Konsumentów i Przedsiębiorców na prawach konsumenta Usługodawca odpowiada na zasadach ogólnych, a Regulamin nie ogranicza ich uprawnień wynikających z przepisów.",
            { text: "Wobec pozostałych Klientów:", blocks: [
              { ul: [
                "odpowiedzialność Usługodawcy jest ograniczona do wysokości opłat zapłaconych przez Klienta w ciągu 12 miesięcy przed zdarzeniem;",
                "nie obejmuje utraconych korzyści."
              ] },
              { p: "Ograniczenie nie dotyczy szkód wyrządzonych umyślnie." }
            ] }
          ] }
        ] },
        { id: "personal-data", number: "§ 18", title: "Dane osobowe", blocks: [
          { ol: [
            "Administratorem danych osobowych Klienta jest Usługodawca. Szczegóły zawiera Polityka prywatności.",
            "W zakresie danych osób odwiedzających Stronę (w tym statystyk odwiedzin) i kontaktujących się przez jej formularz, a także danych innych osób, które Klient umieścił w Briefie, administratorem jest Klient, a Usługodawca przetwarza je na jego zlecenie, na zasadach Umowy powierzenia (Załącznik nr 1).",
            "Włączając statystyki odwiedzin w ustawieniach Strony, Klient poleca Usługodawcy ich prowadzenie na zasadach Umowy powierzenia. Statystyki są zbierane tylko po zgodzie odwiedzającego, wyrażonej w okienku zgody, które Usługodawca udostępnia na Stronie. Klient nie wyłącza i nie omija okienka zgody oraz nie próbuje na podstawie statystyk rozpoznać odwiedzających, w szczególności łącząc je z wiadomościami z formularza.",
            "Włączając pobieranie danych z Google Search Console, Klient zgadza się, aby konto Google Usługodawcy zostało zweryfikowanym właścicielem jego domeny w Google Search Console. Dla adresu w domenie live.factory.mytko.dev dane pochodzą z konta Usługodawcy, który jest właścicielem tej domeny. Klient może dodać jako właściciela własne konto Google. Dane mogą obejmować do 90 dni sprzed włączenia funkcji, także okres sprzed przejęcia domeny przez Klienta. Po odłączeniu funkcji albo zakończeniu Umowy Usługodawca usuwa swoją weryfikację i pobrane dane."
          ] }
        ] },
        { id: "changes", number: "§ 19", title: "Zmiany Regulaminu", blocks: [
          { ol: [
            { text: "Usługodawca może zmienić Regulamin z ważnych przyczyn:", blocks: [
              { ul: [
                "zmiana przepisów;",
                "zmiana zakresu lub sposobu świadczenia usług;",
                "zmiana dostawców lub metod płatności;",
                "względy bezpieczeństwa;",
                "konieczność usunięcia niejasności."
              ] }
            ] },
            "O zmianie Usługodawca informuje Klientów z Kontem e-mailem i komunikatem w Serwisie, co najmniej 14 dni przed jej wejściem w życie.",
            "Zmiany, które nie pogarszają sytuacji Klientów, w szczególności wprowadzające nowe funkcje lub nowe możliwości korzystania z Serwisu, mogą wejść w życie z dniem publikacji.",
            "Klient z aktywną Subskrypcją, który nie akceptuje zmian, może zrezygnować z Subskrypcji przed ich wejściem w życie, bez dodatkowych kosztów. Zmiany nie dotyczą ceny już opłaconego okresu.",
            "Wcześniejsze wersje Regulaminu są dostępne w archiwum na stronie Serwisu."
          ] }
        ] },
        { id: "final", number: "§ 20", title: "Postanowienia końcowe", blocks: [
          { ol: [
            "Do Umowy stosuje się prawo polskie. Wybór prawa nie pozbawia Konsumenta ochrony, jaką zapewniają mu bezwzględnie obowiązujące przepisy państwa jego zwykłego pobytu.",
            "Spory z Konsumentami rozstrzygają sądy właściwe według przepisów ogólnych. Spory z pozostałymi Klientami rozstrzyga sąd właściwy dla miejsca zamieszkania Usługodawcy.",
            "Konsument może skorzystać z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń, w szczególności z pomocy miejskiego lub powiatowego rzecznika konsumentów albo mediacji przed wojewódzkim inspektoratem Inspekcji Handlowej. Informacje: uokik.gov.pl.",
            "Wiążąca jest polska wersja Regulaminu. Wersje ukraińska i angielska są tłumaczeniami.",
            "Regulamin obowiązuje od {effective}."
          ] }
        ] },
        { id: "annex-dpa", title: "Załącznik nr 1. Umowa powierzenia przetwarzania danych osobowych", anchor: "umowa-powierzenia", blocks: [
          { p: ["Zawarta między ", { b: "Klientem" }, " (administratorem danych, dalej \"Administrator\") a ", { b: "Usługodawcą" }, " (podmiotem przetwarzającym, dalej \"Przetwarzający\"), z chwilą zawarcia Umowy (§ 6 Regulaminu), na podstawie art. 28 RODO."] },
          { ol: [
            { text: [{ b: "Przedmiot i czas." }, " Przetwarzający przetwarza dane osobowe w imieniu Administratora przez czas świadczenia usług i okres przechowywania określony w Regulaminie, w celu:"], blocks: [
              { ul: [
                "przygotowania treści Strony;",
                "publikacji i utrzymania (hostingu) Strony;",
                "obsługi formularza kontaktowego Strony;",
                "wykonywania kopii zapasowych;",
                "prowadzenia statystyk odwiedzin Strony, jeśli Administrator je włączy;",
                "pobierania danych z Google Search Console o domenie Strony, jeśli Administrator je włączy."
              ] }
            ] },
            { text: [{ b: "Charakter przetwarzania:" }], blocks: [
              { ul: [
                "przechowywanie;",
                "przetwarzanie przez narzędzia AI przy przygotowaniu treści;",
                "udostępnianie na Stronie;",
                "przesyłanie wiadomości z formularza e-mailem do Administratora;",
                "ochrona przed spamem;",
                "zbieranie i łączenie w statystyki zdarzeń z wizyt oraz udostępnianie ich Administratorowi w panelu i w eksporcie;",
                "pobieranie danych z Google Search Console;",
                "kopie zapasowe;",
                "usuwanie."
              ] }
            ] },
            { text: [{ b: "Rodzaj danych:" }], blocks: [
              { ul: [
                "dane osób umieszczone przez Administratora w Briefie i na Stronie (np. imiona, role, zdjęcia, opinie);",
                "dane przesyłane przez formularz kontaktowy Strony (np. imię, e-mail, telefon, treść wiadomości i inne pola ustawione przez Administratora);",
                "adres IP odwiedzających, wykorzystywany wyłącznie na bieżąco w pamięci serwera do limitów i ochrony przed nadużyciami, bez zapisywania;",
                "dane statystyk odwiedzin zbierane po zgodzie odwiedzającego: skrót identyfikatora karty przeglądarki (w obrębie dnia), oglądane podstrony, źródło wizyty i parametry kampanii, rodzaj urządzenia, rodzina przeglądarki i systemu, czas oraz zdarzenia (np. kliknięcia, wysłanie formularza bez treści wiadomości);",
                "dane z Google Search Console o domenie Strony (zapytania zagregowane przez Google, kliknięcia, wyświetlenia, stan indeksowania), co do zasady bez danych osobowych."
              ] }
            ] },
            { text: [{ b: "Kategorie osób:" }], blocks: [
              { ul: [
                "osoby odwiedzające Stronę;",
                "osoby kontaktujące się przez formularz;",
                "osoby, których dane Administrator umieścił na Stronie (np. pracownicy, współpracownicy, autorzy opinii)."
              ] }
            ] },
            [{ b: "Polecenia." }, " Przetwarzający przetwarza dane wyłącznie na udokumentowane polecenie Administratora. Poleceniem są Regulamin, ustawienia Projektu i Strony oraz polecenia przesłane e-mailem. Jeśli polecenie narusza prawo, Przetwarzający informuje o tym Administratora."],
            [{ b: "Poufność." }, " Dane przetwarza wyłącznie Przetwarzający osobiście, z zachowaniem tajemnicy."],
            { text: [{ b: "Bezpieczeństwo." }, " Przetwarzający stosuje środki z art. 32 RODO, w szczególności:"], blocks: [
              { ul: [
                "szyfrowanie połączeń (HTTPS);",
                "kontrolę dostępu do serwerów;",
                "przechowywanie haseł w postaci skrótów;",
                "kopie zapasowe;",
                "brak logów odwiedzin z adresami IP;",
                "statystyki bez adresów IP i bez identyfikatorów łączących wizyty między stronami, z pseudonimizacją kluczem tajnym;",
                "szyfrowane kopie zapasowe."
              ] }
            ] },
            [{ b: "Miejsce i okresy." }, " Dane są przetwarzane na serwerach OVH w UE, a kopie zapasowe na serwerze Przetwarzającego w Polsce. Szczegółowe zapisy statystyk Przetwarzający przechowuje 180 dni (Administrator może skrócić ten okres do 30 dni), zbiorcze statystyki dzienne 25 miesięcy, a dane z Google Search Console do 25 miesięcy. W zaszyfrowanych kopiach zapasowych dane mogą pozostać nie dłużej niż 6 miesięcy po tych terminach. Przetwarzający nie wykorzystuje danych do własnych celów."],
            { text: [{ b: "Dalsze powierzenie." }, " Administrator wyraża ogólną zgodę na korzystanie z dalszych podmiotów przetwarzających:"], blocks: [
              { ul: [
                [{ b: "OVH SAS" }, " (Francja, UE): serwery i hosting;"],
                [{ b: "Resend Inc." }, " (USA, EU-US Data Privacy Framework i standardowe klauzule umowne): wysyłka wiadomości z formularza;"],
                [{ b: "Anthropic" }, " (Anthropic Ireland Ltd, Anthropic PBC, USA, standardowe klauzule umowne): przygotowanie treści Strony."]
              ] },
              { p: "O zamiarze dodania lub zmiany dalszego podmiotu Przetwarzający informuje Administratora e-mailem co najmniej 14 dni wcześniej. Administrator może wnieść sprzeciw, a jeśli strony się nie porozumieją, może rozwiązać Umowę bez kosztów. Przetwarzający nakłada na dalsze podmioty obowiązki ochrony danych takie jak w tej umowie." }
            ] },
            { text: [{ b: "Pomoc." }, " Przetwarzający pomaga Administratorowi w miarę możliwości:"], blocks: [
              { ul: [
                "w realizacji praw osób, których dane dotyczą (np. przekazuje otrzymane żądania i umożliwia usunięcie lub wydanie danych);",
                "w wypełnianiu obowiązków z art. 32–36 RODO;",
                "w panelu Administrator może w każdej chwili usunąć wszystkie statystyki Strony; statystyki nie pozwalają zidentyfikować odwiedzającego (art. 11 RODO), więc żądanie osoby wymaga wskazania szczegółów jej wizyty."
              ] }
            ] },
            [{ b: "Naruszenia." }, " Przetwarzający zgłasza Administratorowi naruszenie ochrony danych bez zbędnej zwłoki, nie później niż w ciągu 48 godzin od jego stwierdzenia, wraz z informacjami potrzebnymi do zgłoszenia go organowi nadzorczemu."],
            [{ b: "Zakończenie." }, " Po zakończeniu świadczenia usług Przetwarzający usuwa dane w terminach z § 9 Regulaminu, a z kopii zapasowych najpóźniej w ciągu 6 miesięcy. Przed usunięciem Administrator może pobrać dane (§ 15 Regulaminu). Wiadomości z formularza Przetwarzający przekazuje na bieżąco i nie przechowuje ich, z wyjątkiem wiadomości niedostarczonych (do 30 dni). Statystyki i dane z Google Search Console są usuwane razem z Projektem, a weryfikacja Przetwarzającego w Google Search Console jest usuwana przy odłączeniu funkcji lub zakończeniu Umowy."],
            [{ b: "Informacje i audyt." }, " Przetwarzający udostępnia Administratorowi informacje potrzebne do wykazania spełnienia obowiązków z art. 28 RODO. Audyt odbywa się w pierwszej kolejności w formie pisemnych pytań. Audyt na miejscu jest możliwy po uprzedzeniu z 14-dniowym wyprzedzeniem, na koszt Administratora, w sposób niezakłócający działania usług."],
            [{ b: "Pozostałe." }, " Umowa powierzenia obowiązuje przez czas obowiązywania Umowy i okres przechowywania danych po jej zakończeniu. W sprawach nieuregulowanych stosuje się Regulamin i RODO."]
          ] }
        ] },
        { id: "annex-withdrawal", title: "Załącznik nr 2. Wzór formularza odstąpienia od umowy", anchor: "wzor-odstapienia", blocks: [
          { p: "(formularz ten należy wypełnić i odesłać tylko w przypadku chęci odstąpienia od umowy)" },
          { p: "Adresat: Dmytro Rohov (Mytko), ul. Ścinawska 24/26, 53-629 Wrocław, e-mail: factory@mytko.dev" },
          { p: "Ja/My(*) niniejszym informuję/informujemy(*) o moim/naszym odstąpieniu od umowy o świadczenie następującej usługi: Subskrypcja Mytko Factory, umowa nr ............" },
          { p: "Data zawarcia umowy: ............" },
          { p: "Imię i nazwisko konsumenta(-ów): ............" },
          { p: "Adres e-mail konta: ............" },
          { p: "Adres konsumenta(-ów): ............" },
          { p: "Podpis konsumenta(-ów) (tylko jeżeli formularz jest przesyłany w wersji papierowej): ............" },
          { p: "Data: ............" },
          { p: "(*) Niepotrzebne skreślić." }
        ] }
      ]
    },
    uk: {
      title: "Регламент Mytko Factory",
      intro: ["Обов'язковою є польська версія Регламенту. Цей текст є перекладом.", "Версія {version}, діє з {effective}."],
      unpublished: "дня публікації",
      name: "Українська",
      languages: "Мова",
      sections: [
        { id: "general", number: "§ 1", title: "Загальні положення", blocks: [
          { ol: [
            "Регламент визначає правила користування сервісом Mytko Factory, доступним за адресою factory.mytko.dev (разом із мовними версіями), а також правила укладення та виконання договорів про підготовку, публікацію й підтримку вебсайтів.",
            "Регламент є регламентом надання послуг електронним шляхом у розумінні Закону від 18 липня 2002 р. про надання послуг електронним шляхом (ustawa z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną).",
            "Регламент доступний безкоштовно на сторінці factory.mytko.dev/regulamin у формі, що дає змогу його завантажити, зберегти й роздрукувати.",
            ["Правила обробки персональних даних описує ", { a: "Політика конфіденційності", href: "https://factory.mytko.dev/polityka-prywatnosci" }, "."]
          ] }
        ] },
        { id: "definitions", number: "§ 2", title: "Визначення", blocks: [
          { ol: [
            [{ b: "Постачальник послуг" }, ": Dmytro Rohov, який веде незареєстровану підприємницьку діяльність (działalność nierejestrowana) під назвою Mytko, ul. Ścinawska 24/26, 53-629 Wrocław, e-mail: factory@mytko.dev, тел. +48 886 198 715."],
            [{ b: "Клієнт" }, ": фізична особа, юридична особа або організаційна одиниця, яка користується Сервісом."],
            [{ b: "Споживач" }, ": Клієнт, який є фізичною особою та укладає договір, не пов'язаний безпосередньо з його господарською або професійною діяльністю."],
            [{ b: "Підприємець із правами споживача" }, ": Клієнт, який є фізичною особою, що веде господарську діяльність, і укладає договір, безпосередньо пов'язаний із цією діяльністю, якщо зі змісту договору випливає, що він не має для нього професійного характеру (зокрема на підставі предмета його діяльності, відображеного в CEIDG). Підприємцю із правами споживача належать права Споживача, зазначені в § 9 і § 10."],
            [{ b: "Сервіс" }, ": інтернет-сервіс Mytko Factory за адресою factory.mytko.dev."],
            [{ b: "Акаунт" }, ": акаунт Клієнта в Сервісі, захищений адресою e-mail і паролем або входом через Google."],
            [{ b: "Бриф" }, ": форма, у якій Клієнт описує фірму чи особу та очікування щодо вебсайту."],
            [{ b: "Проєкт" }, ": проєкт вебсайту, підготовлений у Сервісі на підставі Брифу, до публікації."],
            [{ b: "Сайт" }, ": опублікований вебсайт Клієнта, підготовлений у Сервісі."],
            [{ b: "Підписка" }, ": платна послуга публікації та підтримки Сайту, що оплачується за періоди, зазначені в Прайс-листі."],
            [{ b: "Прайс-лист" }, ": актуальні ціни та обсяг послуг, доступні на сторінці factory.mytko.dev/cennik."],
            [{ b: "Договір" }, ": договір про надання Підписки, укладений відповідно до § 6."]
          ] }
        ] },
        { id: "services", number: "§ 3", title: "Послуги та технічні вимоги", blocks: [
          { ol: [
            { text: "У Сервісі Постачальник послуг надає:", blocks: [
              { ol: [
                { text: [{ b: "безкоштовно" }, ":"], blocks: [
                  { ul: [
                    "ведення Акаунта;",
                    "прийняття Брифу;",
                    "підготовку одного Проєкту на Клієнта в обсязі, описаному в Прайс-листі (§ 5);",
                    "чат з асистентом;"
                  ] }
                ] },
                [{ b: "платно" }, ": Підписку (публікація та підтримка Сайту), а також доповнення, зазначені в Прайс-листі."]
              ] }
            ] },
            { text: "Для користування Сервісом потрібні:", blocks: [
              { ul: [
                "пристрій із доступом до Інтернету;",
                "актуальний вебпереглядач з увімкненою підтримкою JavaScript і необхідних файлів cookie;",
                "активна адреса e-mail."
              ] }
            ] },
            "Клієнту забороняється надавати вміст протиправного характеру.",
            "Клієнт може ввімкнути для Сайту статистику відвідувань (Mytko Factory Analytics) та отримання даних з Google Search Console в обсязі, описаному в Прайс-листі. Правила описує § 18."
          ] }
        ] },
        { id: "account", number: "§ 4", title: "Акаунт", blocks: [
          { ol: [
            { text: "Акаунт створюють:", blocks: [
              { ul: [
                "зазначивши адресу e-mail і пароль та підтвердивши адресу кодом, надісланим електронною поштою; або",
                "за допомогою входу через Google."
              ] }
            ] },
            "Створюючи Акаунт, Клієнт приймає Регламент. Договір про ведення Акаунта укладається на невизначений строк і є безкоштовним.",
            "Клієнт не передає пароль іншим особам і відповідає за дії, виконані з його Акаунта.",
            "Клієнт може будь-коли видалити Акаунт на сторінці «Мій акаунт». Якщо Клієнт має опублікований Сайт, він спершу пише Постачальнику послуг, який вимикає Сайт, а потім видаляє Акаунт.",
            "Постачальник послуг видаляє Акаунт після 12 місяців без входу, попередивши про це електронною поштою за місяць, якщо тільки Клієнт не має активної Підписки.",
            "Постачальник послуг може заблокувати Акаунт, якщо Клієнт грубо порушує Регламент, зокрема надає протиправний вміст або намагається порушити роботу Сервісу. Постачальник послуг інформує Клієнта про блокування та його причину.",
            "Замовлення подає повнолітня особа або неповнолітня особа за згодою законного представника."
          ] }
        ] },
        { id: "free-project", number: "§ 5", title: "Безкоштовний Проєкт", blocks: [
          { ol: [
            "Бриф можна заповнити й надіслати без Акаунта. Надсилаючи Бриф без Акаунта, Клієнт приймає Регламент. Проєкт, підготовлений із такого Брифу, показується в розмитому вигляді. Щоб побачити його й користуватися ним, Клієнт створює Акаунт або входить у нього з адресою e-mail, вказаною в Брифі; тоді Проєкт прив'язується до Акаунта. Бриф і Проєкт, не прив'язані до Акаунта протягом 3 днів від підготовки Проєкту, видаляються. З однієї IP-адреси можна надіслати щонайбільше 2 Брифи без Акаунта на добу.",
            "Кожен Клієнт може безкоштовно замовити один Проєкт. Наступні Проєкти платні відповідно до Прайс-листа. Щоб запобігти зловживанням, Постачальник послуг зберігає хеш адреси e-mail, для якої підготував безкоштовний Проєкт, на умовах, описаних у Політиці конфіденційності. Проєкт, надісланий без Акаунта, зараховується як безкоштовний Проєкт лише з моменту його прив'язки до Акаунта. Якщо Клієнт уже використав безкоштовний Проєкт, наступний Проєкт залишається в розмитому вигляді, не прив'язується до Акаунта й видаляється через 3 дні від підготовки, як будь-який Проєкт, не прив'язаний до Акаунта.",
            "На підставі Брифу Сервіс готує Проєкт за допомогою штучного інтелекту (§ 12). Обсяг безкоштовних змін (наприклад, кількість виправлень і повторних генерацій) визначає Прайс-лист.",
            "Проєкт доступний Клієнту протягом 30 днів від його підготовки. Клієнт може один раз безкоштовно продовжити цей строк на 30 днів. Після спливу строку Проєкт видаляється відповідно до Політики конфіденційності.",
            "Клієнт може будь-коли видалити Проєкт на сторінці «Мій акаунт». Це не стосується опублікованого Сайту (§ 9 і § 15). Видалення Проєкту не відновлює права на безкоштовний Проєкт.",
            "Підготовка Проєкту не зобов'язує Клієнта купувати Підписку."
          ] }
        ] },
        { id: "order", number: "§ 6", title: "Замовлення публікації та укладення Договору", blocks: [
          { ol: [
            "Щоб опублікувати Сайт, Клієнт замовляє Підписку на сторінці замовлення в Сервісі.",
            { text: "Перед поданням замовлення Клієнт бачить підсумок, а в ньому:", blocks: [
              { ul: [
                "дані Постачальника послуг;",
                "обсяг послуги;",
                "загальну ціну та розрахунковий період;",
                "інформацію про автоматичне поновлення та спосіб скасування;",
                "наслідки відсутності оплати;",
                "інформацію про право відмови від Договору та про скарги."
              ] }
            ] },
            "Клієнт подає замовлення, приймаючи Регламент разом із Договором доручення обробки даних (Додаток № 1) і натискаючи кнопку «Замовляю з обов'язком оплати». Потім він оплачує замовлення на сторінці оплати Stripe.",
            "Договір укладається в момент підтвердження оплати оператором платежів.",
            "Невідкладно після укладення Договору Постачальник послуг надсилає Клієнту на адресу e-mail підтвердження укладення Договору у форматі PDF разом із Регламентом у версії, прийнятій Клієнтом, і зразком форми відмови від Договору. Підтвердження також доступне на сторінці «Мій акаунт».",
            "Після укладення Договору Сайт публікується за адресою в домені live.factory.mytko.dev або в домені Клієнта (§ 14)."
          ] }
        ] },
        { id: "prices", number: "§ 7", title: "Ціни та платежі", blocks: [
          { ol: [
            "Ціни зазначені в Прайс-листі в польських злотих і є кінцевими цінами. Постачальник послуг не є активним платником VAT (користується суб'єктним звільненням), тому до цін податок VAT не додається.",
            "Обов'язковою є ціна з Прайс-листа, чинна в момент подання замовлення.",
            "Платежі обслуговує Stripe Payments Europe, Ltd. Доступні способи оплати Клієнт бачить на сторінці оплати.",
            "Підписка оплачується наперед за кожен розрахунковий період і поновлюється автоматично до моменту скасування (§ 9). Плата за наступний період стягується на початку цього періоду.",
            "Після кожного платежу Клієнт отримує електронною поштою документ продажу.",
            "Постачальник послуг може змінити ціну Підписки на майбутні періоди з поважних причин, таких як зростання витрат на хостинг, послуги ШІ чи платежі, або зміна законодавства. Про зміну він інформує Клієнта електронною поштою щонайменше за 30 днів до набрання нею чинності. Клієнт, який не приймає нову ціну, може скасувати Підписку до цього строку. Тоді до кінця оплаченого періоду діє попередня ціна."
          ] }
        ] },
        { id: "free-part", number: "§ 8", title: "Безкоштовна частина Сервісу і Договір", blocks: [
          { p: "Положення § 9 стосуються Підписки. Від безкоштовних послуг (Акаунт, Бриф, Проєкт, чат) Клієнт може відмовитися будь-коли, видаливши Акаунт." }
        ] },
        { id: "cancellation", number: "§ 9", title: "Скасування, відсутність оплати, відмова від Договору та повернення коштів", anchor: "zwroty", blocks: [], sections: [
          { id: "subscription-cancellation", title: "Скасування Підписки", blocks: [
            { ol: [
              "Клієнт може скасувати Підписку будь-коли на сторінці «Мій акаунт» (кнопка «Скасувати підписку») або електронною поштою на адресу factory@mytko.dev.",
              "Скасування набирає чинності наприкінці оплаченого розрахункового періоду. До цього часу Сайт працює. За розпочатий оплачений період повернення коштів не передбачено, з урахуванням пунктів 9–14 нижче."
            ] }
          ] },
          { id: "non-payment", title: "Відсутність оплати", blocks: [
            { ol: [
              "Якщо оплата за наступний період не вдасться, Постачальник послуг протягом 7 днів повторює спробу оплати й просить Клієнта оновити спосіб оплати. Протягом цього часу Сайт працює.",
              "Якщо протягом 7 днів оплату не буде здійснено, Постачальник послуг блокує Сайт (Сайт перестає бути доступним за своєю адресою), а Договір припиняє дію."
            ], start: 3 }
          ] },
          { id: "after-blocking", title: "Після блокування Сайту", blocks: [
            { ol: [
              "Сайт блокується також після закінчення оплаченого періоду після скасування, а також після відмови від Договору.",
              "Після блокування Постачальник послуг зберігає Сайт і дані Проєкту протягом 6 місяців. У цей час Клієнт може відновити Підписку, оплативши її повторно, і Сайт повертається без потреби створювати його заново.",
              "Постачальник послуг кілька разів нагадує Клієнту електронною поштою про строк видалення, у тому числі за 14 днів і за 3 дні до нього.",
              "Через 6 місяців після блокування Постачальник послуг видаляє Сайт і дані Проєкту. Перед видаленням Клієнт може завантажити свої дані та вміст (§ 15)."
            ], start: 5 }
          ] },
          { id: "withdrawal", title: "Відмова від Договору (Споживачі та Підприємці із правами споживача)", blocks: [
            { ol: [
              "Споживач і Підприємець із правами споживача можуть відмовитися від Договору без зазначення причини протягом 14 днів від дня його укладення.",
              { text: "Щоб відмовитися, достатньо до спливу строку надіслати заяву:", blocks: [
                { ul: [
                  "за допомогою кнопки «Відмовитися від договору» на сторінці «Мій акаунт»;",
                  "електронною поштою на адресу factory@mytko.dev; або",
                  "поштою на адресу Постачальника послуг."
                ] },
                { p: "Можна скористатися зразком форми (Додаток № 2), але це не обов'язково. Постачальник послуг невідкладно підтверджує електронною поштою отримання заяви." }
              ] },
              "Підписка надається одразу після укладення Договору. Тому, подаючи замовлення, Клієнт прямо вимагає розпочати надання послуги до спливу строку для відмови від Договору (позначаючи відповідне поле в підсумку замовлення). Якщо Клієнт згодом відмовиться від Договору, він оплачує послугу, надану до моменту відмови, пропорційно до кількості днів в оплаченому періоді.",
              { text: "Якщо Прайс-лист передбачає одноразову плату за підготовку Сайту до публікації, Клієнт втрачає право відмови від Договору в цій частині після повного виконання цієї послуги, якщо:", blocks: [
                { ul: [
                  "до її початку він прямо вимагав дострокового розпочаття; і",
                  "був поінформований, що після повного виконання послуги втратить право відмови, і взяв це до відома."
                ] }
              ] },
              "Постачальник послуг повертає Клієнту платіж (або його частину відповідно до п. 11) протягом 14 днів від отримання заяви про відмову тим самим способом оплати, якщо тільки Клієнт не погодиться на інший, без витрат для Клієнта. Після відмови Сайт блокується відповідно до пунктів 5–8.",
              "Клієнту, який не є ні Споживачем, ні Підприємцем із правами споживача, право відмови не належить."
            ], start: 9 }
          ] }
        ] },
        { id: "complaints", number: "§ 10", title: "Скарги та відповідність послуги Договору", blocks: [
          { ol: [
            "Постачальник послуг відповідає за відповідність послуги Договору.",
            { text: "Скаргу можна подати:", blocks: [
              { ul: [
                "на сторінці «Мій акаунт» («Подати скаргу»);",
                "електронною поштою на адресу factory@mytko.dev; або",
                "поштою на адресу Постачальника послуг."
              ] },
              { p: "Скарга повинна містити номер Договору або адресу Сайту та опис проблеми." }
            ] },
            "Постачальник послуг відповідає на скаргу протягом 14 днів від її отримання. Якщо Постачальник послуг не відповість у цей строк на скаргу Споживача або Підприємця із правами споживача, вважається, що він визнав скаргу.",
            "Якщо послуга не відповідає Договору, Споживач і Підприємець із правами споживача можуть вимагати приведення її у відповідність. У випадках, передбачених Законом про права споживачів (ustawa o prawach konsumenta), вони можуть також подати заяву про зниження ціни або про відмову від Договору.",
            "Щодо Клієнтів, які не є ні Споживачами, ні Підприємцями із правами споживача, відповідальність Постачальника послуг визначає § 17."
          ] }
        ] },
        { id: "client-content", number: "§ 11", title: "Вміст Клієнта", blocks: [
          { ol: [
            "Клієнт заявляє, що має право на вміст, який він надає: тексти, фотографії, логотип, торговельні марки, відгуки клієнтів і дані інших осіб (наприклад, команди). Клієнт також заявляє, що їх публікація не порушує прав інших осіб.",
            "Клієнт надає Постачальнику послуг безоплатну, невиключну ліцензію на використання цього вмісту в обсязі, необхідному для надання послуг: зберігання, обробка (також за допомогою інструментів ШІ), поєднання з іншими елементами Сайту, публічне оприлюднення на Сайті. Ліцензія діє протягом часу надання послуг і строку зберігання, визначеного в Регламенті.",
            { text: "Клієнт відповідає за правдивість і законність вмісту на Сайті, зокрема:", blocks: [
              { ul: [
                "цін і контактних даних;",
                "інформації, публікації якої вимагають норми, що стосуються його діяльності;",
                "тверджень про здоров'я, результати й кваліфікацію."
              ] }
            ] },
            "Якщо Клієнт імпортує до Брифу відгуки зі своїх профілів в інших сервісах, він заявляє, що це відгуки його клієнтів і він може опублікувати їх на своєму Сайті.",
            "Постачальник послуг може показати Сайт Клієнта як приклад виконаної роботи Mytko Factory лише за окремою, добровільною згодою Клієнта. Клієнт може будь-коли відкликати її на сторінці «Мій акаунт»."
          ] }
        ] },
        { id: "ai", number: "§ 12", title: "Штучний інтелект", blocks: [
          { ol: [
            "Тексти, макет, добір фотографій і частину описів Проєкту та Сайту готує штучний інтелект (модель Claude компанії Anthropic) на підставі Брифу. При цьому може бути використана публічна інформація про фірму Клієнта, знайдена в інтернеті.",
            "Вміст, підготовлений ШІ, може містити помилки або неточності. Клієнт перевіряє Проєкт перед публікацією і може виправити його в редакторі. Поля Брифу, заповнені ШІ, позначено.",
            "Сайти, підготовлені в Сервісі, містять у коді позначку про те, що їхній вміст створено за допомогою ШІ.",
            "Постачальник послуг не ухвалює щодо Клієнта рішень, що ґрунтуються виключно на автоматизованій обробці та мають правові наслідки."
          ] }
        ] },
        { id: "rights", number: "§ 13", title: "Права на Сайт", blocks: [
          { ol: [
            [{ b: "Тексти, підготовлені для Клієнта:" }, " в обсязі, в якому Постачальнику послуг належать права на них, Постачальник послуг надає Клієнту безоплатну, невиключну, необмежену в часі ліцензію на їх використання, також після припинення Договору. Вміст, згенерований ШІ, може не бути твором у розумінні авторського права."],
            [{ b: "Код, шаблони та макети секцій:" }, " належать Постачальнику послуг. Клієнт користується ними в межах Сайту протягом строку дії Підписки."],
            [{ b: "Стокові фотографії:" }, " походять із сервісу Pixabay і надаються на умовах ліцензії цього сервісу."],
            [{ b: "Шрифти:" }, " надаються на умовах відкритих ліцензій."]
          ] }
        ] },
        { id: "domains", number: "§ 14", title: "Домени", blocks: [
          { ol: [
            "Сайт може працювати за безкоштовною адресою в домені live.factory.mytko.dev. Ця адреса належить Постачальнику послуг і не підлягає передачі.",
            "Клієнт може підключити власний домен, налаштувавши його записи DNS відповідно до інструкції в Сервісі. Домен залишається власністю Клієнта, а Клієнт відповідає за його оплату й поновлення у свого реєстратора.",
            "Постачальник послуг може в майбутньому пропонувати купівлю доменів. Правила такої послуги буде тоді додано до Регламенту."
          ] }
        ] },
        { id: "termination", number: "§ 15", title: "Припинення Договору і дані Клієнта", blocks: [
          { ol: [
            { text: "Договір припиняється:", blocks: [
              { ul: [
                "з кінцем оплаченого періоду після скасування;",
                "після безрезультатного спливу строку оплати (§ 9 п. 4);",
                "після відмови від Договору;",
                "після його розірвання Постачальником послуг відповідно до § 16 п. 6."
              ] }
            ] },
            "Клієнт може будь-коли, також після припинення Договору, аж до видалення даних, завантажити на сторінці «Мій акаунт» свої дані: тексти Сайту, надіслані фотографії, записи блогу та дані Акаунта.",
            "Строки видалення даних після припинення Договору визначають § 9 і Політика конфіденційності."
          ] }
        ] },
        { id: "content-rules", number: "§ 16", title: "Правила щодо вмісту та повідомлення про незаконний вміст", blocks: [
          { ol: [
            { text: "На Сайті заборонено публікувати вміст:", blocks: [
              { ul: [
                "протиправний;",
                "що порушує права інших осіб (зокрема авторські права, торговельні марки, особисті немайнові блага);",
                "що вводить в оману щодо ідентичності або пропозиції;",
                "що закликає до насильства чи ненависті;",
                "порнографічний;",
                "що служить для виманювання даних або грошей;",
                "у вигляді шкідливого програмного забезпечення."
              ] }
            ] },
            { text: "Кожен може повідомити про вміст, який вважає незаконним:", blocks: [
              { ul: [
                "через форму factory.mytko.dev/zglos-tresc (посилання «Повідомити про вміст» є також у футері кожного Сайту); або",
                "електронною поштою на адресу factory@mytko.dev."
              ] },
              { p: "Повідомлення має містити:" },
              { ul: [
                "точну адресу вмісту;",
                "пояснення, чому він незаконний;",
                "ім'я та прізвище, а також e-mail особи, яка повідомляє (не є обов'язковими для повідомлень щодо деяких злочинів проти дітей);",
                "заяву про те, що повідомлення зроблено добросовісно."
              ] }
            ] },
            "Постачальник послуг підтверджує отримання повідомлення, розглядає його без зайвої затримки та інформує особу, яка повідомила, про рішення.",
            { text: "Якщо Постачальник послуг обмежить доступ до Сайту або його частини, він інформує Клієнта:", blocks: [
              { ul: [
                "про рішення;",
                "про його обґрунтування, зокрема про підставу та факти;",
                "про те, чи було рішення наслідком повідомлення;",
                "про можливість оскарження (відповідь на e-mail протягом 14 днів) і звернення до суду."
              ] },
              { p: "Постачальник послуг розглядає оскарження протягом 14 днів." }
            ] },
            "Файли Сайту, вимкненого через порушення, Постачальник послуг зберігає до 6 місяців, а потім видаляє.",
            "У разі грубого або повторюваного порушення Постачальник послуг може розірвати Договір без дотримання строку попередження про розірвання. Тоді Клієнт має право на повернення плати за невикористану частину періоду, якщо тільки порушення не полягало в умисному опублікуванні злочинного вмісту.",
            [{ b: "Контактний пункт" }, " для органів держав-членів ЄС, Європейської Комісії та отримувачів послуг (статті 11 і 12 Акта про цифрові послуги): factory@mytko.dev. Мови зв'язку: польська, українська, англійська."]
          ] }
        ] },
        { id: "liability", number: "§ 17", title: "Відповідальність і доступність", blocks: [
          { ol: [
            "Постачальник послуг докладає зусиль, щоб Сервіс і Сайти працювали без перерв. Проте може статися технічна перерва, зокрема через технічне обслуговування, збої постачальників або дію непереборної сили. Про заплановані тривалі перерви Постачальник послуг інформує заздалегідь, якщо це можливо.",
            "Постачальник послуг створює резервні копії відповідно до Політики конфіденційності. Клієнту рекомендується також зберігати власні копії матеріалів, які він надає.",
            "Щодо Споживачів і Підприємців із правами споживача Постачальник послуг відповідає на загальних засадах, а Регламент не обмежує їхніх прав, що випливають із законодавства.",
            { text: "Щодо інших Клієнтів:", blocks: [
              { ul: [
                "відповідальність Постачальника послуг обмежена розміром плати, сплаченої Клієнтом протягом 12 місяців до події;",
                "не охоплює втраченої вигоди."
              ] },
              { p: "Обмеження не стосується шкоди, заподіяної умисно." }
            ] }
          ] }
        ] },
        { id: "personal-data", number: "§ 18", title: "Персональні дані", blocks: [
          { ol: [
            "Адміністратором персональних даних Клієнта є Постачальник послуг. Подробиці містить Політика конфіденційності.",
            "Щодо даних осіб, які відвідують Сайт (зокрема статистики відвідувань) і зв'язуються через його форму, а також даних інших осіб, які Клієнт вніс до Брифу, адміністратором є Клієнт, а Постачальник послуг обробляє їх на його доручення, на умовах Договору доручення обробки даних (Додаток № 1).",
            "Вмикаючи статистику відвідувань у налаштуваннях Сайту, Клієнт доручає Постачальнику послуг її ведення на умовах Договору доручення обробки даних. Статистика збирається лише після згоди відвідувача, наданої у вікні згоди, яке Постачальник послуг надає на Сайті. Клієнт не вимикає й не обходить вікно згоди та не намагається на підставі статистики розпізнати відвідувачів, зокрема поєднуючи її з повідомленнями з форми.",
            "Вмикаючи отримання даних з Google Search Console, Клієнт погоджується, щоб акаунт Google Постачальника послуг став підтвердженим власником його домену в Google Search Console. Для адреси в домені live.factory.mytko.dev дані надходять з акаунта Постачальника послуг, який є власником цього домену. Клієнт може додати як власника свій акаунт Google. Дані можуть охоплювати до 90 днів до ввімкнення функції, зокрема період до того, як Клієнт отримав домен. Після вимкнення функції або завершення Договору Постачальник послуг видаляє своє підтвердження й отримані дані."
          ] }
        ] },
        { id: "changes", number: "§ 19", title: "Зміни Регламенту", blocks: [
          { ol: [
            { text: "Постачальник послуг може змінити Регламент із поважних причин:", blocks: [
              { ul: [
                "зміна законодавства;",
                "зміна обсягу або способу надання послуг;",
                "зміна постачальників або способів оплати;",
                "міркування безпеки;",
                "необхідність усунення неясностей."
              ] }
            ] },
            "Про зміну Постачальник послуг інформує Клієнтів, які мають Акаунт, електронною поштою та повідомленням у Сервісі щонайменше за 14 днів до набрання нею чинності.",
            "Зміни, які не погіршують становища Клієнтів, зокрема ті, що запроваджують нові функції або нові можливості користування Сервісом, можуть набирати чинності в день публікації.",
            "Клієнт з активною Підпискою, який не приймає змін, може скасувати Підписку до набрання ними чинності без додаткових витрат. Зміни не стосуються ціни вже оплаченого періоду.",
            "Попередні версії Регламенту доступні в архіві на сторінці Сервісу."
          ] }
        ] },
        { id: "final", number: "§ 20", title: "Прикінцеві положення", blocks: [
          { ol: [
            "До Договору застосовується польське право. Вибір права не позбавляє Споживача захисту, який надають йому імперативні норми держави його звичайного перебування.",
            "Спори зі Споживачами вирішують суди, компетентні відповідно до загальних положень. Спори з іншими Клієнтами вирішує суд, компетентний за місцем проживання Постачальника послуг.",
            "Споживач може скористатися позасудовими способами розгляду скарг і пред'явлення вимог, зокрема допомогою міського або повітового уповноваженого із прав споживачів (miejski lub powiatowy rzecznik konsumentów) або медіацією у воєводському інспектораті Торговельної інспекції (Inspekcja Handlowa). Інформація: uokik.gov.pl.",
            "Обов'язковою є польська версія Регламенту. Українська та англійська версії є перекладами.",
            "Регламент діє з {effective}."
          ] }
        ] },
        { id: "annex-dpa", title: "Додаток № 1. Договір доручення обробки персональних даних", anchor: "umowa-powierzenia", blocks: [
          { p: ["Укладений між ", { b: "Клієнтом" }, " (адміністратором даних, далі «Адміністратор») та ", { b: "Постачальником послуг" }, " (обробником, далі «Обробник») у момент укладення Договору (§ 6 Регламенту) на підставі ст. 28 GDPR (RODO)."] },
          { ol: [
            { text: [{ b: "Предмет і строк." }, " Обробник обробляє персональні дані від імені Адміністратора протягом часу надання послуг і строку зберігання, визначеного в Регламенті, з метою:"], blocks: [
              { ul: [
                "підготовки вмісту Сайту;",
                "публікації та підтримки (хостингу) Сайту;",
                "обслуговування контактної форми Сайту;",
                "створення резервних копій;",
                "ведення статистики відвідувань Сайту, якщо Адміністратор її ввімкне;",
                "отримання даних з Google Search Console про домен Сайту, якщо Адміністратор його ввімкне."
              ] }
            ] },
            { text: [{ b: "Характер обробки:" }], blocks: [
              { ul: [
                "зберігання;",
                "обробка інструментами ШІ під час підготовки вмісту;",
                "оприлюднення на Сайті;",
                "пересилання повідомлень із форми електронною поштою Адміністратору;",
                "захист від спаму;",
                "збирання та об'єднання подій відвідувань у статистику й надання її Адміністратору в панелі та в експорті;",
                "отримання даних з Google Search Console;",
                "резервні копії;",
                "видалення."
              ] }
            ] },
            { text: [{ b: "Вид даних:" }], blocks: [
              { ul: [
                "дані осіб, розміщені Адміністратором у Брифі та на Сайті (наприклад, імена, ролі, фотографії, відгуки);",
                "дані, що надсилаються через контактну форму Сайту (наприклад, ім'я, e-mail, телефон, текст повідомлення та інші поля, налаштовані Адміністратором);",
                "IP-адреса відвідувачів, що використовується виключно в реальному часі в пам'яті сервера для лімітів і захисту від зловживань, без запису;",
                "дані статистики відвідувань, зібрані після згоди відвідувача: хеш ідентифікатора вкладки браузера (у межах дня), переглянуті сторінки, джерело відвідування та параметри кампанії, тип пристрою, сімейство браузера й системи, час і події (наприклад, кліки, надсилання форми без змісту повідомлення);",
                "дані з Google Search Console про домен Сайту (запити, агреговані Google, кліки, покази, стан індексування), як правило без персональних даних."
              ] }
            ] },
            { text: [{ b: "Категорії осіб:" }], blocks: [
              { ul: [
                "особи, які відвідують Сайт;",
                "особи, які зв'язуються через форму;",
                "особи, дані яких Адміністратор розмістив на Сайті (наприклад, працівники, співпрацівники, автори відгуків)."
              ] }
            ] },
            [{ b: "Вказівки." }, " Обробник обробляє дані виключно за задокументованою вказівкою Адміністратора. Вказівками є Регламент, налаштування Проєкту та Сайту, а також вказівки, надіслані електронною поштою. Якщо вказівка порушує закон, Обробник повідомляє про це Адміністратора."],
            [{ b: "Конфіденційність." }, " Дані обробляє виключно Обробник особисто, з дотриманням таємниці."],
            { text: [{ b: "Безпека." }, " Обробник застосовує заходи, передбачені ст. 32 GDPR, зокрема:"], blocks: [
              { ul: [
                "шифрування з'єднань (HTTPS);",
                "контроль доступу до серверів;",
                "зберігання паролів у вигляді хешів;",
                "резервні копії;",
                "відсутність журналів відвідувань з IP-адресами;",
                "статистика без IP-адрес і без ідентифікаторів, що пов'язують відвідування між сайтами, з псевдонімізацією секретним ключем;",
                "зашифровані резервні копії."
              ] }
            ] },
            [{ b: "Місце та строки." }, " Дані обробляються на серверах OVH у ЄС, а резервні копії на сервері Обробника в Польщі. Детальні записи статистики Обробник зберігає 180 днів (Адміністратор може скоротити цей строк до 30 днів), зведену щоденну статистику 25 місяців, а дані з Google Search Console до 25 місяців. У зашифрованих резервних копіях дані можуть залишатися не довше ніж 6 місяців після цих строків. Обробник не використовує даних для власних цілей."],
            { text: [{ b: "Подальше доручення." }, " Адміністратор надає загальну згоду на залучення подальших обробників:"], blocks: [
              { ul: [
                [{ b: "OVH SAS" }, " (Франція, ЄС): сервери та хостинг;"],
                [{ b: "Resend Inc." }, " (США, EU-US Data Privacy Framework і стандартні договірні положення): надсилання повідомлень із форми;"],
                [{ b: "Anthropic" }, " (Anthropic Ireland Ltd, Anthropic PBC, США, стандартні договірні положення): підготовка вмісту Сайту."]
              ] },
              { p: "Про намір додати або змінити подальшого обробника Обробник інформує Адміністратора електронною поштою щонайменше за 14 днів. Адміністратор може заявити заперечення, а якщо сторони не дійдуть згоди, може розірвати Договір без витрат. Обробник покладає на подальших обробників такі самі обов'язки щодо захисту даних, як у цьому договорі." }
            ] },
            { text: [{ b: "Допомога." }, " Обробник допомагає Адміністратору в міру можливості:"], blocks: [
              { ul: [
                "у реалізації прав осіб, яких стосуються дані (наприклад, передає отримані запити й уможливлює видалення або видачу даних);",
                "у виконанні обов'язків, передбачених ст. 32–36 GDPR;",
                "у панелі Адміністратор може будь-коли видалити всю статистику Сайту; статистика не дає змоги ідентифікувати відвідувача (ст. 11 GDPR), тому запит особи потребує зазначення подробиць її відвідування."
              ] }
            ] },
            [{ b: "Порушення." }, " Обробник повідомляє Адміністратора про порушення захисту даних без зайвої затримки, не пізніше ніж протягом 48 годин після його виявлення, разом з інформацією, необхідною для повідомлення про нього наглядового органу."],
            [{ b: "Припинення." }, " Після припинення надання послуг Обробник видаляє дані в строки, визначені § 9 Регламенту, а з резервних копій не пізніше ніж протягом 6 місяців. Перед видаленням Адміністратор може завантажити дані (§ 15 Регламенту). Повідомлення з форми Обробник пересилає в реальному часі й не зберігає їх, за винятком недоставлених повідомлень (до 30 днів). Статистика й дані з Google Search Console видаляються разом із Проєктом, а підтвердження Обробника в Google Search Console видаляється в разі вимкнення функції або завершення Договору."],
            [{ b: "Інформація та аудит." }, " Обробник надає Адміністратору інформацію, необхідну для підтвердження виконання обов'язків, передбачених ст. 28 GDPR. Аудит проводиться насамперед у формі письмових запитань. Аудит на місці можливий за умови попередження за 14 днів, за рахунок Адміністратора, у спосіб, що не порушує роботи послуг."],
            [{ b: "Інше." }, " Договір доручення обробки даних діє протягом строку дії Договору та строку зберігання даних після його припинення. У неврегульованих питаннях застосовуються Регламент і GDPR."]
          ] }
        ] },
        { id: "annex-withdrawal", title: "Додаток № 2. Зразок форми відмови від договору", anchor: "wzor-odstapienia", blocks: [
          { p: "(цю форму слід заповнити й надіслати лише в разі бажання відмовитися від договору)" },
          { p: "Адресат: Dmytro Rohov (Mytko), ul. Ścinawska 24/26, 53-629 Wrocław, e-mail: factory@mytko.dev" },
          { p: "Я/Ми(*) цим повідомляю/повідомляємо(*) про мою/нашу відмову від договору про надання такої послуги: Підписка Mytko Factory, договір № ............" },
          { p: "Дата укладення договору: ............" },
          { p: "Ім'я та прізвище споживача(-ів): ............" },
          { p: "Адреса e-mail акаунта: ............" },
          { p: "Адреса споживача(-ів): ............" },
          { p: "Підпис споживача(-ів) (лише якщо форма надсилається в паперовому вигляді): ............" },
          { p: "Дата: ............" },
          { p: "(*) Непотрібне закреслити." }
        ] }
      ]
    },
    en: {
      title: "Mytko Factory Terms of Service",
      intro: ["The Polish version of these Terms is binding. This text is a translation.", "Version {version}, effective from {effective}."],
      unpublished: "the publication date",
      name: "English",
      languages: "Language",
      sections: [
        { id: "general", number: "§ 1", title: "General provisions", blocks: [
          { ol: [
            "These Terms set out the rules for using the Mytko Factory service available at factory.mytko.dev (including its language versions) and the rules for concluding and performing agreements for the preparation, publication and maintenance of websites.",
            "These Terms are terms and conditions for the provision of services by electronic means within the meaning of the Act of 18 July 2002 on Providing Services by Electronic Means (ustawa z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną).",
            "These Terms are available free of charge at factory.mytko.dev/regulamin, in a form that allows them to be downloaded, saved and printed.",
            ["The rules for processing personal data are described in the ", { a: "Privacy Policy", href: "https://factory.mytko.dev/polityka-prywatnosci" }, "."]
          ] }
        ] },
        { id: "definitions", number: "§ 2", title: "Definitions", blocks: [
          { ol: [
            [{ b: "Service Provider" }, ": Dmytro Rohov, carrying out unregistered business activity (działalność nierejestrowana) under the name Mytko, ul. Ścinawska 24/26, 53-629 Wrocław, Poland, e-mail: factory@mytko.dev, tel. +48 886 198 715."],
            [{ b: "Client" }, ": a natural person, legal person or organisational unit that uses the Service."],
            [{ b: "Consumer" }, ": a Client who is a natural person and concludes an agreement not directly related to their business or professional activity."],
            [{ b: "Sole Trader with Consumer Rights" }, ": a Client who is a natural person running a business and concludes an agreement directly related to that business, where the content of the agreement shows that it is not of a professional nature for them (in particular on the basis of the subject of their business disclosed in CEIDG (Polish business register)). A Sole Trader with Consumer Rights has the rights of a Consumer set out in § 9 and § 10."],
            [{ b: "Service" }, ": the Mytko Factory online service at factory.mytko.dev."],
            [{ b: "Account" }, ": the Client's account in the Service, secured with an e-mail address and password or by signing in with Google."],
            [{ b: "Brief" }, ": the form in which the Client describes the business or person and their expectations for the website."],
            [{ b: "Project" }, ": a website project prepared in the Service on the basis of the Brief, before publication."],
            [{ b: "Website" }, ": the Client's published website prepared in the Service."],
            [{ b: "Subscription" }, ": the paid service of publishing and maintaining the Website, billed in the periods stated in the Price List."],
            [{ b: "Price List" }, ": the current prices and scope of services available at factory.mytko.dev/cennik."],
            [{ b: "Agreement" }, ": the agreement for the provision of the Subscription concluded in accordance with § 6."]
          ] }
        ] },
        { id: "services", number: "§ 3", title: "Services and technical requirements", blocks: [
          { ol: [
            { text: "In the Service, the Service Provider provides:", blocks: [
              { ol: [
                { text: [{ b: "free of charge" }, ":"], blocks: [
                  { ul: [
                    "maintaining the Account;",
                    "accepting the Brief;",
                    "preparing one Project per Client, within the scope described in the Price List (§ 5);",
                    "chat with the assistant;"
                  ] }
                ] },
                [{ b: "for a fee" }, ": the Subscription (publication and maintenance of the Website) and the add-ons listed in the Price List."]
              ] }
            ] },
            { text: "The following are needed to use the Service:", blocks: [
              { ul: [
                "a device with Internet access;",
                "an up-to-date web browser with JavaScript and strictly necessary cookies enabled;",
                "an active e-mail address."
              ] }
            ] },
            "The provision of unlawful content by the Client is prohibited.",
            "The Client may turn on visit statistics (Mytko Factory Analytics) and the retrieval of Google Search Console data for the Website, within the scope described in the Price List. The rules are set out in § 18."
          ] }
        ] },
        { id: "account", number: "§ 4", title: "Account", blocks: [
          { ol: [
            { text: "An Account is created:", blocks: [
              { ul: [
                "by entering an e-mail address and password and confirming the address with a code sent by e-mail; or",
                "by signing in with Google."
              ] }
            ] },
            "By creating an Account, the Client accepts the Terms. The agreement for maintaining the Account is concluded for an indefinite period and is free of charge.",
            "The Client does not share their password with other persons and is responsible for actions performed from their Account.",
            "The Client may delete the Account at any time on the \"My account\" page. If the Client has a published Website, the Client first writes to the Service Provider, who disables the Website and then deletes the Account.",
            "The Service Provider deletes the Account after 12 months without signing in, giving notice of this by e-mail one month in advance, unless the Client has an active Subscription.",
            "The Service Provider may block the Account if the Client grossly breaches the Terms, in particular by providing unlawful content or attempting to disrupt the operation of the Service. The Service Provider informs the Client of the block and the reason for it.",
            "An order is placed by an adult or by a minor with the consent of their statutory representative."
          ] }
        ] },
        { id: "free-project", number: "§ 5", title: "Free Project", blocks: [
          { ol: [
            "The Brief can be filled in and sent without an Account. By sending the Brief without an Account, the Client accepts the Terms. A Project prepared from such a Brief is shown blurred. To see and use it, the Client creates an Account or signs in with the e-mail address given in the Brief; the Project is then assigned to the Account. A Brief and Project not assigned to an Account within 3 days of the Project's preparation are deleted. At most 2 Briefs without an Account may be sent from one IP address per day.",
            "Each Client may order one Project free of charge. Further Projects are paid in accordance with the Price List. To prevent abuse, the Service Provider keeps a hash of the e-mail address for which it prepared a free Project, on the terms described in the Privacy Policy. A Project sent without an Account counts as the free Project only from the moment it is assigned to the Account. If the Client has already used the free Project, the next Project stays blurred, is not assigned to the Account and is deleted 3 days after its preparation, like any Project not assigned to an Account.",
            "On the basis of the Brief, the Service prepares the Project with the help of artificial intelligence (§ 12). The scope of free changes (e.g. the number of revisions and regenerations) is set out in the Price List.",
            "The Project is available to the Client for 30 days from its preparation. The Client may extend this period once, free of charge, by 30 days. After the period expires, the Project is deleted in accordance with the Privacy Policy.",
            "The Client may delete the Project at any time on the \"My account\" page. This does not apply to a published Website (§ 9 and § 15). Deleting the Project does not restore the right to a free Project.",
            "Preparation of the Project does not oblige the Client to purchase a Subscription."
          ] }
        ] },
        { id: "order", number: "§ 6", title: "Ordering publication and conclusion of the Agreement", blocks: [
          { ol: [
            "To publish the Website, the Client orders a Subscription on the order page in the Service.",
            { text: "Before placing the order, the Client sees a summary, which contains:", blocks: [
              { ul: [
                "the Service Provider's details;",
                "the scope of the service;",
                "the total price and the billing period;",
                "information about automatic renewal and how to cancel;",
                "the consequences of non-payment;",
                "information about the right to withdraw from the Agreement and about complaints."
              ] }
            ] },
            "The Client places the order by accepting the Terms together with the Data Processing Agreement (Annex 1) and clicking the \"Order with obligation to pay\" button. The Client then pays for the order on the Stripe payment page.",
            "The Agreement is concluded when the payment operator confirms the payment.",
            "Promptly after the conclusion of the Agreement, the Service Provider sends the Client, to their e-mail address, a confirmation of the conclusion of the Agreement in PDF format, together with the Terms in the version accepted by the Client and the model form for withdrawal from the Agreement. The confirmation is also available on the \"My account\" page.",
            "After the conclusion of the Agreement, the Website is published at an address in the live.factory.mytko.dev domain or in the Client's domain (§ 14)."
          ] }
        ] },
        { id: "prices", number: "§ 7", title: "Prices and payments", blocks: [
          { ol: [
            "Prices are stated in the Price List in Polish zloty and are final prices. The Service Provider is not an active VAT payer (it uses the subjective VAT exemption), so VAT is not added to the prices.",
            "The price in the Price List applicable at the time the order is placed is binding.",
            "Payments are handled by Stripe Payments Europe, Ltd. The Client sees the available payment methods on the payment page.",
            "The Subscription is paid in advance for each billing period and renews automatically until cancelled (§ 9). The fee for the next period is charged at the start of that period.",
            "After each payment, the Client receives a sales document by e-mail.",
            "The Service Provider may change the Subscription price for future periods for valid reasons, such as an increase in the costs of hosting, AI services or payments, or a change in the law. The Service Provider informs the Client of the change by e-mail at least 30 days before it takes effect. A Client who does not accept the new price may cancel the Subscription before that date. In that case, the existing price applies until the end of the paid period."
          ] }
        ] },
        { id: "free-part", number: "§ 8", title: "Free part of the Service and the Agreement", blocks: [
          { p: "The rules in § 9 apply to the Subscription. The Client may cancel the free services (Account, Brief, Project, chat) at any time by deleting the Account." }
        ] },
        { id: "cancellation", number: "§ 9", title: "Cancellation, non-payment, withdrawal from the Agreement and refunds", anchor: "zwroty", blocks: [], sections: [
          { id: "subscription-cancellation", title: "Cancellation of the Subscription", blocks: [
            { ol: [
              "The Client may cancel the Subscription at any time on the \"My account\" page (the \"Cancel subscription\" button) or by e-mail to factory@mytko.dev.",
              "Cancellation takes effect at the end of the paid billing period. Until then, the Website continues to operate. No refund is due for a started, paid period, subject to points 9–14 below."
            ] }
          ] },
          { id: "non-payment", title: "Non-payment", blocks: [
            { ol: [
              "If the payment for the next period fails, the Service Provider retries the payment for 7 days and asks the Client to update the payment method. During this time the Website continues to operate.",
              "If the payment is not settled within 7 days, the Service Provider blocks the Website (the Website is no longer available at its address) and the Agreement expires."
            ], start: 3 }
          ] },
          { id: "after-blocking", title: "After the Website is blocked", blocks: [
            { ol: [
              "The Website is also blocked after the end of the paid period following cancellation and after withdrawal from the Agreement.",
              "After blocking, the Service Provider stores the Website and the Project data for 6 months. During this time the Client may resume the Subscription by paying for it again, and the Website returns without the need to create it from scratch.",
              "The Service Provider reminds the Client several times by e-mail of the deletion date, including 14 days and 3 days before it.",
              "6 months after blocking, the Service Provider deletes the Website and the Project data. Before deletion, the Client may download their data and content (§ 15)."
            ], start: 5 }
          ] },
          { id: "withdrawal", title: "Withdrawal from the Agreement (Consumers and Sole Traders with Consumer Rights)", blocks: [
            { ol: [
              "A Consumer and a Sole Trader with Consumer Rights may withdraw from the Agreement without giving any reason within 14 days of the day it was concluded.",
              { text: "To withdraw, it is sufficient to send a statement before the deadline expires:", blocks: [
                { ul: [
                  "using the \"Withdraw from the agreement\" button on the \"My account\" page;",
                  "by e-mail to factory@mytko.dev; or",
                  "by post to the Service Provider's address."
                ] },
                { p: "The model form (Annex 2) may be used, but this is not mandatory. The Service Provider promptly confirms receipt of the statement by e-mail." }
              ] },
              "The Subscription is provided immediately after the conclusion of the Agreement. Therefore, when placing the order, the Client expressly requests that the provision of the service begin before the period for withdrawal from the Agreement expires (by ticking the relevant box in the order summary). If the Client then withdraws from the Agreement, the Client pays for the service provided up to the time of withdrawal, in proportion to the number of days in the paid period.",
              { text: "If the Price List provides for a one-off fee for preparing the Website for publication, the Client loses the right to withdraw from the Agreement in that part once that service has been fully performed, if:", blocks: [
                { ul: [
                  "before it began, the Client expressly requested an earlier start; and",
                  "the Client was informed that after the service has been fully performed they will lose the right of withdrawal, and acknowledged this."
                ] }
              ] },
              "The Service Provider refunds the payment (or part of it in accordance with point 11) to the Client within 14 days of receiving the withdrawal statement, using the same payment method, unless the Client agrees to another one, at no cost to the Client. After withdrawal, the Website is blocked in accordance with points 5–8.",
              "A Client who is neither a Consumer nor a Sole Trader with Consumer Rights does not have the right of withdrawal."
            ], start: 9 }
          ] }
        ] },
        { id: "complaints", number: "§ 10", title: "Complaints and conformity of the service with the Agreement", blocks: [
          { ol: [
            "The Service Provider is responsible for the conformity of the service with the Agreement.",
            { text: "A complaint may be submitted:", blocks: [
              { ul: [
                "on the \"My account\" page (\"Submit a complaint\");",
                "by e-mail to factory@mytko.dev; or",
                "by post to the Service Provider's address."
              ] },
              { p: "The complaint should state the Agreement number or the Website address and a description of the problem." }
            ] },
            "The Service Provider responds to a complaint within 14 days of receiving it. If the Service Provider does not respond within this period to a complaint of a Consumer or a Sole Trader with Consumer Rights, the Service Provider is deemed to have accepted the complaint.",
            "If the service does not conform to the Agreement, a Consumer and a Sole Trader with Consumer Rights may demand that it be brought into conformity. In the cases provided for in the Consumer Rights Act (ustawa o prawach konsumenta), they may also submit a statement of price reduction or of withdrawal from the Agreement.",
            "With respect to Clients who are neither Consumers nor Sole Traders with Consumer Rights, the Service Provider's liability is set out in § 17."
          ] }
        ] },
        { id: "client-content", number: "§ 11", title: "Client content", blocks: [
          { ol: [
            "The Client declares that they have the right to the content they provide: texts, photos, logos, trade marks, customer reviews and data of other persons (e.g. the team). The Client also declares that its publication does not infringe the rights of other persons.",
            "The Client grants the Service Provider a free-of-charge, non-exclusive licence to use this content to the extent necessary to provide the services: storage, processing (including by AI tools), combining with other elements of the Website, and making it publicly available on the Website. The licence lasts for the period of provision of the services and the storage period set out in the Terms.",
            { text: "The Client is responsible for the truthfulness and lawfulness of the content on the Website, in particular:", blocks: [
              { ul: [
                "prices and contact details;",
                "information whose publication is required by the regulations governing their business;",
                "claims about health, results and qualifications."
              ] }
            ] },
            "If the Client imports into the Brief reviews from their profiles on other services, the Client declares that these are reviews from their customers and that they may publish them on their Website.",
            "The Service Provider may show the Client's Website as an example of work done by Mytko Factory only with the Client's separate, voluntary consent. The Client may withdraw this consent at any time on the \"My account\" page."
          ] }
        ] },
        { id: "ai", number: "§ 12", title: "Artificial intelligence", blocks: [
          { ol: [
            "The texts, layout, choice of photos and some of the descriptions of the Project and the Website are prepared by artificial intelligence (the Claude model by Anthropic), on the basis of the Brief. Public information about the Client's business found on the Internet may also be used in the process.",
            "Content prepared by AI may contain errors or inaccuracies. The Client checks the Project before publication and may correct it in the editor. Brief fields filled in by AI are marked.",
            "Websites prepared in the Service contain a marking in their code stating that their content was created with the help of AI.",
            "The Service Provider does not make decisions concerning the Client based solely on automated processing that produce legal effects."
          ] }
        ] },
        { id: "rights", number: "§ 13", title: "Rights to the Website", blocks: [
          { ol: [
            [{ b: "Texts prepared for the Client:" }, " to the extent that the Service Provider holds rights to them, the Service Provider grants the Client a free-of-charge, non-exclusive licence, unlimited in time, to use them, including after the end of the Agreement. Content generated by AI may not be a work within the meaning of copyright law."],
            [{ b: "Code, templates and section layouts:" }, " belong to the Service Provider. The Client uses them as part of the Website for the duration of the Subscription."],
            [{ b: "Stock photos:" }, " come from the Pixabay service and are made available under that service's licence."],
            [{ b: "Fonts:" }, " are made available under open licences."]
          ] }
        ] },
        { id: "domains", number: "§ 14", title: "Domains", blocks: [
          { ol: [
            "The Website may operate at a free address in the live.factory.mytko.dev domain. This address belongs to the Service Provider and cannot be transferred.",
            "The Client may connect their own domain by setting its DNS records in accordance with the instructions in the Service. The domain remains the Client's property, and the Client is responsible for paying for it and renewing it with their registrar.",
            "The Service Provider may offer the purchase of domains in the future. The rules for such a service will then be added to the Terms."
          ] }
        ] },
        { id: "termination", number: "§ 15", title: "Termination of the Agreement and Client data", blocks: [
          { ol: [
            { text: "The Agreement ends:", blocks: [
              { ul: [
                "at the end of the paid period following cancellation;",
                "after the payment deadline expires without payment (§ 9 point 4);",
                "after withdrawal from the Agreement;",
                "after its termination by the Service Provider in accordance with § 16 point 6."
              ] }
            ] },
            "The Client may at any time, including after the end of the Agreement, until the data is deleted, download their data on the \"My account\" page: the Website texts, uploaded photos, blog posts and Account data.",
            "The time limits for deleting data after the end of the Agreement are set out in § 9 and in the Privacy Policy."
          ] }
        ] },
        { id: "content-rules", number: "§ 16", title: "Content rules and reporting illegal content", blocks: [
          { ol: [
            { text: "The following content may not be published on the Website:", blocks: [
              { ul: [
                "unlawful content;",
                "content infringing the rights of other persons (including copyright, trade marks, personal rights);",
                "content misleading as to identity or offer;",
                "content inciting violence or hatred;",
                "pornographic content;",
                "content intended to fraudulently obtain data or money;",
                "malicious software."
              ] }
            ] },
            { text: "Anyone may report content they consider illegal:", blocks: [
              { ul: [
                "via the form at factory.mytko.dev/zglos-tresc (a \"Report content\" link is also in the footer of every Website); or",
                "by e-mail to factory@mytko.dev."
              ] },
              { p: "The report should contain:" },
              { ul: [
                "the exact address of the content;",
                "an explanation of why it is illegal;",
                "the full name and e-mail address of the person reporting (not required for reports concerning certain offences against children);",
                "a statement that the report is made in good faith."
              ] }
            ] },
            "The Service Provider confirms receipt of the report, examines it without undue delay and informs the person reporting of the decision.",
            { text: "If the Service Provider restricts access to the Website or part of it, the Service Provider informs the Client of:", blocks: [
              { ul: [
                "the decision;",
                "the reasons for it, including the grounds and facts;",
                "whether the decision was the result of a report;",
                "the possibility of appeal (a reply to the e-mail within 14 days) and of judicial redress."
              ] },
              { p: "The Service Provider considers the appeal within 14 days." }
            ] },
            "The Service Provider stores the files of a Website disabled due to a breach for up to 6 months, and then deletes them.",
            "In the event of a gross or repeated breach, the Service Provider may terminate the Agreement without notice. In that case the Client is entitled to a refund of the fee for the unused part of the period, unless the breach consisted of intentionally publishing criminal content.",
            [{ b: "Point of contact" }, " for authorities of EU Member States, the European Commission and recipients of the service (Art. 11 and 12 of the Digital Services Act): factory@mytko.dev. Languages of contact: Polish, Ukrainian, English."]
          ] }
        ] },
        { id: "liability", number: "§ 17", title: "Liability and availability", blocks: [
          { ol: [
            "The Service Provider makes every effort to ensure that the Service and the Websites operate without interruption. However, a technical interruption may occur, in particular due to maintenance, failures on the part of providers or force majeure. The Service Provider gives advance notice of planned longer interruptions, where possible.",
            "The Service Provider makes backups in accordance with the Privacy Policy. The Client is advised to also keep their own copies of the materials they provide.",
            "With respect to Consumers and Sole Traders with Consumer Rights, the Service Provider is liable on general principles, and the Terms do not limit their rights under the law.",
            { text: "With respect to other Clients:", blocks: [
              { ul: [
                "the Service Provider's liability is limited to the amount of fees paid by the Client in the 12 months before the event;",
                "it does not cover lost profits."
              ] },
              { p: "The limitation does not apply to damage caused intentionally." }
            ] }
          ] }
        ] },
        { id: "personal-data", number: "§ 18", title: "Personal data", blocks: [
          { ol: [
            "The controller of the Client's personal data is the Service Provider. Details are set out in the Privacy Policy.",
            "With regard to the data of persons visiting the Website (including visit statistics) and contacting via its form, as well as the data of other persons that the Client has placed in the Brief, the controller is the Client, and the Service Provider processes the data on the Client's behalf, under the Data Processing Agreement (Annex 1).",
            "By turning on visit statistics in the Website's settings, the Client instructs the Service Provider to run them under the Data Processing Agreement. Statistics are collected only after the visitor's consent, given in the consent window that the Service Provider provides on the Website. The Client does not turn off or bypass the consent window and does not try to recognise visitors from the statistics, in particular by combining them with messages from the form.",
            "By turning on the retrieval of Google Search Console data, the Client agrees that the Service Provider's Google account becomes a verified owner of the Client's domain in Google Search Console. For an address in the live.factory.mytko.dev domain, the data comes from the account of the Service Provider, which owns that domain. The Client may add their own Google account as an owner. The data may cover up to 90 days before the feature was turned on, including a period before the Client acquired the domain. When the feature is disconnected or the Agreement ends, the Service Provider removes its verification and the retrieved data."
          ] }
        ] },
        { id: "changes", number: "§ 19", title: "Amendments to the Terms", blocks: [
          { ol: [
            { text: "The Service Provider may amend the Terms for valid reasons:", blocks: [
              { ul: [
                "a change in the law;",
                "a change in the scope or manner of providing services;",
                "a change of providers or payment methods;",
                "security reasons;",
                "the need to remove ambiguities."
              ] }
            ] },
            "The Service Provider informs Clients with an Account of the amendment by e-mail and by a message in the Service, at least 14 days before it takes effect.",
            "Changes that do not worsen the Clients' position, in particular those introducing new features or new ways of using the Service, may take effect on the day of publication.",
            "A Client with an active Subscription who does not accept the amendments may cancel the Subscription before they take effect, at no additional cost. The amendments do not affect the price of a period already paid for.",
            "Previous versions of the Terms are available in the archive on the Service's website."
          ] }
        ] },
        { id: "final", number: "§ 20", title: "Final provisions", blocks: [
          { ol: [
            "The Agreement is governed by Polish law. The choice of law does not deprive the Consumer of the protection afforded by the mandatory provisions of the law of the country of their habitual residence.",
            "Disputes with Consumers are resolved by the courts having jurisdiction under general rules. Disputes with other Clients are resolved by the court having jurisdiction for the Service Provider's place of residence.",
            "A Consumer may use out-of-court methods of handling complaints and pursuing claims, in particular the assistance of the municipal or district consumer ombudsman (miejski lub powiatowy rzecznik konsumentów) or mediation before the provincial inspectorate of the Trade Inspection (Inspekcja Handlowa). Information: uokik.gov.pl.",
            "The Polish version of the Terms is binding. The Ukrainian and English versions are translations.",
            "The Terms are effective from {effective}."
          ] }
        ] },
        { id: "annex-dpa", title: "Annex 1. Personal Data Processing Agreement", anchor: "umowa-powierzenia", blocks: [
          { p: ["Concluded between the ", { b: "Client" }, " (the data controller, hereinafter the \"Controller\") and the ", { b: "Service Provider" }, " (the processor, hereinafter the \"Processor\"), upon the conclusion of the Agreement (§ 6 of the Terms), pursuant to Art. 28 GDPR."] },
          { ol: [
            { text: [{ b: "Subject matter and duration." }, " The Processor processes personal data on behalf of the Controller for the period of provision of the services and the storage period set out in the Terms, for the purpose of:"], blocks: [
              { ul: [
                "preparing the Website content;",
                "publishing and maintaining (hosting) the Website;",
                "handling the Website contact form;",
                "making backups;",
                "running visit statistics for the Website, if the Controller turns them on;",
                "retrieving Google Search Console data about the Website's domain, if the Controller turns it on."
              ] }
            ] },
            { text: [{ b: "Nature of processing:" }], blocks: [
              { ul: [
                "storage;",
                "processing by AI tools when preparing content;",
                "making available on the Website;",
                "forwarding messages from the form by e-mail to the Controller;",
                "protection against spam;",
                "collecting and combining visit events into statistics and making them available to the Controller in the panel and in exports;",
                "retrieving data from Google Search Console;",
                "backups;",
                "deletion."
              ] }
            ] },
            { text: [{ b: "Type of data:" }], blocks: [
              { ul: [
                "data of persons placed by the Controller in the Brief and on the Website (e.g. first names, roles, photos, reviews);",
                "data sent via the Website contact form (e.g. first name, e-mail, phone, message content and other fields set by the Controller);",
                "visitors' IP addresses, used only in real time in the server's memory for limits and protection against abuse, without being recorded;",
                "visit statistics data collected after the visitor's consent: a hash of the browser tab identifier (within one day), pages viewed, the source of the visit and campaign parameters, device type, browser and system family, time and events (e.g. clicks, a form submission without the message content);",
                "Google Search Console data about the Website's domain (queries aggregated by Google, clicks, impressions, index status), as a rule without personal data."
              ] }
            ] },
            { text: [{ b: "Categories of persons:" }], blocks: [
              { ul: [
                "persons visiting the Website;",
                "persons contacting via the form;",
                "persons whose data the Controller has placed on the Website (e.g. employees, collaborators, authors of reviews)."
              ] }
            ] },
            [{ b: "Instructions." }, " The Processor processes the data only on documented instructions from the Controller. The instructions are the Terms, the Project and Website settings and instructions sent by e-mail. If an instruction infringes the law, the Processor informs the Controller of this."],
            [{ b: "Confidentiality." }, " The data is processed only by the Processor personally, subject to confidentiality."],
            { text: [{ b: "Security." }, " The Processor applies the measures referred to in Art. 32 GDPR, in particular:"], blocks: [
              { ul: [
                "encryption of connections (HTTPS);",
                "access control to servers;",
                "storage of passwords in hashed form;",
                "backups;",
                "no visit logs containing IP addresses;",
                "statistics without IP addresses and without identifiers linking visits across websites, pseudonymised with a secret key;",
                "encrypted backups."
              ] }
            ] },
            [{ b: "Location and periods." }, " The data is processed on OVH servers in the EU, and backups on the Processor's server in Poland. The Processor keeps detailed statistics records for 180 days (the Controller may shorten this to 30 days), daily summary statistics for 25 months and Google Search Console data for up to 25 months. In encrypted backups the data may remain for no longer than 6 months after these periods. The Processor does not use the data for its own purposes."],
            { text: [{ b: "Sub-processing." }, " The Controller gives general consent to the use of sub-processors:"], blocks: [
              { ul: [
                [{ b: "OVH SAS" }, " (France, EU): servers and hosting;"],
                [{ b: "Resend Inc." }, " (USA, EU-US Data Privacy Framework and standard contractual clauses): sending messages from the form;"],
                [{ b: "Anthropic" }, " (Anthropic Ireland Ltd, Anthropic PBC, USA, standard contractual clauses): preparing the Website content."]
              ] },
              { p: "The Processor informs the Controller by e-mail at least 14 days in advance of any intended addition or change of a sub-processor. The Controller may object and, if the parties do not reach agreement, may terminate the Agreement at no cost. The Processor imposes on sub-processors the same data protection obligations as in this agreement." }
            ] },
            { text: [{ b: "Assistance." }, " The Processor assists the Controller, as far as possible:"], blocks: [
              { ul: [
                "in exercising the rights of data subjects (e.g. it forwards requests received and enables the deletion or release of data);",
                "in fulfilling the obligations under Art. 32–36 GDPR;",
                "in the panel the Controller can delete all statistics of the Website at any time; the statistics do not allow a visitor to be identified (Art. 11 GDPR), so a person's request needs details of their visit."
              ] }
            ] },
            [{ b: "Breaches." }, " The Processor notifies the Controller of a data protection breach without undue delay, and no later than 48 hours after discovering it, together with the information needed to report it to the supervisory authority."],
            [{ b: "Termination." }, " After the provision of services ends, the Processor deletes the data within the time limits set out in § 9 of the Terms, and from backups within 6 months at the latest. Before deletion, the Controller may download the data (§ 15 of the Terms). The Processor forwards messages from the form on an ongoing basis and does not store them, except for undelivered messages (up to 30 days). Statistics and Google Search Console data are deleted together with the Project, and the Processor's verification in Google Search Console is removed when the feature is disconnected or the Agreement ends."],
            [{ b: "Information and audit." }, " The Processor makes available to the Controller the information necessary to demonstrate compliance with the obligations under Art. 28 GDPR. An audit takes place primarily in the form of written questions. An on-site audit is possible with 14 days' prior notice, at the Controller's expense, in a manner that does not disrupt the operation of the services."],
            [{ b: "Other provisions." }, " The Data Processing Agreement remains in force for the term of the Agreement and for the data storage period after its end. Matters not regulated herein are governed by the Terms and the GDPR."]
          ] }
        ] },
        { id: "annex-withdrawal", title: "Annex 2. Model withdrawal form", anchor: "wzor-odstapienia", blocks: [
          { p: "(complete and return this form only if you wish to withdraw from the contract)" },
          { p: "To: Dmytro Rohov (Mytko), ul. Ścinawska 24/26, 53-629 Wrocław, Poland, e-mail: factory@mytko.dev" },
          { p: "I/We(*) hereby give notice that I/We(*) withdraw from my/our(*) contract for the provision of the following service: Mytko Factory Subscription, contract no. ............" },
          { p: "Date of conclusion of the contract: ............" },
          { p: "Name of consumer(s): ............" },
          { p: "Account e-mail address: ............" },
          { p: "Address of consumer(s): ............" },
          { p: "Signature of consumer(s) (only if this form is notified on paper): ............" },
          { p: "Date: ............" },
          { p: "(*) Delete as appropriate." }
        ] }
      ]
    }
  }
});

export default TERMS_1_2;

function deepFreeze(value) {
  if (value && typeof value === "object") {
    for (const inner of Object.values(value)) deepFreeze(inner);
    Object.freeze(value);
  }
  return value;
}

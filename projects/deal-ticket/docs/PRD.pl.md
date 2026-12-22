🇬🇧 [English version](PRD.md)

# PRD: Deal Ticket v2

| | |
|---|---|
| **Status** | Zatwierdzony |
| **Właścicielka** | Design lead |
| **Ostatnia aktualizacja** | 2026-12-22 |
| **Na podstawie** | Audyt UX Deal Ticket v1 ([demo na żywo](https://deal-ticket.onrender.com)) |

> **Zastrzeżenie.** Deal Ticket to demo do nauki, pokazujące **fikcyjną** platformę tradingową. Ceny, wielkości kontraktów i wartości konta są zmyślone. Limity dźwigni odpowiadają zasadom ESMA dla klientów detalicznych tylko po to, żeby demo zachowywało się realistycznie. Nic tutaj nie jest prawdziwym handlem ani poradą finansową.

---

## 1. Problem

Deal Ticket v1 pozwala złożyć zlecenie, ale nie pokazuje informacji, których użytkownik potrzebuje, zanim zaryzykuje pieniądze. Nic też nie mówi, gdy system jest zajęty albo coś się psuje.

1. **Brak obrazu ryzyka przed wysłaniem.** Użytkownik ustawia stop loss, ale nie widzi, ile to znaczy w pieniądzach ani ile depozytu zablokuje zlecenie. Pierwszą kwotę w walucie widzi dopiero po wysłaniu zlecenia.
2. **Ciche czekanie i niejasne błędy.** Po 15 minutach bez odwiedzin hostowane demo zasypia, a pierwsze ładowanie trwa około minuty bez żadnego wyjaśnienia. W trakcie wysyłania zlecenia przycisk jest zablokowany, ale nic nie mówi dlaczego. Błędy sieci nie są w ogóle obsługiwane.
3. **Ukryty poślizg cenowy (slippage).** Ekran odświeża ceny co 2 sekundy, a serwer realizuje zlecenie po swojej bieżącej cenie. Cena wykonania może się różnić od tej, którą widział użytkownik, a potwierdzenie tego nie pokazuje.
4. **Kolor jest jedynym sygnałem odróżniającym Buy od Sell.** To narusza [WCAG 2.2 SC 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) i jest ryzykowne dla osób z zaburzeniami widzenia barw, zwłaszcza na ekranie, na którym wybór złej strony kosztuje pieniądze.

## 2. Użytkownik

**Główny: trader detaliczny na telefonie.** Klient detaliczny w rozumieniu ESMA. Handluje własnymi pieniędzmi w małych wielkościach, często na telefonie, między innymi zajęciami. Wie, czym jest stop loss, ale nie liczy depozytu w głowie. Najbardziej boi się kosztownej pomyłki: złego kierunku, złej wielkości albo ceny, której się nie spodziewał.

**Drugi: osoba oglądająca demo.** Hiring manager albo inny designer, który otwiera link z portfolio. Ocenia, czy myślenie produktowe się broni: uczciwe stany, jasna informacja o ryzyku, dostępne kontrolki. Dla tej osoby stan wybudzania serwera to pierwsze wrażenie.

## 3. Cele i metryki

| Cel | Metryka | Wartość docelowa | Jak mierzymy w demo |
|---|---|---|---|
| Użytkownik zna ryzyko, zanim się zobowiąże | Odsetek zleceń wysłanych przez krok podsumowania | 100% | W kodzie: `POST /api/orders` jest wywoływany tylko z przycisku Confirm |
| Wartości ryzyka są poprawne | Potencjalna strata i depozyt zgadzają się z obliczeniem referencyjnym | 100% przypadków testowych | Testy jednostkowe z przykładami z sekcji 6 |
| Żadnego niewyjaśnionego czekania | Każdy stan ładowania i błędu ma komunikat i akcję | 3 z 3 stanów | Kryteria akceptacji B1–B3 są spełnione |
| Slippage jest widoczny | Zlecenia, których potwierdzenie pokazuje cenę wykonania i różnicę | 100% | Zapisane zlecenia zawierają `requestedPrice` i `fillPrice` |
| Slippage mieści się w tym, co użytkownik zaakceptował | Zlecenia wykonane poza tolerancją bez requote | 0 | Test serwera: ruch ceny ponad tolerancję zawsze daje requote |
| Buy/Sell da się odczytać bez koloru | Sygnał inny niż kolor i dostępna nazwa na obu przyciskach | Zgodność z WCAG 1.4.1 oraz kontrast 1.4.3 ≥ 4,5:1 | Ręczne sprawdzenie w skali szarości i z VoiceOver |

## 4. Zakres v2

### A. Podsumowanie zlecenia przed wysłaniem

Kliknięcie przycisku zlecenia już go nie wysyła, tylko otwiera **podsumowanie**, które zawiera:
- instrument, kierunek, wielkość, cenę wejścia (bieżący bid albo ask), stop loss i take profit,
- **potencjalną stratę przy stop lossie** i **potencjalny zysk przy take profit**, obok siebie, w walucie konta,
- **wymagany depozyt** w walucie konta, razem z użytą dźwignią (np. „30:1”),
- tolerancję poślizgu (patrz C),
- przycisk **Confirm**, który wysyła zlecenie, i przycisk **Back**, który wraca do formularza z zachowanymi wartościami.

**Zasady obliczeń (wartości demo)**

| Element | Zasada |
|---|---|
| Waluta konta | USD (fikcyjne konto) |
| Wielkość kontraktu | FX: 1 lot = 100 000 jednostek waluty bazowej. Złoto: 1 lot = 100 uncji |
| Dźwignia (limity ESMA dla klientów detalicznych) | Główne pary walutowe (EUR/USD, GBP/USD, USD/JPY): 30:1. Złoto: 20:1 |
| Wymagany depozyt | `wielkość × wielkośćKontraktu × cenaWejścia ÷ dźwignia`, przeliczone na USD |
| Potencjalna strata przy SL | `wielkość × wielkośćKontraktu × |cenaWejścia − stopLoss|`, przeliczone na USD |
| Potencjalny zysk przy TP | `wielkość × wielkośćKontraktu × |takeProfit − cenaWejścia|`, przeliczone na USD |
| Przeliczenie na USD | Instrumenty kwotowane w USD (EUR/USD, GBP/USD, złoto): bez przeliczenia. USD/JPY: depozyt jest już w USD (waluta bazowa). Strata i zysk są w JPY: stratę dzielimy przez cenę stop lossa, a zysk przez cenę take profit |
| Brak stop lossa | Zamiast kwoty podsumowanie pokazuje „No stop loss: potential loss is not limited” |
| Brak take profit | Zamiast kwoty podsumowanie pokazuje „No take profit set” |

Dźwignia i wielkość kontraktu są zapisane dla każdego instrumentu w `data/instruments.json`, więc frontend i backend korzystają z tych samych wartości.

### B. Stany systemu

Każdy stan mówi, **co się dzieje** i **co użytkownik może zrobić**.

| Stan | Kiedy | Komunikat (szkic tekstu) | Akcja |
|---|---|---|---|
| **Wybudzanie serwera** | Pierwsze wywołanie API trwa dłużej niż 3 s | „Starting the demo server. This can take up to a minute after a quiet period.” Wskaźnik postępu | Nie jest potrzebna. Po 90 s przechodzi w stan błędu |
| **Wysyłanie zlecenia** | Między kliknięciem Confirm a odpowiedzią | Etykieta przycisku „Sending…”, formularz zablokowany | Brak. Nie da się wysłać zlecenia dwa razy |
| **Błąd** | Awaria sieci, przekroczenie czasu albo błąd serwera (5xx) | Prosty opis, np. „We couldn't reach the server. Your order was not placed.” | **Try again**, z zachowaniem wpisanych wartości |

Błędy walidacji (400) działają jak w v1: komunikat pojawia się nad przyciskiem zlecenia. *(Doprecyzowane podczas implementacji: serwer zwraca same komunikaty, bez nazwy pola, więc pokazanie ich przy polu wymaga zmiany API. Przeniesione do backlogu, punkt B3).*

*Dopóki nie ma podsumowania (PR 4), te stany dotyczą przycisku „Place order”: pokazuje on „Sending…”, a **Try again** ponownie sprawdza zlecenie z wartościami z formularza i aktualnymi cenami, a potem je wysyła. PR 4 przenosi oba zachowania na Confirm i podsumowanie.*

### C. Slippage

- **Przed wysłaniem:** podsumowanie informuje, że cena wykonania może się różnić od pokazanej, i podaje **tolerancję poślizgu**.
- **Tolerancja:** domyślnie 2 pipsy dla FX i 20 pipsów (2,00 USD) dla złota. Użytkownik może ją zmienić w podsumowaniu, w zakresie od 0 do 10 pipsów dla FX i od 0 do 100 dla złota.
- **Requote:** jeśli cena na serwerze zmieniła się na niekorzyść użytkownika o więcej niż tolerancja, zlecenie **nie** jest wykonywane. Użytkownik widzi nową cenę oraz zaktualizowaną potencjalną stratę i depozyt, i wybiera **Accept new price** albo **Cancel**. Ruch na korzyść użytkownika zawsze kończy się wykonaniem po lepszej cenie.
- **Najwyżej jeden requote:** po zaakceptowaniu nowej ceny zlecenie jest wykonywane, jeśli cena nadal mieści się w tolerancji względem tej nowej ceny. Jeśli nie, zlecenie nie jest składane, drugiego requote nie ma, a użytkownik widzi komunikat „The price is moving too fast, so we can't place your order right now. Your order was not placed.”
- **Potwierdzenie:** pokazuje cenę wykonania, cenę, którą widział użytkownik, i różnicę w pipsach oraz w USD (np. „Filled at 1.08506, 0.6 pips worse than 1.08500 (−6.00 USD)”).

Zmiana w API: `POST /api/orders` przyjmuje `requestedPrice`, `slippageTolerancePips` i `requoteAccepted`. Gdy cena jest poza tolerancją, odpowiada `409 Conflict` z nową ceną. Gdy `requoteAccepted` ma wartość `true`, a cena znów jest poza tolerancją, odpowiada `409 Conflict` z `reason: "price_moving_too_fast"` i bez nowej ceny. Przyjęte zlecenia zapisują `requestedPrice` i `fillPrice`.

### D. Strzałki przy Buy/Sell

- Buy pokazuje **▲**, a Sell **▼** obok etykiety, dodatkowo do koloru.
- Dla czytników ekranu strzałki są dekoracją (`aria-hidden="true"`). Tekst przycisku („Buy” / „Sell”) pozostaje jego dostępną nazwą.
- Wybrana strona jest ogłaszana jako stan przycisku radiowego: przyciski tworzą `role="radiogroup"` z przyciskami `role="radio"` i `aria-checked`, bo Buy i Sell się wykluczają. *(Zmienione podczas implementacji z `aria-pressed`, który służy do niezależnych przełączników).*
- Tekst i strzałki mają kontrast co najmniej 4,5:1 w obu stanach, wybranym i niewybranym. Żeby to osiągnąć, wypełnione przyciski Sell mają ciemniejszy czerwony, `--sell-fill: #c9363b`: biały tekst ma na nim kontrast 5,15:1 (wcześniej 3,91:1).

## 5. Poza zakresem

- Dolna nawigacja i kolejne ekrany (Pozycje, Historia).
- Suwak ryzyka.
- Prawdziwe konto: saldo, wolny depozyt, wybór waluty konta. Konto jest fikcyjne i zawsze w USD.
- Trwałe zapisywanie zleceń. Hostowane demo nadal traci je przy restarcie.
- Margin close-out, ochrona przed ujemnym saldem i pozostałe zasady ESMA, które dotyczą otwartych pozycji, a nie składania zlecenia.

## 6. User stories i kryteria akceptacji

Kryteria mają format **Given / When / Then** (Zakładając / Gdy / Wtedy), więc każde da się zamienić na test automatyczny albo ręczny. Jeśli nie napisano inaczej, ceny są na czas testu stałe. Teksty widoczne w interfejsie zostają po angielsku, bo aplikacja jest po angielsku.

### A. Podsumowanie zlecenia

**A1. Jako trader chcę zobaczyć potencjalną stratę przed wysłaniem zlecenia, żeby wiedzieć, o jaką stawkę gram.**
- **Zakładając** EUR/USD z ask 1.08500, Buy, 1 lot, stop loss 1.08300, **gdy** otwieram podsumowanie, **wtedy** potencjalna strata wynosi **200,00 USD**.
- **Zakładając** USD/JPY z ask 151.520, Buy, 1 lot, stop loss 151.020, **gdy** otwieram podsumowanie, **wtedy** potencjalna strata wynosi **331,08 USD** (50 000 JPY ÷ 151,020).
- **Zakładając** złoto z ask 2330.40, Buy, 1 lot, stop loss 2320.40, **gdy** otwieram podsumowanie, **wtedy** potencjalna strata wynosi **1 000,00 USD**.
- **Zakładając** brak stop lossa, **gdy** otwieram podsumowanie, **wtedy** widzę „No stop loss: potential loss is not limited” i żadnej kwoty.

**A2. Jako trader chcę zobaczyć wymagany depozyt, żeby wiedzieć, jaką część konta zablokuje zlecenie.**
- **Zakładając** EUR/USD, Buy, 1 lot po 1.08500, **gdy** otwieram podsumowanie, **wtedy** depozyt wynosi **3 616,67 USD**, a pokazana dźwignia to **30:1**.
- **Zakładając** USD/JPY, 1 lot, **gdy** otwieram podsumowanie, **wtedy** depozyt wynosi **3 333,33 USD** (100 000 USD ÷ 30).
- **Zakładając** złoto, Buy, 1 lot po 2330.40, **gdy** otwieram podsumowanie, **wtedy** depozyt wynosi **11 652,00 USD**, a pokazana dźwignia to **20:1**.

**A3. Jako trader chcę świadomie potwierdzić zlecenie, żeby nie wysłać go przypadkiem.**
- **Zakładając** poprawnie wypełniony formularz, **gdy** klikam przycisk zlecenia, **wtedy** otwiera się podsumowanie i do `POST /api/orders` **nie** trafia żadne żądanie.
- **Zakładając** otwarte podsumowanie, **gdy** klikam **Confirm**, **wtedy** wysyłane jest dokładnie jedno żądanie zlecenia.
- **Zakładając** otwarte podsumowanie, **gdy** klikam **Back**, **wtedy** formularz pokazuje te same wartości, które wpisałam/wpisałem.
- **Zakładając** podsumowanie, **wtedy** każda kwota jest oznaczona jako demo („Demo values”).

**A4. Jako trader chcę zobaczyć potencjalny zysk przy take profit obok potencjalnej straty, żeby porównać możliwy zysk z ryzykiem.**
- **Zakładając** EUR/USD z ask 1.08500, Buy, 1 lot, take profit 1.08900, **gdy** otwieram podsumowanie, **wtedy** potencjalny zysk wynosi **400,00 USD**.
- **Zakładając** EUR/USD z bid 1.08490, Sell, 1 lot, take profit 1.08090, **gdy** otwieram podsumowanie, **wtedy** potencjalny zysk wynosi **400,00 USD**.
- **Zakładając** USD/JPY z ask 151.520, Buy, 1 lot, take profit 152.520, **gdy** otwieram podsumowanie, **wtedy** potencjalny zysk wynosi **655,65 USD** (100 000 JPY ÷ 152,520).
- **Zakładając** złoto z ask 2330.40, Buy, 1 lot, take profit 2350.40, **gdy** otwieram podsumowanie, **wtedy** potencjalny zysk wynosi **2 000,00 USD**.
- **Zakładając** ustawione stop loss i take profit, **gdy** otwieram podsumowanie, **wtedy** potencjalna strata i potencjalny zysk są pokazane obok siebie, w tej samej walucie i formacie.
- **Zakładając** brak take profit, **gdy** otwieram podsumowanie, **wtedy** widzę „No take profit set” i żadnej kwoty.

### B. Stany

**B1. Jako osoba odwiedzająca demo chcę wiedzieć, dlaczego aplikacja wolno się ładuje, żeby nie uznać jej za zepsutą.**
- **Zakładając**, że żądanie instrumentów nie dostało odpowiedzi po 3 s, **wtedy** widzę komunikat o wybudzaniu i wskaźnik postępu.
- **Zakładając**, że widać komunikat o wybudzaniu, **gdy** instrumenty dotrą, **wtedy** komunikat znika, a formularza można używać.
- **Zakładając** brak odpowiedzi po 90 s, **wtedy** pojawia się stan błędu z B3.

**B2. Jako trader chcę widzieć, że zlecenie jest wysyłane, żeby nie wysłać go dwa razy.**
- **Zakładając**, że kliknęłam/kliknąłem Confirm, **w trakcie** oczekiwania na odpowiedź przycisk ma etykietę „Sending…” i jest zablokowany, a formularza nie da się zmienić.
- **Zakładając**, że odpowiedź dotarła, **wtedy** formularz jest odblokowany.

**B3. Jako trader chcę wiedzieć, co poszło nie tak i co zrobić, żeby nie zgadywać, czy zlecenie zostało złożone.**
- **Zakładając**, że żądanie zlecenia nie powiodło się z powodu sieci albo błędu 5xx, **wtedy** widzę komunikat, że zlecenie **nie zostało złożone**, i przycisk **Try again**.
- **Zakładając**, że klikam **Try again**, **wtedy** podsumowanie otwiera się ponownie z moimi wartościami i aktualnymi cenami.
- **Zakładając** błąd walidacji 400, **wtedy** komunikat pojawia się jak w v1, nad przyciskiem zlecenia. *(Komunikaty przy polach: backlog, punkt B3).*

### C. Slippage

**C1. Jako trader chcę wiedzieć o poślizgu przed wysłaniem, żeby cena wykonania mnie nie zaskoczyła.**
- **Zakładając** otwarte podsumowanie, **wtedy** pokazuje ono tolerancję poślizgu (domyślnie 2 pipsy dla FX, 20 pipsów dla złota) i jedno zdanie wyjaśniające, czym jest slippage.
- **Zakładając**, że zmieniam tolerancję na wartość spoza zakresu, **wtedy** Confirm jest zablokowany, a komunikat podaje dozwolony zakres.

**C2. Jako trader chcę dostać requote, gdy cena zmieniła się za bardzo, żeby nigdy nie dostać gorszej ceny, niż zaakceptowałam/zaakceptowałem.**
- **Zakładając** Buy EUR/USD z ceną żądaną 1.08500 i tolerancją 2 pipsy, **gdy** ask na serwerze wynosi 1.08530, **wtedy** API odpowiada 409 z nową ceną i **żadne** zlecenie nie jest zapisywane.
- **Zakładając** to samo zlecenie, **gdy** ask na serwerze wynosi 1.08515, **wtedy** zlecenie jest wykonane po 1.08515.
- **Zakładając** Buy, **gdy** ask na serwerze jest niższy od ceny żądanej, **wtedy** zlecenie jest wykonane po niższej cenie, niezależnie od tolerancji.
- **Zakładając** requote, **wtedy** widzę nową cenę, zaktualizowaną potencjalną stratę i depozyt oraz przyciski **Accept new price** i **Cancel**. **Cancel** niczego nie wysyła.

**C3. Jako trader chcę zobaczyć faktyczną cenę wykonania, żeby wiedzieć, co naprawdę się stało.**
- **Zakładając** zlecenie wykonane po 1.08506, gdy widziałam/widziałem 1.08500 (Buy, 1 lot EUR/USD), **wtedy** potwierdzenie mówi „Filled at 1.08506, 0.6 pips worse than 1.08500 (−6.00 USD)”.
- **Zakładając**, że cena wykonania równa się cenie żądanej, **wtedy** potwierdzenie mówi „Filled at the requested price”.
- **Zakładając** przyjęte zlecenie, **wtedy** `data/orders.json` zapisuje zarówno `requestedPrice`, jak i `fillPrice`.

**C4. Jako trader chcę dostać najwyżej jeden requote, żeby nie utknąć w pętli nowych cen.**
- **Zakładając** Buy EUR/USD, tolerancję 2 pipsy i zaakceptowany requote do 1.08530, **gdy** ask na serwerze wynosi 1.08545, **wtedy** zlecenie jest wykonane po 1.08545.
- **Zakładając** ten sam zaakceptowany requote, **gdy** ask na serwerze wynosi 1.08560, **wtedy** API odpowiada 409 z `reason: "price_moving_too_fast"`, **żadne** zlecenie nie jest zapisywane i **nie** pojawia się nowa cena.
- **Zakładając** taką odpowiedź, **wtedy** widzę komunikat „The price is moving too fast, so we can't place your order right now. Your order was not placed.” i nie ma przycisku **Accept new price**.
- **Zakładając** ten komunikat, **gdy** go zamykam, **wtedy** formularz zachowuje wpisane przeze mnie wartości.

### D. Dostępność

**D1. Jako trader z zaburzeniami widzenia barw chcę odróżnić Buy od Sell bez koloru, żeby nie wybrać złej strony.**
- **Zakładając** ekran w skali szarości, **wtedy** Buy pokazuje ▲, a Sell ▼, i da się je odróżnić.
- **Zakładając** czytnik ekranu, **gdy** fokus jest na przycisku strony, **wtedy** czytnik odczytuje „Buy” albo „Sell” oraz stan zaznaczenia, a nie odczytuje symbolu strzałki.
- **Zakładając** oba stany (wybrany i niewybrany), **wtedy** kontrast tekstu i strzałki wynosi co najmniej 4,5:1.

## 7. Ryzyka

| Ryzyko | Skutek | Jak ograniczamy |
|---|---|---|
| Fikcyjne wartości zostaną wzięte za prawdziwe | Osoby oglądające albo użytkownicy uznają demo za prawdziwy produkt lub poradę | Etykieta „Demo values” w podsumowaniu, zastrzeżenie w README i w tym PRD |
| Dodatkowe kroki spowalniają składanie zlecenia | Confirm i ewentualny requote to dodatkowe tarcie dla doświadczonych traderów | Podsumowanie na jednym ekranie, Confirm jako główna akcja, liczenie kroków w testach użyteczności. Ustawienie „pomiń podsumowanie” jako kandydat do v3 |
| Obliczenia we frontendzie i backendzie się rozjadą | Podsumowanie pokazuje inną stratę lub depozyt niż te, których używa serwer | Jeden moduł obliczeń z testami jednostkowymi, dźwignia i wielkość kontraktu w jednym miejscu (`instruments.json`) |
| Zmiana kontraktu API przy slippage | Stary frontend i nowy backend (albo odwrotnie) psują się nawzajem | Zmiana backendu i frontendu w jednym PR, a brak tolerancji w żądaniu oznacza wartość domyślną |
| Stan wybudzania trudno przetestować | Występuje tylko na Render, gdy aplikacja zaśnie | Symulacja wolnej odpowiedzi lokalnie przez sztuczne opóźnienie, jednorazowe sprawdzenie na Render przed scaleniem |
| Uproszczone zasady ESMA | Prawdziwe platformy stosują więcej zasad (close-out, ochrona przed ujemnym saldem) | Wpisane jako poza zakresem. Limity dźwigni to jedyna zasada ESMA, której demo przestrzega |

## 8. Decyzje

Podjęte podczas review PRD 2026-12-14.

- **Najwyżej jeden requote.** Po zaakceptowaniu nowej ceny zlecenie jest wykonywane, jeśli cena mieści się w tolerancji. Jeśli nie, użytkownik widzi komunikat, że cena zmienia się zbyt szybko i system nie może teraz zrealizować zlecenia. Drugiego requote nie ma. Patrz sekcja 4C i historia C4.
- **Podsumowanie pokazuje potencjalny zysk przy TP i potencjalną stratę przy SL.** Obie wartości są obok siebie, żeby użytkownik mógł porównać możliwy zysk z ryzykiem. Patrz sekcja 4A i historia A4.

## 9. Plan dostarczenia

Pull requesty w kolejności od najmniejszego ryzyka:

| # | Pull request | Co zmienia | Dlaczego w tej kolejności |
|---|---|---|---|
| 0 | `docs/prd-deal-ticket-v2` | Ten PRD | Tylko dokumentacja |
| 1 | Strzałki Buy/Sell (D) | HTML, CSS, atrybuty aria, kontrast wypełnionego przycisku Sell | Zmiana czysto wizualna, łatwa do wycofania |
| 2 | Stany systemu (B) | `app.js`, HTML i style oraz przełączniki testowe w `server.js` | Bez zmiany API |
| 3 | Obliczanie ryzyka, zysku i depozytu (A, logika) | Nowy moduł w backendzie z testami, dźwignia i wielkość kontraktu w `instruments.json` | Najpierw logika i testy, jeszcze bez UI |
| 4 | Podsumowanie i Confirm (A, UI) | Ekran podsumowania oparty na PR 3 | Zmienia przepływ składania zlecenia |
| 5 | Slippage i requote (C) | Kontrakt `POST /api/orders` (tolerancja, 409 z nową ceną, najwyżej jeden requote), ekran requote, cena wykonania w potwierdzeniu | Największe ryzyko: zmienia API i logikę wykonania |

## 10. Backlog

Punkty znalezione podczas pracy nad v2, które są poza zakresem v2. Każdy dostaje GitHub Issue.

### B1. Klawisze strzałek w grupie Buy/Sell

*Znalezione podczas budowania PR 1. Priorytet: niski. Rozmiar: mały (tylko `app.js`).*

Buy i Sell tworzą grupę radio, więc czytniki ekranu ogłaszają je jako przyciski radiowe. Użytkownicy oczekują wtedy, że zadziałają klawisze strzałek, tak jak opisuje [wzorzec WAI-ARIA dla grupy radio](https://www.w3.org/WAI/ARIA/apg/patterns/radio/). Teraz między przyciskami przechodzi się tylko Tabem. Z ticketu nadal da się korzystać z klawiatury (WCAG 2.1.1 jest spełnione), ale kontrolka nie zachowuje się tak, jak obiecuje jej rola.

**Jako osoba korzystająca z klawiatury albo czytnika ekranu chcę przełączać Buy i Sell klawiszami strzałek, żeby wybór kierunku działał jak każda inna grupa radio.**
- **Zakładając** fokus na Sell, **gdy** naciskam → albo ↓, **wtedy** fokus przechodzi na Buy, a Buy zostaje wybrany.
- **Zakładając** fokus na Buy, **gdy** naciskam ← albo ↑, **wtedy** fokus przechodzi na Sell, a Sell zostaje wybrany.
- **Zakładając** fokus na Buy, **gdy** naciskam → albo ↓, **wtedy** fokus wraca na Sell, a Sell zostaje wybrany (i analogicznie w drugą stronę).
- **Zakładając** fokus na niewybranym przycisku, **gdy** naciskam Spację, **wtedy** ten przycisk zostaje wybrany.
- **Zakładając**, że żadna strona nie jest wybrana, **gdy** wchodzę Tabem do grupy, **wtedy** fokus trafia na Sell, pierwszy przycisk. **Zakładając**, że strona jest wybrana, **wtedy** fokus trafia na wybrany przycisk.
- **Zakładając** fokus w grupie, **gdy** naciskam Tab, **wtedy** fokus opuszcza grupę: tylko jeden z dwóch przycisków jest w kolejności Taba (roving tabindex).
- **Zakładając** stronę wybraną z klawiatury, **wtedy** przycisk zlecenia zmienia się dokładnie tak jak po kliknięciu.

**Ryzyko:** klawisz strzałki zmienia kierunek transakcji, co ma większe znaczenie niż w zwykłym formularzu. Zabezpieczeniem przed wysłaniem jest podsumowanie zlecenia z Confirm (sekcja 4A).

### B2. Nigdy dwa razy to samo zlecenie po utraconej odpowiedzi (idempotencja)

*Znalezione podczas budowania PR 2. Priorytet: średni. Rozmiar: średni (`server.js`, `db.js`, `app.js`, zmiana API).*

Frontend nigdy sam nie przestaje czekać na odpowiedź na zlecenie, więc przy zwykłej awarii komunikat „Your order was not placed” jest prawdziwy. Zostaje jedna luka: połączenie może zerwać się **po** zapisaniu zlecenia na serwerze, ale **zanim** odpowiedź dotrze do przeglądarki. Użytkownik widzi wtedy „not placed”, klika **Try again** i zlecenie zapisuje się dwa razy. Typowe rozwiązanie to klucz idempotencji: przeglądarka nadaje każdej próbie zlecenia unikalny identyfikator, a serwer zapisuje dany identyfikator tylko raz.

**Jako trader chcę, żeby Try again był bezpieczny, żeby zerwane połączenie nigdy nie zostawiło mnie z dwiema pozycjami zamiast jednej.**
- **Zakładając** formularz zlecenia, **gdy** klikam przycisk zlecenia (po PR 4: Confirm), **wtedy** żądanie zawiera nowy `idempotencyKey`.
- **Zakładając** nieudane żądanie, **gdy** klikam **Try again**, **wtedy** żądanie zawiera **ten sam** klucz.
- **Zakładając**, że serwer zapisał już zlecenie z tym kluczem, **gdy** ten sam klucz przychodzi ponownie, **wtedy** serwer nie zapisuje nic nowego i odpowiada zapisanym zleceniem.
- **Zakładając**, że po błędzie zmieniam jakąkolwiek wartość w formularzu, **wtedy** kolejna próba dostaje nowy klucz, bo to inne zlecenie.
- **Zakładając** żądanie bez klucza (stary frontend), **wtedy** serwer działa jak dziś.

**Ryzyko:** to zmienia kontrakt `POST /api/orders`, więc frontend i backend zmieniają się w jednym PR, tak jak przy slippage (sekcja 7). Dobrze pasuje do PR 5.

### B3. Komunikaty walidacji przy polu

*Znalezione podczas budowania PR 2. Priorytet: niski. Rozmiar: mały do średniego (`server.js`, `app.js`, style, zmiana API).*

Dziś błąd walidacji (ze sprawdzenia w przeglądarce albo 400 z serwera) pojawia się nad przyciskiem zlecenia, tak jak w v1. Na telefonie pole, którego dotyczy, może być daleko od komunikatu. Serwer zwraca sam tekst, np. „Stop loss must be below the entry price”, bez nazwy pola, więc frontend nie wie, które pole oznaczyć.

**Jako trader chcę widzieć błąd przy polu, które go spowodowało, żeby poprawić je bez szukania.**
- **Zakładając** stop loss po złej stronie ceny, **gdy** składam zlecenie, **wtedy** komunikat pojawia się pod polem Stop loss, a pole jest oznaczone jako błędne (`aria-invalid="true"`, połączone z komunikatem przez `aria-describedby`).
- **Zakładając** odpowiedź 400, **wtedy** każdy błąd podaje swoje pole (np. `{ "field": "stopLoss", "message": "..." }`) i pojawia się pod tym polem.
- **Zakładając** kilka błędów, **wtedy** fokus przechodzi na pierwsze błędne pole.
- **Zakładając**, że poprawiam pole, **wtedy** jego komunikat znika.
- **Zakładając** błąd, który nie dotyczy żadnego pola (np. nieznany instrument), **wtedy** pojawia się nad przyciskiem zlecenia, jak dziś.

**Ryzyko:** zmiana kształtu odpowiedzi 400 psuje starszy frontend, który oczekuje `errors` jako listy tekstów. Zostawiamy `errors` i dodajemy obok nową listę `fieldErrors`.

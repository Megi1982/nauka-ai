🇬🇧 [English version](GLOSSARY.md)

# Słowniczek

Pojęcia, które poznałam, ucząc się software developmentu z AI.
Pojęcia są pogrupowane w kategorie, a w każdej kategorii ułożone alfabetycznie.

- [Terminal](#terminal)
- [Git](#git)
- [GitHub](#github)
- [Dokumentacja](#dokumentacja)
- [Claude Code](#claude-code)
- [Web development](#web-development)
- [Trading](#trading)

---

## Terminal

### Background process
Proces w tle, czyli program, który działa „za” terminalem, więc w tym czasie możesz robić coś innego. Tak zwykle uruchamia się serwer, który musi działać przez cały czas, gdy testujesz aplikację w przeglądarce.
- **Analogia z designu:** Jak eksport pliku w tle, podczas gdy dalej projektujesz.
- **Przykład:** `npm start` uruchomione w tle, żeby serwer deal ticketa działał podczas testu.

### Command
Polecenie, które wpisujesz w terminalu i zatwierdzasz Enterem. Zwykle składa się z nazwy programu, opcji (zaczynających się od `-`) i argumentów.
- **Analogia z designu:** Jak skrót klawiszowy, tylko zapisany w całości: precyzyjny i powtarzalny.
- **Przykład:** `ls -la` (pokaż wszystkie pliki w bieżącym folderze, także ukryte)

### Command Line Tools
Pakiet narzędzi deweloperskich od Apple dla macOS. Zawiera między innymi `git`. Bez niego wiele poleceń w terminalu nie zadziała.
- **Analogia z designu:** Jak instalacja paczki fontów, zanim użyjesz tych krojów w projekcie.
- **Przykład:** `xcode-select --install`

### curl
Program w terminalu, który wysyła zapytania HTTP i wyświetla odpowiedź. Przydaje się do testowania API bez otwierania przeglądarki.
- **Analogia z designu:** Jak testowanie pojedynczego komponentu w izolacji, zanim wstawisz go na ekran.
- **Przykład:** `curl localhost:3000/api/instruments`

### Heredoc
Sposób na przekazanie całego bloku tekstu do polecenia bezpośrednio w terminalu, między znacznikiem początku i końca (często `EOF`). Gdy znacznik jest w cudzysłowie (`<<'EOF'`), shell kopiuje tekst dosłownie i nie traktuje znaków takich jak `$` czy backticki jako poleceń.
- **Analogia z designu:** Jak wklejanie tekstu bez formatowania: trafia dokładnie tak, jak go napisano, nic po drodze go nie zmienia.
- **Przykład:** `pbcopy <<'EOF'` … `EOF` przy kopiowaniu opisu pull requesta

### Home directory (~)
Twój osobisty folder na komputerze (`/Users/<twoja-nazwa>`). Znak `~` to jego skrót.
- **Analogia z designu:** Jak Twoje prywatne Drafts w Figmie: własne miejsce, oddzielone od innych.
- **Przykład:** `cd ~` (przejdź do folderu domowego)

### PATH
Lista folderów, w których shell szuka programów, gdy wpisujesz polecenie. Jeśli programu nie ma w żadnym z nich, pojawia się błąd `command not found`.
- **Analogia z designu:** Jak biblioteki włączone w pliku Figmy: możesz używać tylko komponentów z włączonych bibliotek.
- **Przykład:** `echo $PATH`

### pbcopy and pbpaste
Polecenia macOS do obsługi schowka. **pbcopy** zapisuje tekst do schowka (jak Cmd + C), a **pbpaste** wypisuje to, co w nim jest (jak Cmd + V). Znak `<` podaje zawartość pliku na wejście polecenia.
- **Analogia z designu:** Kopiuj i wklej, tylko z terminala zamiast z klawiatury.
- **Przykład:** `pbcopy < pr-description.md` (kopiuje opis pull requesta); `pbpaste | head -1` (pokazuje jego pierwszą linię)

### Shell (bash, zsh)
Program działający w terminalu, który odczytuje Twoje polecenia i je wykonuje. **zsh** to dziś domyślny shell w macOS, a **bash** to starszy, bardzo popularny. Większość poleceń działa w obu tak samo.
- **Analogia z designu:** Terminal to okno, a shell to tłumacz za nim, który zamienia Twoje słowa na działania.
- **Przykład:** `echo $SHELL` (pokazuje, jakiego shella używasz)

### Syntax check (node --check)
Sprawdzenie składni, czyli szybka kontrola, czy kod jest napisany „gramatycznie” poprawnie (zamknięte nawiasy, brak literówek w słowach kluczowych), bez uruchamiania go. Nie mówi, czy logika działa dobrze, tylko czy program w ogóle da się przeczytać.
- **Analogia z designu:** Jak sprawdzanie pisowni: wyłapie literówki, ale nie powie, czy tekst ma sens.
- **Przykład:** `node --check projects/deal-ticket/frontend/app.js`

### Terminal
Aplikacja, w której pracujesz z komputerem za pomocą poleceń tekstowych zamiast klikania.
- **Analogia z designu:** Jak wpisywanie dokładnych wartości w panelu właściwości zamiast przeciągania myszką: mniej wizualne, ale precyzyjniejsze i szybsze, gdy już się wprawisz.
- **Przykład:** Otwórz przez Cmd + Spacja, wpisz „Terminal”, naciśnij Enter.

---

## Git

### .gitignore
Plik z listą plików i folderów, które Git ma pomijać: nie śledzi ich i nie proponuje dodania ich do commita. Przydaje się dla prywatnych ustawień, haseł i plików tymczasowych.
- **Analogia z designu:** Jak ukrycie warstw pomocniczych przed eksportem: są w Twoim pliku, ale nie trafiają do oddawanych materiałów.
- **Przykład:** Linia `.claude/settings.local.json` w pliku `.gitignore`

### Branch
Gałąź, czyli osobna linia pracy w repozytorium. Na gałęzi możesz eksperymentować bez ruszania głównej wersji.
- **Analogia z designu:** Dokładnie jak branching w Figmie: pracujesz na kopii, a potem łączysz ją z głównym plikiem.
- **Przykład:** `git switch -c nowy-pomysl` (utwórz nową gałąź i przejdź na nią)

### Commit
Zapisany stan zmian z krótkim opisem tego, co zostało zrobione.
- **Analogia z designu:** Nazwana wersja w historii wersji Figmy.
- **Przykład:** `git commit -m "Dodaj README"`

### Commit hash
Unikalny identyfikator commita: długi ciąg liter i cyfr, zwykle skracany do pierwszych 7 znaków (np. `62ed60c`).
- **Analogia z designu:** Jak numer wersji, tylko nadawany automatycznie i zawsze unikalny.
- **Przykład:** `git show 62ed60c` (pokaż, co zmienił ten commit)

### Diff
Porównanie, które pokazuje, co się zmieniło między dwiema wersjami: linie dodane (`+`) i usunięte (`-`).
- **Analogia z designu:** Jak ułożenie ekranów „przed” i „po” obok siebie.
- **Przykład:** `git diff`

### Fast-forward
Przewinięcie do przodu, czyli najprostszy sposób, w jaki Git przyjmuje nowe commity: gdy Twoja gałąź nie ma niczego nowego u siebie, Git po prostu przesuwa ją do najnowszego commita, bez łączenia czegokolwiek. Słowo „Fast-forward” zobaczysz po `git pull`, gdy niczego nie zmieniałaś lokalnie.
- **Analogia z designu:** Jak aktualizacja pliku, którego nie ruszałaś, do najnowszej wersji: nie ma czego uzgadniać, po prostu przeskakujesz do przodu.
- **Przykład:** `git pull` na `main` → „Updating 2838d4b..110fba0 Fast-forward”

### Git
System kontroli wersji, czyli program, który pamięta pełną historię zmian w plikach projektu. Działa lokalnie, na Twoim komputerze.
- **Analogia z designu:** Historia wersji z Figmy, tylko dla dowolnych plików i w pełni pod Twoją kontrolą.
- **Przykład:** `git --version`

### git add (staging)
Wybiera, które zmiany trafią do następnego commita. **Staging** to rodzaj poczekalni dla zmian.
- **Analogia z designu:** Jak zaznaczanie frame'ów przed eksportem: wyeksportują się tylko zaznaczone.
- **Przykład:** `git add README.md`

### git branch -d (deleting a branch)
Usuwa lokalną gałąź, gdy jej praca jest już zmergowana. Małe `-d` to wersja bezpieczna: Git odmówi, jeśli gałąź ma commity, których jeszcze nie ma w `main`. Duże `-D` usuwa bez sprawdzania, więc używaj go tylko wtedy, gdy masz pewność. Usuniętą gałąź da się odtworzyć z hasha jej ostatniego commita.
- **Analogia z designu:** Usunięcie strony w Figmie dopiero po sprawdzeniu, że wszystkie jej ramki są przeniesione na główną stronę.
- **Przykład:** `git branch -d fix/direction-after-instrument-change` → „Deleted branch … (was 3501582)”

### git checkout
Starsza komenda do przełączania gałęzi. `git checkout main` robi to samo co `git switch main`: podmienia pliki w folderze na wersję z tej gałęzi. Nic nie ginie, bo druga gałąź zachowuje swoje commity. Nowsze wersje Gita rozdzieliły `checkout` na `git switch` (gałęzie) i `git restore` (pliki), co jest czytelniejsze, ale `checkout` nadal działa i pojawia się w wielu tutorialach.
- **Analogia z designu:** Jak przełączanie stron w pliku Figmy: na płótnie widzisz inną stronę, ale pozostałe nadal istnieją.
- **Przykład:** `git checkout main` → „Switched to branch 'main'” po skończeniu pracy na `docs/prd-deal-ticket-v2`

### git fetch --prune
`git fetch` pobiera z GitHuba najnowsze informacje (nowe commity i gałęzie), nie zmieniając Twoich plików. Opcja `--prune` dodatkowo usuwa lokalne zakładki do gałęzi (remote-tracking branches), których nie ma już na GitHubie. Porządkuje tylko Twoją kopię i nigdy niczego nie usuwa na serwerze.
- **Analogia z designu:** Odświeżenie listy udostępnionych plików i usunięcie skrótów do plików, które ktoś już skasował z chmury.
- **Przykład:** `git fetch --prune` → „[deleted] (none) -> origin/feature/deploy-render” po tym, jak gałąź została usunięta na GitHubie przy merge'u PR

### git log
Pokazuje historię commitów: kto, kiedy, co i dlaczego zmienił.
- **Analogia z designu:** Panel historii wersji w Figmie.
- **Przykład:** `git log --oneline`

### git restore
Odrzuca niezapisane w commicie zmiany w pliku i przywraca wersję z ostatniego commita. Nie da się tego cofnąć, bo tych zmian nigdy nie było w Gicie, więc najpierw sprawdź je przez `git status` i `git diff`.
- **Analogia z designu:** Jak „Przywróć ostatnio zapisaną wersję” w pliku: wszystko od ostatniego zapisu znika.
- **Przykład:** `git restore projects/deal-ticket/data/orders.json` usunęło 9 testowych zleceń zapisanych podczas ręcznych testów.

### git revert
Cofa commit przez dodanie **nowego** commita, który robi dokładnie odwrotność. Pierwotny commit zostaje w historii. To bezpieczny sposób cofania czegoś, co już zostało wysłane na GitHuba. Alternatywa, czyli usunięcie commita (`git reset`, a potem `git push --force`), przepisuje historię: może popsuć kopie gałęzi u innych osób i wymazuje ślad tego, co się stało.
- **Analogia z designu:** Jak zapisanie w historii wersji Figmy nowej wersji „przywrócono poprzedni wygląd” zamiast wymazywania wersji z historii.
- **Przykład:** `git revert 3d6e6a0` (cofnięcie celowego błędu w medianie z eksperymentu z CI)

### git status
Pokazuje bieżący stan repozytorium: na jakiej gałęzi jesteś, które pliki się zmieniły i które są w stagingu.
- **Analogia z designu:** Szybki rzut oka na status pliku przed handoffem: co jest gotowe, a co jeszcze w toku.
- **Przykład:** `git status`

### git switch -c (creating a branch)
Tworzy nową gałąź od miejsca, w którym jesteś, i od razu się na nią przełącza. Samo `git switch nazwa` tylko przechodzi na gałąź, która już istnieje. To nowsza i czytelniejsza wersja `git checkout -b`.
- **Analogia z designu:** Jak „Create branch” w Figmie: kopia aktualnego stanu, na której pracujesz bez ruszania pliku głównego.
- **Przykład:** `git switch -c feature/system-states` → „Switched to a new branch 'feature/system-states'”, utworzona od `main` przed krokiem 2 z PRD Deal Ticket v2

### HEAD
Znacznik „jesteś tutaj”, który wskazuje commit, na którym teraz pracujesz.
- **Analogia z designu:** Wersja aktualnie otwarta w historii wersji.
- **Przykład:** `git show HEAD`

### main
Domyślna, główna gałąź repozytorium: „oficjalna” wersja projektu.
- **Analogia z designu:** Główny plik w Figmie, w odróżnieniu od jego branchy.
- **Przykład:** `git switch main`

### Merge
Połączenie zmian z jednej gałęzi z inną.
- **Analogia z designu:** Scalenie brancha z głównym plikiem w Figmie.
- **Przykład:** `git merge nowy-pomysl`

### Merge commit
Commit scalający, czyli specjalny commit, który zapisuje moment połączenia dwóch gałęzi. GitHub tworzy go przy mergowaniu pull requesta; ma dwóch „rodziców”: ostatni commit `main` i ostatni commit gałęzi.
- **Analogia z designu:** Wpis w historii wersji Figmy „Merged branch …”: znacznik, kiedy branch trafił do głównego pliku.
- **Przykład:** `110fba0 Merge pull request #1 from Megi1982/fix/direction-after-instrument-change`

### origin
Przyjęta nazwa głównego remote'u. To tylko etykieta dla długiego adresu.
- **Analogia z designu:** Nazwanie warstwy „Header” zamiast „Rectangle 47”.
- **Przykład:** `git remote -v` (pokaż remote'y i ich adresy)

### pull
Pobiera nowe zmiany z remote'u i łączy je z Twoją lokalną gałęzią.
- **Analogia z designu:** Zaakceptowanie aktualizacji biblioteki, żeby mieć najnowszą wersję komponentów.
- **Przykład:** `git pull`

### push
Wysyła Twoje lokalne commity na remote (np. na GitHuba).
- **Analogia z designu:** Kliknięcie „Publish” w bibliotece komponentów: Twoje zmiany stają się widoczne dla innych.
- **Przykład:** `git push`

### remote
Kopia repozytorium na serwerze (np. na GitHubie), zapisana w Twoim repozytorium jako adres.
- **Analogia z designu:** Wspólny plik w chmurze, w odróżnieniu od pliku, który jest tylko na Twoim dysku.
- **Przykład:** `git remote add origin git@github.com:Megi1982/nauka-ai.git`

### Remote-tracking branch
Gałąź śledząca, czyli lokalna notatka Twojego repozytorium o tym, gdzie była gałąź na serwerze przy ostatnim kontakcie z nim, np. `origin/main`. Nie aktualizuje się sama, więc może wskazywać gałąź, którą już usunięto na GitHubie. `git branch -r` pokazuje te notatki, a `git ls-remote` pyta GitHuba o stan na teraz.
- **Analogia z designu:** Zakładka do udostępnionego pliku w Figmie: zostaje na liście nawet po usunięciu pliku, dopóki nie odświeżysz.
- **Przykład:** `origin/docs/live-demo-link` był jeszcze widoczny lokalnie, choć gałąź została już usunięta na GitHubie

### Repository
Repozytorium, czyli folder projektu śledzony przez Gita, razem z pełną historią zmian (zapisaną w ukrytym folderze `.git`).
- **Analogia z designu:** Projekt w Figmie ze wszystkimi plikami i ich historią.
- **Przykład:** `git init` (zamień bieżący folder w repozytorium)

### Untracked file
Nieśledzony plik, czyli plik w folderze repozytorium, którego Git jeszcze nie śledzi, bo nigdy nie został dodany do commita. `git status --short` oznacza go symbolem `??`.
- **Analogia z designu:** Nowy frame na canvasie, który nie należy jeszcze do żadnej opublikowanej wersji.
- **Przykład:** `git status --short` → `?? GLOSSARY.md`

---

## GitHub

### Bug report
Zgłoszenie błędu, czyli opis, który pozwala komuś innemu błąd odtworzyć i naprawić. Format: **kroki do odtworzenia**, **obecne zachowanie**, **oczekiwane zachowanie** i **ryzyko** (co może pójść źle dla użytkownika). Na GitHubie zwykle trafia do issue.
- **Analogia z designu:** Jak dobra notatka z testu użyteczności: co zrobił użytkownik, co się stało, co powinno się stać i dlaczego to ważne.
- **Przykład:** „Po zmianie instrumentu w formularzu zostają stare wartości stop loss i take profit” w demo deal ticket.

### CD (Continuous Deployment)
Ciągłe wdrażanie, czyli krok po CI: gdy zmiana trafi do gałęzi głównej, automatycznie publikuje się w działającej aplikacji, bez ręcznego wgrywania. CI sprawdza zmianę, CD ją wypuszcza.
- **Analogia z designu:** Jak biblioteka design systemu, która sama publikuje się ponownie po każdej zaakceptowanej zmianie, więc wszystkie pliki dostają aktualizację bez klikania „Publish”.
- **Przykład:** Auto-Deploy w Render: każdy push do `main` buduje i restartuje demo deal ticket.

### CI (Continuous Integration)
Ciągła integracja, czyli zasada, że każda zmiana jest automatycznie sprawdzana, zanim trafi do głównej wersji: przy każdym pushu i pull requeście komputer uruchamia testy. PR dostaje zielony znaczek albo czerwony krzyżyk, więc problemy wychodzą przed połączeniem zmian, a nie po.
- **Analogia z designu:** Jak automatyczne design review, które odbywa się przy każdej zmianie w design systemie, zanim zostanie opublikowana w bibliotece.
- **Przykład:** Sprawdzenie „Tests” przy pull requeście w tym repozytorium

### Code review
Inna osoba czyta Twoje zmiany, zanim zostaną połączone z gałęzią główną, komentuje je i proponuje poprawki.
- **Analogia z designu:** Design critique albo design review.
- **Przykład:** Odbywa się w pull requeście na GitHubie, w zakładce „Files changed”.

### Fingerprint
Krótki „odcisk” klucza, który pozwala sprawdzić, czy to właściwy klucz. Przy pierwszym połączeniu z serwerem przez SSH pojawia się prośba o potwierdzenie jego fingerprintu.
- **Analogia z designu:** Jak porównanie kodów HEX, żeby upewnić się, że dwa kolory są identyczne.
- **Przykład:** `ssh-keygen -lf ~/.ssh/id_ed25519.pub` (pokaż fingerprint swojego klucza publicznego)

### GitHub
Serwis internetowy, który przechowuje repozytoria Gita i dodaje narzędzia do współpracy: pull requesty, code review, zgłoszenia (issues). **Git** to narzędzie, a **GitHub** to miejsce, w którym dzielisz się pracą.
- **Analogia z designu:** Jeśli Git to historia wersji, to GitHub jest chmurą Figmy z udostępnianiem i komentarzami.
- **Przykład:** https://github.com/Megi1982/nauka-ai

### GitHub Actions
Wbudowana w GitHuba usługa do automatyzacji, np. CI. W pliku workflow opisujesz, co ma się dziać i kiedy. GitHub uruchamia wtedy tymczasowy komputer (**runner**), wykonuje kroki i pokazuje wynik przy commicie albo pull requeście. Dla publicznych repozytoriów jest darmowa.
- **Analogia z designu:** Jak plugin w Figmie, który uruchamia się sam przy każdej publikacji pliku, zamiast żeby ktoś klikał go ręcznie.
- **Przykład:** Zakładka „Actions” na stronie repozytorium na GitHubie

### Issue
Zgłoszenie na GitHubie dotyczące jednego problemu albo zadania: błędu, pomysłu, punktu z backlogu. Ma tytuł, opis, etykiety i własną dyskusję, a pull request może je automatycznie zamknąć dopiskiem „Closes #numer”.
- **Analogia z designu:** Jak ticket w Jirze albo komentarz przypięty do ramki, tylko że mieszka tuż obok kodu.
- **Przykład:** Issue do punktu B1 z backlogu PRD, „Arrow keys in the Buy/Sell radio group”

### Pull request (PR)
Propozycja na GitHubie, żeby połączyć zmiany z Twojej gałęzi z inną (zwykle z `main`). To miejsce na dyskusję i code review.
- **Analogia z designu:** Pokazanie brancha do review, zanim scalisz go z głównym plikiem.
- **Przykład:** `gh pr create` (za pomocą narzędzia GitHub CLI)

### Squash and merge
Jeden ze sposobów scalania pull requesta na GitHubie: wszystkie commity z gałęzi zostają połączone w jeden commit na `main`. Historia jest krótka i czytelna, ale poszczególnych kroków nie widać już w `main`. Zwykły **merge** zachowuje każdy commit i dodaje merge commit.
- **Analogia z designu:** Jak spłaszczenie grupy warstw do jednej warstwy: wynik wygląda tak samo, ale osobnych kroków już nie ma.
- **Przykład:** Strzałka obok przycisku „Merge pull request” → „Squash and merge”

### SSH key (public and private)
Para plików do bezpiecznego logowania bez hasła. **Klucz publiczny** przekazujesz GitHubowi, a **klucz prywatny** zostaje na Twoim komputerze i nigdy nie wolno go nikomu udostępniać.
- **Analogia z designu:** Karta dostępu do biura: czytnik (GitHub) zna Twoją kartę, a sama karta (klucz prywatny) zostaje u Ciebie.
- **Przykład:** `ssh -T git@github.com` (sprawdź, czy GitHub rozpoznaje Twój klucz)

### Workflow (YAML)
Przepis dla GitHub Actions zapisany jako plik w `.github/workflows/`. Mówi, **kiedy** ma się uruchomić (`on:`, np. przy każdym pull requeście) i **co** zrobić (`jobs:` złożone ze `steps:`). Jest pisany w **YAML**, prostym formacie tekstowym, w którym wcięcia (spacje) pokazują, co do czego należy.
- **Analogia z designu:** Jak spisana checklista handoffu: wyzwalacz („gdy projekt jest gotowy dla developerów”) i kroki po kolei.
- **Przykład:** `.github/workflows/test.yml` (pobierz kod → zainstaluj Node → `npm ci` → `npm test`)

---

## Dokumentacja

### `<details>` (collapsible section)
Zwijana sekcja, czyli znacznik HTML, który działa też w Markdownie na GitHubie. Ukrywa treść za jedną klikalną linijką (`<summary>`), a czytelnik rozwija ją tylko wtedy, gdy chce.
- **Analogia z designu:** Jak zwinięta grupa warstw albo akordeon: treść jest, ale nie zajmuje miejsca, dopóki jej nie otworzysz.
- **Przykład:** `<details><summary>🇵🇱 Wersja polska</summary>` … `</details>` w opisie pull requesta

### Acceptance criteria
Kryteria akceptacji, czyli warunki, które funkcja musi spełnić, żeby uznać ją za skończoną. Dobre kryteria da się przetestować: każdy, kto je sprawdzi, dostanie tę samą odpowiedź „tak” albo „nie”.
- **Analogia z designu:** Jak checklista design QA: „padding 16 px, widoczny stan focus, kontrast co najmniej 4,5:1”, a nie „wygląda dobrze”.
- **Przykład:** „Wtedy potencjalna strata wynosi 200,00 USD” w historii A1 w `projects/deal-ticket/docs/PRD.pl.md`

### Backlog
Lista zadań, które zostały znalezione i opisane, ale nie są jeszcze zaplanowane. Czekają tam, aż ktoś zdecyduje się je zrobić, dzięki czemu nic nie ginie, a bieżąca praca nie rozrasta się bez kontroli.
- **Analogia z designu:** Jak ramka „parking lot” w Figmie albo FigJamie: dobre pomysły trafiają tam, żeby nie wykoleiły bieżącego projektu.
- **Przykład:** Sekcja 10 w `projects/deal-ticket/docs/PRD.pl.md`, punkt B1 (klawisze strzałek w grupie Buy/Sell)

### Frontmatter
Blok ustawień na samej górze pliku Markdown, między dwiema liniami `---`. Programy czytają go jako konfigurację; nie jest wyświetlany jako część tekstu.
- **Analogia z designu:** Jak właściwości warstwy w Figmie: niewidoczne na canvasie, ale decydują, jak element się zachowuje.
- **Przykład:** `---` / `name: dziennik` / `---` na górze pliku `SKILL.md`

### Given / When / Then
Stały format zapisu kryteriów akceptacji: **Given** (zakładając) sytuacja wyjściowa, **When** (gdy) użytkownik coś robi, **Then** (wtedy) oczekiwany wynik. Każda linijka przekłada się niemal wprost na test automatyczny.
- **Analogia z designu:** Jak adnotacja flow w prototypie: ekran startowy, interakcja, ekran docelowy.
- **Przykład:** „Zakładając EUR/USD, Buy, 1 lot po 1.08500, gdy otwieram podsumowanie, wtedy depozyt wynosi 3 616,67 USD” w PRD

### Markdown
Prosty sposób formatowania tekstu za pomocą znaków: `#` to nagłówek, `-` to punkt listy, a `**tekst**` to pogrubienie.
- **Analogia z designu:** Jak style tekstu, tylko nadawane wpisanymi znakami zamiast wyboru z menu.
- **Przykład:** `## Nagłówek` / `- punkt listy` / `**pogrubienie**`

### PRD (Product Requirements Document)
Dokument wymagań produktowych. Opisuje, co zbudować i dlaczego, zanim ktokolwiek zacznie budować: problem, użytkownika, cele i metryki, zakres, user stories i ryzyka. Mówi „co” i „dlaczego”, a nie „jak” w kodzie.
- **Analogia z designu:** Jak brief projektowy, rozszerzony o mierzalne cele i testowalne kryteria ukończenia.
- **Przykład:** `projects/deal-ticket/docs/PRD.md` (po angielsku) i `PRD.pl.md` (po polsku)

### README
„Strona główna” repozytorium. GitHub automatycznie wyświetla plik `README.md` na stronie głównej repozytorium.
- **Analogia z designu:** Okładka pliku w Figmie: to pierwsze, co ludzie widzą.
- **Przykład:** `README.md` (angielski) i `README.pl.md` (polski) w tym repozytorium

### User story
Historia użytkownika, czyli krótki opis potrzeby z jego perspektywy: „Jako [użytkownik] chcę [coś], żeby [powód]”. Utrzymuje uwagę na celu użytkownika, a nie na funkcji.
- **Analogia z designu:** Jak job story albo „how might we” z warsztatu, zamienione w jednostkę pracy dla zespołu.
- **Przykład:** „Jako trader chcę zobaczyć potencjalną stratę przed wysłaniem zlecenia, żeby wiedzieć, o jaką stawkę gram.” (historia A1 w PRD)

---

## Claude Code

### allowed-tools
Ustawienie we frontmatterze skilla, które wymienia polecenia, jakie Claude może uruchamiać bez pytania mnie o zgodę, dopóki działa ten skill. Wszystko spoza listy wciąż wymaga mojej zgody. Dlatego w `/dziennik` celowo nie ma tam `git push`.
- **Analogia z designu:** Jak dostęp „can edit” vs. „can view”: dajesz dokładnie te uprawnienia, których zadanie potrzebuje, a publikację zostawiasz sobie.
- **Przykład:** `allowed-tools: Bash(git add:*), Bash(git commit:*)`

### Claude memory
Notatki, które Claude zapisuje między sesjami: fakty o mnie i moje preferencje (np. „zawsze twórz wersję angielską”). Są przechowywane w plikach na moim komputerze, poza repozytorium.
- **Analogia z designu:** Jak dokument onboardingowy zespołu, który nowa osoba czyta przed rozpoczęciem pracy.
- **Przykład:** Poproś Claude'a: „Zapamiętaj, że…”

### CLAUDE.md
Plik w repozytorium z instrukcjami dla Claude'a. Claude czyta go na początku każdej sesji. W odróżnieniu od pamięci jest częścią repozytorium i każdy może go zobaczyć.
- **Analogia z designu:** Brief projektu albo zestaw zasad designu (design principles).
- **Przykład:** `cat CLAUDE.md` (wyświetl zawartość pliku)

### Co-Authored-By
Linia na końcu opisu commita, która oznacza współautora. GitHub pokazuje przy commicie wszystkich współautorów.
- **Analogia z designu:** Wymienienie współpracowników w case study.
- **Przykład:** `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

### Harness
Oprogramowanie wokół modelu AI, które daje mu narzędzia (pliki, komendy, przeglądarka), pętlę „pomyśl → zrób → sprawdź”, uprawnienia (pytania o zgodę, tryby manual/auto) oraz pamięć i kontekst (CLAUDE.md, autocompact). Sam model tylko czyta i pisze tekst, a harness pozwala mu działać. Harness to bezpośrednie otoczenie modelu. Ekosystem to wszystko, co można do niego podłączyć (serwery MCP, skille, inne agenty). Drugie znaczenie: „eval harness”, czyli zestaw do automatycznego testowania modeli.
- **Analogia z designu:** Model to silnik, a harness to cały samochód, czyli kierownica, hamulce, deska rozdzielcza i pasy. Albo stanowisko pracy z narzędziami i zasadami BHP, a ekosystem to całe biuro.
- **Przykład:** Claude Code to harness: „Ran 1 shell command”, pytanie „Do you want to proceed?” i tryb manual to jego praca, a nie samego modelu.

### Permission modes
Tryby uprawnień, które decydują, ile Claude może zrobić bez pytania mnie o zgodę. Przełączam je skrótem **Shift + Tab**; aktualny tryb widać na dole ekranu.
- **manual:** pyta przed każdą edycją pliku i każdym poleceniem. *Kiedy używać:* gdy uczę się czegoś nowego i chcę widzieć i rozumieć każdy krok.
- **accept edits:** edytuje pliki bez pytania, ale przed uruchomieniem poleceń wciąż pyta. *Kiedy używać:* gdy ufam kierunkowi i nie chcę zatwierdzać każdej drobnej zmiany w plikach, ale chcę zachować kontrolę nad poleceniami.
- **plan:** tylko czyta i przygotowuje plan, niczego nie zmienia, dopóki go nie zatwierdzę. *Kiedy używać:* przy większych zadaniach z wieloma plikami i decyzjami (zob. [Plan mode](#plan-mode)).
- **auto:** działa samodzielnie, z zabezpieczeniami, i zatrzymuje się przed ryzykownymi działaniami. *Kiedy używać:* przy dobrze określonych, powtarzalnych zadaniach, gdy wiem już, jak ma wyglądać efekt.
- **Analogia z designu:** Poziomy samodzielności członka zespołu: od zatwierdzania każdej decyzji po pełne delegowanie zadania.
- **Przykład:** Shift + Tab → manual → accept edits → plan → …

### Permission prompt
Prośba o zgodę, którą Claude wyświetla przed działaniem, które nie zostało wcześniej dozwolone, np. przed uruchomieniem polecenia albo edycją pliku. Pokazuje dokładnie, co się stanie, a ja wybieram, czy się zgadzam (jednorazowo albo na stałe), czy odmawiam. Przed zatwierdzeniem warto przeczytać polecenie i wyjaśnienie Claude'a.
- **Analogia z designu:** Jak okno „Publish library changes?” w Figmie: ostatnia chwila, żeby sprawdzić, co wychodzi, zanim to się stanie.
- **Przykład:** „Do you want to proceed?” → Yes / Yes, and don't ask again / No

### Permission rules (allow, ask)
Listy w sekcji `permissions` pliku ustawień, które decydują, polecenie po poleceniu, co Claude może zrobić. Polecenia z listy **allow** uruchamiają się bez pytania. Polecenia z listy **ask** zawsze wymagają mojej zgody, nawet jeśli szersza reguła w `allow` by je przepuściła. `:*` na końcu znaczy „z dowolnymi dodatkami”.
- **Analogia z designu:** Jak zablokowana warstwa w Figmie: na co dzień nic się nie zmienia, ale chroni przed przypadkową edycją.
- **Przykład:** `"ask": ["Bash(git push:*)"]` w `.claude/settings.local.json`, dzięki czemu Claude zawsze pyta, zanim cokolwiek wyśle na GitHub.

### Plan mode
Tryb uprawnień, w którym Claude najpierw tylko czyta pliki i przygotowuje plan. Mogę go zatwierdzić albo poprawić („Tell Claude what to change”), a zmiany zaczynają się dopiero po moim zatwierdzeniu. Warto go używać przy większych zadaniach z wieloma plikami i decyzjami, a nie przy drobnych poprawkach.
- **Analogia z designu:** Kickoff z zespołem: najpierw wspólnie uzgadniamy podejście, a dopiero potem ktoś zaczyna pracę.
- **Przykład:** Naciskaj Shift + Tab, aż zobaczysz „plan mode”, a potem opisz zadanie.

### settings.local.json
Plik ustawień Claude Code w folderze `.claude/` z moimi osobistymi, lokalnymi ustawieniami dla tego projektu, np. jakie polecenia Claude może uruchamiać bez pytania. Nie jest udostępniany, dlatego jest wpisany do `.gitignore`.
- **Analogia z designu:** Twoje osobiste preferencje aplikacji (np. poziom zoomu albo krok przesuwania strzałkami): wpływają na Twoją pracę, ale nie są częścią wspólnego pliku.
- **Przykład:** `.claude/settings.local.json`

### Skill (slash command)
Plik Markdown z instrukcjami krok po kroku, które Claude wykonuje, gdy wpiszę `/nazwa`. To nie program, tylko spisana procedura. Skille dla jednego projektu leżą w `.claude/skills/<nazwa>/SKILL.md` i są zapisywane w Gicie jak każdy inny plik.
- **Analogia z designu:** Jak master component w Figmie: raz projektujesz przepis, potem wstawiasz go jednym ruchem i zawsze działa tak samo.
- **Przykład:** `/dziennik` uruchamia `.claude/skills/dziennik/SKILL.md`

### Tokens
Tokeny, czyli jednostki, w których AI liczy tekst: token to zwykle kawałek słowa, krótkie słowo albo znak interpunkcyjny. Wszystko w rozmowie (moje wiadomości, odpowiedzi Claude'a, przeczytane pliki) liczy się w tokenach i zapełnia kontekst, który ma limit wielkości. `/clear` czyści kontekst rozmowy, żeby zacząć nowy temat od zera.
- **Analogia z designu:** Jak powierzchnia artboardu: wszystko, co na nim położysz, zajmuje miejsce, a `/clear` to start od pustej ramki.
- **Przykład:** `/clear` przed nowym, niezwiązanym zadaniem

### Tools (Bash, Read, Edit, Write)
Narzędzia, czyli „ręce”, którymi Claude działa. Każdy krok na ekranie jest podpisany nazwą narzędzia i tym, na czym działa:
- **Bash:** uruchamia polecenie w terminalu (np. `git status`, `date`).
- **Read:** otwiera plik i czyta jego zawartość; niczego nie zmienia.
- **Edit:** zmienia fragment istniejącego pliku (zamienia stary tekst na nowy).
- **Write:** tworzy nowy plik albo nadpisuje cały plik.
- **Analogia z designu:** Jak narzędzia na pasku w Figmie (Move, Frame, Text, Pen): etykieta mówi, jaki rodzaj działania się dzieje, zanim spojrzysz na szczegóły.
- **Przykład:** `Bash(date +%F)` (sprawdź dzisiejszą datę) / `Read(JOURNAL.md)` (otwórz dziennik)

---

## Web development

### API
Uzgodniony zestaw „okienek”, przez które frontend może o coś poprosić backend: jakie adresy istnieją, co wysłać i co wróci. Frontend nie musi wiedzieć, jak backend działa w środku.
- **Analogia z designu:** Menu w restauracji: mówi, co możesz zamówić, ale nie pokazuje, jak kuchnia to przygotowuje.
- **Przykład:** `GET /api/trade-default/EURUSD` w demo deal ticket

### ARIA attributes
Atrybuty HTML zaczynające się od `aria-`. Mówią technologiom wspomagającym, np. czytnikom ekranu, czym jest element albo w jakim jest stanie, gdy sam HTML tego nie mówi.
- **Analogia z designu:** Jak adnotacje w pliku do handoffu, które wyjaśniają stany i role niewidoczne na statycznej makiecie.
- **Przykład:** `aria-pressed="true"` na wybranym przycisku Buy; `aria-hidden="true"` na strzałce ▲, żeby czytnik ekranu ją pominął (PRD, sekcja D)

### Assertion
Asercja, czyli jedno sprawdzenie w teście: „oczekuję, że ta wartość będzie dokładnie taka”. Jeśli nie jest, test nie przechodzi i pokazuje obie wartości obok siebie. `equal` porównuje proste wartości, a `deepEqual` całe obiekty, pole po polu.
- **Analogia z designu:** Jedna linijka checklisty QA: „przycisk ma 48 px wysokości”. Albo prawda, albo nie.
- **Przykład:** `assert.equal(median([0.5, 0.8, 0.5, 0.5, 3.0]), 0.5)`

### Automated test
Test automatyczny, czyli mały program, który sprawdza inny program: dla danych wejściowych oczekuje konkretnego wyniku. Komputer uruchamia go w kilka sekund, za każdym razem tak samo, więc po każdej zmianie można puścić wszystkie testy i od razu wyłapać regresję.
- **Analogia z designu:** Jak visual regression testing komponentów albo checklista QA, która odhacza się sama.
- **Przykład:** `projects/deal-ticket/test/tradeDefault.test.js`

### Backend
Część aplikacji działająca na serwerze: logika biznesowa, obliczenia, walidacja i dostęp do danych. Użytkownik nigdy nie widzi jej bezpośrednio.
- **Analogia z designu:** Kuchnia w restauracji: goście widzą tylko danie.
- **Przykład:** `projects/deal-ticket/backend/tradeDefault.js` (liczy Trade default)

### Browser cache and hard refresh
**Cache przeglądarki** to lokalny schowek, w którym przeglądarka trzyma pobrane pliki (np. JavaScript), żeby strony ładowały się szybciej. Przez to po zmianie w kodzie przeglądarka może dalej pokazywać starą wersję. **Hard refresh** to odświeżenie strony z pominięciem tego schowka.
- **Analogia z designu:** Jak nieaktualna miniatura pliku w Figmie: plik się zmienił, ale podgląd pokazuje starą wersję, dopóki się nie odświeży.
- **Przykład:** Cmd + Shift + R w Chrome na Macu

### Build
Budowanie, czyli etap przygotowania aplikacji, zanim wystartuje na serwerze: pobranie zależności, a w większych projektach także łączenie albo kompilacja kodu. Na hostingu ustawia się go jako Build Command i uruchamia przy każdym deployu.
- **Analogia z designu:** Jak eksport assetów i spakowanie handoffu, zanim developerzy mogą skorzystać z projektu.
- **Przykład:** Build Command `npm ci` dla deal ticketu na Render

### Business logic
Logika biznesowa, czyli reguły i obliczenia, dzięki którym aplikacja robi to, do czego naprawdę służy, w odróżnieniu od odbierania zapytań czy przechowywania danych. Warto trzymać ją w osobnym pliku, żeby można ją było zmieniać i testować bez ruszania reszty.
- **Analogia z designu:** Jak zasady projektowe produktu: decydują, co się dzieje, niezależnie od tego, w jakim narzędziu czy na jakim ekranie je stosujesz.
- **Przykład:** `backend/tradeDefault.js` liczy Trade default z historii transakcji (najczęstszy kierunek, mediana wielkości, SL i TP).

### Chrome DevTools Protocol (CDP)
Kanał, przez który Chrome DevTools rozmawiają z przeglądarką. Może z niego korzystać także skrypt: otworzyć stronę, kliknąć, odczytać, co jest na ekranie, zasymulować wolną albo brakującą sieć i zrobić zrzuty ekranu. Dzięki temu da się sprawdzić stany, które trwają tylko kilka sekund.
- **Analogia z designu:** Jak prototyp, który sam się przeklikuje i zapisuje każdy ekran, zamiast żebyś za każdym razem klikała go ręcznie.
- **Przykład:** Sprawdzenie stanów systemu w deal tickecie: skrypt klika „Place order” pięć razy przy „Slow 3G” i potwierdza, że zapisało się tylko jedno zlecenie.

### Cold start
Wolna pierwsza odpowiedź serwera, który zasnął. Darmowe plany hostingu wyłączają aplikację po okresie bez ruchu i włączają ją przy kolejnej wizycie, co może trwać nawet minutę.
- **Analogia z designu:** Jak otwieranie ogromnego pliku w Figmie, którego nie ruszałaś od tygodni: pierwsze ładowanie trwa, potem wszystko działa szybko.
- **Przykład:** Deal ticket na Render zasypia po 15 minutach; strona pokazuje „Starting the demo server…”, gdy pierwsze ładowanie trwa dłużej niż 3 s.

### Contrast ratio
Współczynnik kontrastu, czyli o ile jaśniejszy jest jaśniejszy z dwóch kolorów: od 1:1 (identyczne) do 21:1 (czarny na białym). WCAG AA wymaga co najmniej 4,5:1 dla zwykłego tekstu i 3:1 dla dużego. Liczy się go z luminancji względnej, a nie ocenia na oko.
- **Analogia z designu:** To samo, co sprawdza plugin do kontrastu w Figmie, tylko jako liczba, którą da się przetestować.
- **Przykład:** Biały tekst na starym czerwonym Sell `#e5484d` miał 3,91:1 (nie spełnia). Na `#c9363b` ma 5,15:1 (spełnia).

### Data access layer
Warstwa dostępu do danych, czyli jedyna część aplikacji, która czyta i zapisuje bazę danych. Reszta kodu prosi ją o dane, zamiast samodzielnie otwierać pliki, więc gdyby baza się kiedyś zmieniła (np. na PostgreSQL), trzeba by zmienić tylko tę warstwę.
- **Analogia z designu:** Jak jedno źródło prawdy w bibliotece komponentów: każdy plik się do niego odwołuje, więc zmianę robisz w jednym miejscu.
- **Przykład:** `backend/db.js` z funkcjami `getInstruments()`, `getTrades()` i `addOrder()`

### Database
Baza danych, czyli miejsce, w którym aplikacja trwale przechowuje dane. Zwykle to osobny program (np. PostgreSQL), a w demo to po prostu pliki JSON.
- **Analogia z designu:** Spiżarnia: tam leżą składniki, a kuchnia sięga po nie, gdy są potrzebne.
- **Przykład:** `projects/deal-ticket/data/trades.json`

### Dependency
Zależność, czyli cudzy, gotowy kod, z którego korzysta Twój projekt, np. biblioteka. Jest wpisana do `package.json` i pobierana przez `npm install`.
- **Analogia z designu:** Biblioteka komponentów podpięta do pliku, zamiast rysowania każdego przycisku samodzielnie.
- **Przykład:** `express` w demo deal ticket (jedyna zależność)

### Deploy
Wdrożenie, czyli opublikowanie aplikacji tak, żeby działała na serwerze w internecie, a nie tylko na Twoim komputerze. Zwykle oznacza: pobranie kodu, instalację zależności (build) i uruchomienie serwera.
- **Analogia z designu:** Jak przejście od prototypu, który klikasz u siebie, do działającego produktu, który otworzy każdy, kto ma link.
- **Przykład:** Publikacja demo deal ticket na Render

### Design token
Nazwana decyzja projektowa (kolor, odstęp, promień zaokrąglenia) zapisana raz i używana wszędzie przez nazwę zamiast wartości. W CSS to często zmienne (custom properties), np. `--sell`. Rozdzielenie tokenu według roli (tekst kontra wypełnienie) pozwala poprawić jedno użycie bez psucia innego.
- **Analogia z designu:** Dokładnie to samo co zmienne albo style w Figmie.
- **Przykład:** `--sell` (czerwony dla tekstu na ciemnym tle) i `--sell-fill` (ciemniejszy czerwony dla wypełnionych przycisków) w `frontend/styles.css`

### Disabled state
Stan nieaktywny przycisku lub pola: nie reaguje na kliknięcia i jest wyszarzony. W HTML to atrybut `disabled`. Używa się go, gdy akcja jeszcze nie ma sensu, a etykieta powinna mówić, co zrobić, żeby ją odblokować.
- **Analogia z designu:** Wariant disabled komponentu przycisku w design systemie.
- **Przykład:** `<button type="submit" id="submit" class="submit" disabled>Choose Buy or Sell</button>` w `frontend/index.html`

### Endpoint
Jeden konkretny adres w API razem z metodą HTTP, np. `GET /api/instruments`. Każdy endpoint robi jedną rzecz.
- **Analogia z designu:** Jedna pozycja w menu.
- **Przykład:** `app.get('/api/instruments', ...)` w `server.js`

### Environment variable
Zmienna środowiskowa, czyli nazwane ustawienie, które system albo hosting przekazuje programowi z zewnątrz, zamiast wpisywać je do kodu. W Node.js odczytuje się ją przez `process.env.NAZWA`. Przydaje się do rzeczy, które różnią się między laptopem a serwerem, np. portu albo haseł.
- **Analogia z designu:** Jak design token, którego wartość zależy od motywu: komponent odwołuje się do `color.background`, a tryb jasny albo ciemny decyduje o konkretnym kolorze.
- **Przykład:** `const PORT = process.env.PORT || 3000;` w `backend/server.js` (Render ustawia `PORT`, a na laptopie zostaje 3000)

### Event listener
Nasłuchiwacz zdarzeń, czyli funkcja „podpięta” pod zdarzenie, np. kliknięcie, zmianę wartości w dropdownie albo wysłanie formularza. Funkcja nie uruchamia się sama: przeglądarka wywołuje ją, gdy to zdarzenie nastąpi.
- **Analogia z designu:** Interakcja w prototypie Figmy: „On click → Navigate to…”.
- **Przykład:** `els.instrument.addEventListener('change', onInstrumentChange);` w `frontend/app.js`

### Express
Popularna, mała biblioteka dla Node.js do budowania serwerów i API. Pozwala powiedzieć w jednej linijce: „gdy ktoś poprosi o ten adres, zrób to”.
- **Analogia z designu:** Gotowy szablon ekranu: uzupełniasz tylko to, co specyficzne dla Twojego projektu.
- **Przykład:** `const app = express();`

### fetch
Wbudowana funkcja przeglądarki, która wysyła zapytanie HTTP do serwera i czeka na odpowiedź. Tak frontend rozmawia z API.
- **Analogia z designu:** Kelner, który zanosi zamówienie do kuchni i przynosi danie.
- **Przykład:** `fetch('/api/instruments')`

### Fieldset
Element HTML, który grupuje pola formularza. Ustawienie na nim `disabled` blokuje naraz wszystkie pola w środku.
- **Analogia z designu:** Jak zablokowanie w Figmie całej grupy warstw zamiast każdej warstwy osobno.
- **Przykład:** `<fieldset id="fields" disabled>` w `index.html`; `app.js` blokuje go podczas ładowania aplikacji i wysyłania zlecenia.

### Frontend
Część aplikacji działająca w przeglądarce, którą użytkownik widzi i klika: HTML (struktura), CSS (wygląd) i JavaScript (zachowanie).
- **Analogia z designu:** Ekrany z Twojego pliku Figma, tylko działające: wireframe (HTML), styl wizualny (CSS) i interakcje z prototypu (JavaScript).
- **Przykład:** `projects/deal-ticket/frontend/index.html`

### Function
Funkcja, czyli nazwany fragment kodu wielokrotnego użytku, który robi jedną rzecz. Może przyjmować dane wejściowe (parametry) i zwracać wynik. Nie musisz pamiętać każdej funkcji: jej nazwa zwykle mówi, co robi, a w edytorze możesz ją znaleźć przez Cmd + F albo Cmd + Shift + F.
- **Analogia z designu:** Komponent: raz zaprojektowany, z wyraźną nazwą, używany wszędzie tam, gdzie jest potrzebny.
- **Przykład:** W demo deal ticket `applySuggestion()` w `frontend/app.js` wypełnia formularz, a `calculateTradeDefault()` w `backend/tradeDefault.js` liczy sugestię.

### Function call
Wywołanie funkcji, czyli uruchomienie jej przez wpisanie nazwy z nawiasami, np. `renderPrices()`. Funkcja może wywoływać inne funkcje, więc jedno wywołanie potrafi uruchomić cały łańcuch w ustalonej kolejności. Żeby zrozumieć logikę, zacznij od punktu startowego i czytaj, która funkcja wywołuje którą.
- **Analogia z designu:** Jak user flow: jeden ekran prowadzi do następnego w określonej kolejności, a czytasz go od ekranu startowego.
- **Przykład:** `init()` → `onInstrumentChange()` → `renderPrices()`, `fetchTradeDefault()`, `renderSuggestion()`, `setDrawer(true)` w `frontend/app.js`

### Headless browser
Prawdziwa przeglądarka (np. Chrome) uruchomiona bez widocznego okna i sterowana z terminala. Przydaje się do zrzutów ekranu i automatycznego sprawdzania, jak strona naprawdę się wyświetla.
- **Analogia z designu:** Jak eksport ramki do PNG bez otwierania pliku w aplikacji.
- **Przykład:** `Google Chrome --headless=new --screenshot=kolor.png http://localhost:3000` i wersja w skali szarości do sprawdzenia strzałek Buy/Sell

### Hosting
Usługa, która wynajmuje Ci komputer (serwer) w internecie, gdzie Twoja aplikacja działa przez całą dobę. Darmowe plany mają zwykle ograniczenia, np. aplikacja zasypia, gdy nikt z niej nie korzysta, a zapisane przez nią pliki nie są trwałe.
- **Analogia z designu:** Jak wynajęcie przestrzeni w galerii na wystawę: Ty przynosisz prace, galeria daje ściany, światło i godziny otwarcia.
- **Przykład:** Render (darmowy plan Web Service) dla demo deal ticket

### HTTP method (GET, POST)
Metoda HTTP, czyli rodzaj zapytania wysyłanego do serwera. **GET** znaczy „daj mi dane” i niczego nie zmienia, a **POST** znaczy „oto nowe dane, zapisz je”.
- **Analogia z designu:** Różnica między oglądaniem pliku (GET) a dodaniem do niego komentarza (POST).
- **Przykład:** `GET /api/instruments` / `POST /api/orders`

### HTTP status code
Kod odpowiedzi HTTP, czyli liczba, którą serwer odsyła z każdą odpowiedzią, żeby powiedzieć, jak poszło: **200** OK, **201** utworzono, **400** błędne zapytanie (np. błąd walidacji), **404** nie znaleziono, **409** konflikt (żądanie kłóci się z bieżącym stanem, np. cena przesunęła się ponad tolerancję poślizgu).
- **Analogia z designu:** Jak stany komponentu: default, success, error, empty. Każdy wymaga osobnego projektu.
- **Przykład:** `/api/trade-default/USDJPY` zwraca `404`, więc szuflada pokazuje pusty stan.

### Idempotency
Idempotencja: operacja jest idempotentna, gdy wykonanie jej dwa razy daje ten sam efekt co jeden raz. Przy zleceniach oznacza to, że powtórzone żądanie (np. po utraconej odpowiedzi) nie tworzy drugiego zlecenia. Typowe narzędzie to klucz idempotencji: unikalny identyfikator każdej próby, który serwer zapisuje tylko raz.
- **Analogia z designu:** Jak „Publish library” w Figmie: dwukrotne kliknięcie nie publikuje dwóch kopii tych samych komponentów.
- **Przykład:** Punkt B2 w backlogu PRD deal ticketu: po zerwanym połączeniu „Try again” mógłby zapisać to samo zlecenie dwa razy; zapobiegłby temu `idempotencyKey`.

### JavaScript
Język programowania stron internetowych: sprawia, że są interaktywne (reagują na kliknięcia, pobierają dane, zmieniają treść). **Uwaga:** Java to zupełnie inny język. Podobne są tylko nazwy, z historycznych powodów marketingowych.
- **Analogia z designu:** To, co zamienia statyczną makietę w klikalny prototyp.
- **Przykład:** `projects/deal-ticket/frontend/app.js`

### JSON
Tekstowy format zapisywania i przesyłania danych jako par „klucz: wartość” i list. Czytelny dla ludzi i dla programów, najczęstszy format odpowiedzi API.
- **Analogia z designu:** Jak design tokeny wyeksportowane do pliku: uporządkowane, nazwane wartości.
- **Przykład:** `{ "symbol": "EURUSD", "side": "buy", "size": 1 }`

### Live region (role="status", role="alert")
Fragment strony, którego zmiany czytnik ekranu odczytuje sam, bez przechodzenia tam przez użytkownika. `role="status"` czeka na przerwę w tym, co czytnik mówi; `role="alert"` przerywa, więc służy do błędów. Element musi być na stronie, zanim zmieni się jego tekst, inaczej czytnik może go pominąć.
- **Analogia z designu:** Jak toast z powiadomieniem, tylko dla osób, które nie widzą ekranu.
- **Przykład:** `#wake` (role="status") dla „Starting the demo server…” i `#error` (role="alert") dla „Your order was not placed” w `index.html`.

### localhost and port
**localhost** to adres Twojego własnego komputera. **Port** to numer „drzwi”, przy których nasłuchuje konkretny program. `localhost:3000` znaczy „program na moim komputerze, który czeka przy drzwiach numer 3000”.
- **Analogia z designu:** Adres budynku (localhost) i numer biura w środku (port).
- **Przykład:** http://localhost:3000

### LTS (Long-Term Support)
Wersja programu (np. Node.js) z długim wsparciem, czyli gwarancją poprawek przez dłuższy czas, zwykle kilka lat. To bezpieczny wybór dla serwerów i CI. Wersje pośrednie dostają nowości szybciej, ale są wspierane krótko.
- **Analogia z designu:** Jak stabilne wydanie design systemu w odróżnieniu od gałęzi beta z najnowszymi komponentami.
- **Przykład:** `node-version: 24` w `.github/workflows/test.yml`

### Median and mode
Mediana i dominanta, czyli proste statystyki użyte w demo jako heurystyka (reguła kciuka). **Dominanta** to najczęstsza wartość. **Mediana** to wartość środkowa po posortowaniu; w odróżnieniu od średniej jedna nietypowa wartość jej nie zawyża.
- **Analogia z designu:** W badaniach z użytkownikami dominanta to odpowiedź, którą dało najwięcej osób, a mediana mówi, co robi typowy użytkownik, nawet jeśli jedna osoba jest skrajna.
- **Przykład:** Wielkości 0.2, 0.2, 0.2, 0.3, 1.5 → mediana 0.2 (1.5 jej nie zmienia)

### Middleware
Funkcja, którą serwer uruchamia przy każdym zapytaniu, zanim trafi ono do właściwego endpointu. Każde middleware wykonuje jedną czynność przygotowawczą, np. odczytuje JSON albo wysyła pliki, a potem przekazuje zapytanie dalej.
- **Analogia z designu:** Jak etapy, przez które przechodzi projekt przed review: sprawdzenie pisowni i kontrastu, stosowane tak samo do każdego pliku.
- **Przykład:** `app.use(express.json())` (odczytuje treść JSON do `req.body`) i `app.use(express.static(...))` (wysyła pliki frontendu) w `server.js`

### Network throttling
Celowe spowolnienie albo odcięcie sieci w przeglądarce, żeby zobaczyć, jak strona zachowuje się przy słabym połączeniu. W Chrome DevTools jest w zakładce Network (np. „Slow 3G”, „Offline”).
- **Analogia z designu:** Jak sprawdzenie projektu na tanim telefonie w słońcu, a nie tylko na skalibrowanym monitorze.
- **Przykład:** „Offline” przed złożeniem zlecenia pokazuje „We couldn't reach the server. Your order was not placed.”, a po kilku sekundach „Prices paused, reconnecting…”.

### Node.js
Program, który uruchamia JavaScript poza przeglądarką. To ten sam silnik JavaScriptu co w przeglądarce (V8 z Chrome'a), tylko uruchomiony bezpośrednio na komputerze. Dzięki temu można w nim pisać backend, w tym samym języku co frontend.
- **Analogia z designu:** Jak możliwość używania tych samych design tokenów w Figmie i w kodzie: jeden język, dwa miejsca.
- **Przykład:** `node backend/server.js`

### node_modules
Folder, do którego `npm install` wkłada pobrane zależności. Bywa duży i każdy może go odtworzyć, dlatego jest wpisany do `.gitignore` i nigdy nie trafia do commita.
- **Analogia z designu:** Jak wyeksportowane assety: nie trzymasz ich w historii wersji, skoro możesz je wygenerować z pliku źródłowego.
- **Przykład:** `node_modules/` w `.gitignore`

### npm
Menedżer pakietów dla Node.js: pobiera biblioteki z publicznego rejestru npm i uruchamia skrypty projektu.
- **Analogia z designu:** Jak biblioteka pluginów w Figma Community, z menedżerem, który instaluje dokładnie te wersje, których potrzebujesz.
- **Przykład:** `npm install` / `npm start`

### npm ci
Instaluje zależności dokładnie w wersjach zapisanych w `package-lock.json`, zaczynając od pustego `node_modules`. W odróżnieniu od `npm install` nigdy nie zmienia pliku lock, więc CI używa dokładnie tych samych wersji co Twój komputer.
- **Analogia z designu:** Jak otwarcie pliku z przypiętymi wersjami bibliotek zamiast akceptowania aktualizacji, które akurat są dostępne.
- **Przykład:** Krok „Install dependencies” w `.github/workflows/test.yml`

### npm scripts (npm test)
Skrypty npm, czyli nazwane skróty do poleceń zapisane w sekcji `scripts` w `package.json`. `npm start` i `npm test` to standardowe nazwy, więc każdy (także CI) wie, jak uruchomić albo przetestować projekt, bez czytania dokumentacji.
- **Analogia z designu:** Jak zapisany preset eksportu: jedna nazwa, zawsze te same ustawienia.
- **Przykład:** `"test": "node --test"` w `package.json`

### null
Specjalna wartość oznaczająca „celowo pusto, nic nie wybrano”. To coś innego niż wartość domyślna: `null` mówi otwarcie, że decyzja jeszcze nie zapadła, zamiast podejmować ją za użytkownika.
- **Analogia z designu:** Radio group bez domyślnie zaznaczonej opcji, żeby użytkownik wybrał świadomie.
- **Przykład:** `side: null` w `state` w `frontend/app.js` (brak kierunku, dopóki użytkownik nie wybierze Buy albo Sell)

### Outlier
Wartość odstająca, czyli taka, która bardzo różni się od pozostałych, np. jedna nietypowo duża transakcja. Potrafi zawyżyć średnią, dlatego Trade default korzysta z mediany.
- **Analogia z designu:** Jeden uczestnik badania użyteczności, który zachowuje się zupełnie inaczej niż wszyscy pozostali.
- **Przykład:** Transakcja T-016: GBP/USD 3.0 lota, podczas gdy pozostałe mają od 0.5 do 0.8

### package.json and package-lock.json
**package.json** to „dowód osobisty” projektu: nazwa, komenda startowa i lista zależności. **package-lock.json** zapisuje dokładne zainstalowane wersje, żeby każdy dostał te same. Oba pliki trafiają do commita.
- **Analogia z designu:** package.json to lista bibliotek, z których korzysta plik, a package-lock.json przypina ich dokładne wersje.
- **Przykład:** `"start": "node backend/server.js"` w `package.json`

### prefers-reduced-motion
Zapytanie medialne CSS, które mówi, że użytkownik poprosił system o mniej ruchu (np. bo animacje wywołują u niego zawroty głowy). Strona może wtedy pokazać nieruchomą wersję zamiast animacji.
- **Analogia z designu:** Jak wariant komponentu „reduce motion” w design systemie.
- **Przykład:** W `styles.css` pasek postępu przy komunikacie o wybudzaniu przesuwa się; przy `prefers-reduced-motion: reduce` stoi w miejscu.

### Production
Produkcja, czyli działająca wersja aplikacji, którą otwierają prawdziwi użytkownicy, w odróżnieniu od wersji na Twoim komputerze (lokalnej), służącej do pracy i testów. Zmiany trafiają na produkcję dopiero po sprawdzeniu.
- **Analogia z designu:** Opublikowany produkt w odróżnieniu od plików roboczych w draftach.
- **Przykład:** https://deal-ticket.onrender.com (produkcja) vs http://localhost:3000 (lokalnie)

### Pure function
Czysta funkcja, czyli funkcja, która tylko przyjmuje dane i zwraca wynik. Nie czyta plików, nie wie nic o HTTP i niczego nie zmienia poza sobą, więc te same dane wejściowe zawsze dają ten sam wynik. Dzięki temu łatwo ją testować i używać ponownie.
- **Analogia z designu:** Jak komponent w design systemie: te same propsy zawsze dają ten sam wygląd, gdziekolwiek go wstawisz.
- **Przykład:** `calculateTradeDefault(instrument, trades, price)` w `backend/tradeDefault.js`

### Radio group (role="radio")
Grupa opcji, z których można wybrać dokładnie jedną. W HTML to natywne `<input type="radio">` albo przyciski z `role="radiogroup"` / `role="radio"` i `aria-checked`. Czytniki ekranu ogłaszają „przycisk radiowy, 1 z 2, zaznaczony”, a użytkownicy oczekują, że klawisze strzałek przełączają opcje.
- **Analogia z designu:** Segmented control: wybór jednej opcji automatycznie odznacza drugą.
- **Przykład:** Przełącznik Buy/Sell w `frontend/index.html`. `aria-pressed` byłby tu błędem, bo służy do niezależnych przełączników.

### Regression
Regresja, czyli błąd polegający na tym, że coś, co wcześniej działało, przestaje działać po zmianie. **Test regresji** sprawdza po poprawce, czy reszta aplikacji nadal działa, a nie tylko naprawiony fragment.
- **Analogia z designu:** Poprawiasz odstępy w jednym komponencie, a psuje się layout na trzech ekranach, które go używają.
- **Przykład:** Po poprawce kierunku złożenie zlecenia, żeby sprawdzić, czy nadal jest akceptowane.

### Request and response
Zapytanie i odpowiedź. **Request** to wiadomość, którą frontend (albo curl) wysyła do serwera: adres, metoda HTTP i czasem dane. **Response** to to, co serwer odsyła: kod statusu i zwykle dane w formacie JSON. Każda interakcja z API to jeden request i jedna odpowiedź.
- **Analogia z designu:** Jak zlecenie projektowe i oddana makieta: jedna strona prosi, druga odpowiada.
- **Przykład:** Request `GET /api/trade-default/XAUUSD` → odpowiedź `200` z `{ "side": "buy", "size": 0.2, ... }`

### Roving tabindex
Technika obsługi klawiatury dla grup takich jak przyciski radiowe albo paski narzędzi: Tabem da się dojść tylko do jednego elementu grupy (`tabindex="0"`), pozostałe mają `tabindex="-1"`, a klawisze strzałek przesuwają fokus wewnątrz grupy. Tab wchodzi do całej grupy albo z niej wychodzi jednym krokiem.
- **Analogia z designu:** Jak grupa komponentów w prototypie, do której wchodzisz raz i poruszasz się po niej strzałkami, zamiast przeskakiwać Tabem przez każdą warstwę.
- **Przykład:** Punkt B1 z backlogu PRD: w kolejności Taba powinien być tylko wybrany przycisk Buy albo Sell.

### Screen reader
Czytnik ekranu, czyli oprogramowanie, które czyta zawartość ekranu na głos (albo na monitorze brajlowskim) osobom niewidomym i słabowidzącym. Odczytuje dostępną nazwę, rolę i stan każdego elementu, więc HTML i ARIA muszą je poprawnie opisywać. Na Macu to VoiceOver (Cmd + F5).
- **Analogia z designu:** Użytkownik, który poznaje Twój projekt wyłącznie przez nazwy warstw i adnotacje, nigdy przez warstwę wizualną.
- **Przykład:** VoiceOver czyta przycisk Buy jako „Buy, przycisk radiowy, zaznaczony” i pomija ▲ dzięki `aria-hidden="true"`.

### Server
Serwer, czyli program, który czeka na zapytania i na nie odpowiada. Podczas pracy działa na Twoim komputerze (localhost), a na produkcji na komputerze w centrum danych.
- **Analogia z designu:** Recepcjonista, który czeka na gości i kieruje każdego we właściwe miejsce.
- **Przykład:** `npm start` → „Deal Ticket demo running at http://localhost:3000”

### State
Stan, czyli to, co aplikacja „pamięta” w danej chwili: co jest wybrane, co zostało pobrane, co jest pokazane. Ekran rysuje się na podstawie stanu. Częsty błąd to stan, którego nie wyczyszczono po zmianie kontekstu, np. stare wartości w formularzu po przełączeniu instrumentu.
- **Analogia z designu:** Aktualny wariant i właściwości komponentu: zmieniasz je i komponent wygląda inaczej.
- **Przykład:** `const state = { instruments: [], side: 'buy', suggestion: null };` w `frontend/app.js`

### Test case and edge case
**Przypadek testowy** (test case) to jedna konkretna reguła do sprawdzenia: dla takich danych oczekuję takiego wyniku. **Przypadek brzegowy** (edge case) to sytuacja na granicy normalności, np. brak danych, jedna skrajna wartość albo pusta lista. To one są najważniejsze, bo właśnie w nich dobra i zła implementacja dają różne wyniki.
- **Analogia z designu:** Testowanie komponentu z najdłuższą etykietą, pustym stanem i błędem, a nie tylko z idealnymi danymi z makiety.
- **Przykład:** „USD/JPY nie ma historii → brak sugestii” i „jedna transakcja na 3.0 lota nie zmienia mediany” w `test/tradeDefault.test.js`

### Test runner (node:test)
Program, który znajduje pliki z testami, uruchamia je i raportuje, co przeszło, a co nie. Node.js ma taki wbudowany (`node:test`), więc nie trzeba dodawać żadnej zależności. `node --test` sam szuka plików typu `*.test.js` albo wszystkiego w folderze `test/`.
- **Analogia z designu:** Jak osoba prowadząca sesję badania użyteczności: trzyma się scenariusza, notuje każdy wynik i pisze podsumowanie.
- **Przykład:** `npm test` → `ℹ pass 9` / `ℹ fail 0`

### Timeout
Limit czasu, przez jaki program na coś czeka, np. na odpowiedź serwera. Po jego upływie przestaje czekać i zgłasza błąd. W przeglądarce robi to `AbortSignal.timeout(ms)` przekazany do `fetch`.
- **Analogia z designu:** Jak time box spotkania: gdy czas minie, przerywacie i decydujecie, co dalej, zamiast czekać w nieskończoność.
- **Przykład:** `LOAD_TIMEOUT_MS = 90000` w `app.js`: po 90 s bez instrumentów pojawia się błąd ładowania z „Try again”. Zlecenia celowo nie mają limitu czasu, żeby „not placed” nigdy nie było zgadywaniem.

### Validation (client and server)
Walidacja, czyli sprawdzanie, czy dane mają sens, np. czy stop loss jest poniżej ceny przy zleceniu Buy. We **frontendzie** daje użytkownikowi szybki feedback, a w **backendzie** chroni dane, bo każdy może ominąć przeglądarkę i wysłać zapytanie bezpośrednio.
- **Analogia z designu:** Błędy inline w formularzu (frontend) kontra finalna akceptacja przed wydaniem (backend): pierwsze pomaga użytkownikowi, drugie gwarantuje jakość.
- **Przykład:** `400 {"errors":["Stop loss must be below the entry price"]}`

### WCAG (Web Content Accessibility Guidelines)
Międzynarodowy standard dostępności stron internetowych, podzielony na ponumerowane kryteria sukcesu na poziomach A, AA i AAA. Zwykle celem jest poziom AA.
- **Analogia z designu:** Jak zasady dostępności w design systemie, tylko wspólne dla całego internetu i często wymagane prawem.
- **Przykład:** SC 1.4.1 Use of Color: Buy i Sell nie mogą różnić się tylko kolorem, dlatego v2 dodaje strzałki ▲ i ▼. SC 1.4.3: kontrast tekstu co najmniej 4,5:1.

---

## Trading

### Bid/ask
Każdy instrument ma dwie ceny. **Bid** to cena, po której możesz sprzedać, a **ask** to cena, po której możesz kupić. Ask jest zawsze trochę wyższy niż bid. Dlatego zlecenie Buy otwiera się po cenie ask, a Sell po cenie bid.
- **Analogia z designu:** Jak kantor, który pokazuje dwa kursy: „kupujemy” i „sprzedajemy”. Zawsze dostajesz ten mniej korzystny.
- **Przykład:** `GET /api/instruments` zwraca dla EUR/USD `"bid": 1.08493, "ask": 1.08503`; pola Bid i Ask nad przełącznikiem Buy/Sell pokazują je na żywo.

### ESMA and retail client
**ESMA** (Europejski Urząd Nadzoru Giełd i Papierów Wartościowych) to unijny regulator rynków finansowych. **Klient detaliczny** to osoba prywatna handlująca własnymi pieniędzmi, w odróżnieniu od klienta profesjonalnego. Zasady ESMA chronią klientów detalicznych, np. ograniczając dźwignię na CFD.
- **Analogia z designu:** Jak wytyczne platformy (iOS Human Interface Guidelines), których trzeba przestrzegać, żeby w ogóle wypuścić produkt dla tej grupy.
- **Przykład:** PRD stosuje limity ESMA dla klientów detalicznych: 30:1 dla głównych par walutowych i 20:1 dla złota.

### Leverage
Dźwignia pozwala otworzyć pozycję większą niż wpłacone pieniądze. Przy dźwigni 30:1 1 USD depozytu kontroluje 30 USD pozycji. Mnoży tak samo zyski, jak i straty.
- **Analogia z designu:** Jak komponent użyty na 30 ekranach: jedna zmiana ma 30-krotny efekt, na plus albo na minus.
- **Przykład:** 1 lot EUR/USD jest wart 108 500 USD; przy 30:1 wymaga 3 616,67 USD depozytu.

### Lot
Jednostka wielkości pozycji. Standardowy lot na rynku walutowym to 100 000 jednostek waluty bazowej (np. 100 000 EUR dla EUR/USD), więc 0.5 lota to połowa tej kwoty. Dla złota jeden lot to zwykle 100 uncji.
- **Analogia z designu:** Jak jednostka siatki (np. 8 px): nie wymiarujesz elementów dowolnymi liczbami, tylko wielokrotnościami ustalonej jednostki bazowej.
- **Przykład:** Pole „Size (lots)” i `"size": 1.0` w `data/trades.json`

### Margin
Depozyt zabezpieczający, czyli pieniądze, które broker odkłada z konta, żeby utrzymać otwartą pozycję. To nie opłata: wraca po zamknięciu pozycji. Wymagany depozyt = wartość pozycji ÷ dźwignia.
- **Analogia z designu:** Jak kaucja za wypożyczony sprzęt na sesję zdjęciową: odzyskujesz ją, ale w międzyczasie nie możesz jej wydać.
- **Przykład:** Złoto, 1 lot po 2330.40 z dźwignią 20:1: 100 × 2330,40 ÷ 20 = 11 652,00 USD (PRD, historia A2)

### Pip
Standardowa jednostka małych ruchów ceny. Dla większości par walutowych to 4. miejsce po przecinku (0.0001), a dla par z jenem japońskim 2. miejsce (0.01). Dla złota brokerzy stosują różne konwencje; w demo to 0.1. Odległości stop lossa i take profitu podaje się zwykle w pipsach, bo „20 pipsów” znaczy to samo niezależnie od wysokości ceny.
- **Analogia z designu:** Jak krok przesuwania strzałkami w Figmie (1 px albo 10 px z Shiftem): stała jednostka ruchu, dzięki której łatwo porównać odległości.
- **Przykład:** `"pipSize": 0.0001` dla EUR/USD w `data/instruments.json`; `tradeDefault.js` mnoży `stopLossPips × pipSize`, żeby zamienić pipsy na cenę.

### Requote
Ponowna wycena. Gdy cena zmieni się za bardzo między wysłaniem a wykonaniem zlecenia, platforma go nie wykonuje, tylko pokazuje nową cenę i pyta, czy ją akceptujesz.
- **Analogia z designu:** Jak wycena z drukarni, która się zmieniła, bo podrożał papier: pytają przed drukiem, a nie po.
- **Przykład:** Buy EUR/USD z ceną żądaną 1.08500 i tolerancją 2 pipsy; ask na serwerze to 1.08530 (3 pipsy gorzej), więc API odpowiada `409` z nową ceną (PRD, historia C2).

### Slippage
Poślizg cenowy, czyli różnica między ceną widzianą na ekranie w chwili składania zlecenia a ceną, po której serwer faktycznie je przyjął. Powstaje, bo cena zmienia się między kliknięciem a wykonaniem zlecenia. Poślizg może działać na Twoją niekorzyść albo na korzyść.
- **Analogia z designu:** Jak handoff, przy którym developer buduje z nowszej wersji pliku niż ta, którą zatwierdziłaś: to, co widziałaś, i to, co dostałaś, trochę się różni, bo w międzyczasie coś się zmieniło.
- **Przykład:** Deal ticket pokazuje dla EUR/USD ask 1.08588, a zlecenie zostaje przyjęte po 1.08594 (o 0.6 pipsa gorzej). Ekran odświeża ceny co 2 sekundy, a `server.js` bierze jako `entryPrice` swoją aktualną cenę.

### Spread
Różnica między ceną ask a ceną bid. To ukryty koszt każdej transakcji: jeśli kupisz i od razu sprzedasz, tracisz właśnie spread.
- **Analogia z designu:** Jak odstęp między dwoma sąsiednimi elementami: mały, ale zawsze jest i trzeba go uwzględnić.
- **Przykład:** `"spread": 0.0001` dla EUR/USD w `data/instruments.json`, czyli 1 pips; `server.js` liczy bid i ask jako cenę środkową minus i plus połowę spreadu.

### Stop loss (SL)
Cena, po której stratna pozycja zamyka się automatycznie, żeby ograniczyć stratę. Przy Buy jest poniżej ceny wejścia, a przy Sell powyżej.
- **Analogia z designu:** Jak time box w design sprincie: z góry ustalasz, kiedy przerwać, żeby nie inwestować więcej w pomysł, który nie działa.
- **Przykład:** Pole „Stop loss”; `"stopLossPips": 20` w `data/trades.json`. Gdy jest po złej stronie ceny, API odpowiada `400 "Stop loss must be below the entry price"`.

### Take profit (TP)
Cena, po której zyskowna pozycja zamyka się automatycznie, żeby zabezpieczyć zysk. Przy Buy jest powyżej ceny wejścia, a przy Sell poniżej.
- **Analogia z designu:** Jak definition of done: z góry ustalacie, kiedy wynik jest wystarczająco dobry, żeby go wypuścić, zamiast szlifować go bez końca.
- **Przykład:** Pole „Take profit”; `"takeProfitPips": 40` w `data/trades.json`, które Trade default zamienia na cenę, np. `1.08903`.

# Wydarzenia – Radomsko i okolice · kontekst projektu

> **Dla AI / nowej sesji:** przeczytaj cały ten plik, zanim cokolwiek zmienisz.
> Zawiera ustalenia, preferencje właściciela, architekturę i historię zmian.
> **Po każdej zakończonej zmianie zaktualizuj ten plik** (sekcje 8 i 9) i oddaj go razem z plikami aplikacji.
> W tym pliku NIE MA i NIE MOŻE BYĆ żadnych sekretów (haseł, kluczy prywatnych).

Ostatnia aktualizacja: 2026-12-14 (sw.js `v9-2026-12-14`, wersja aplikacji 9)

---

## 1. Czym jest aplikacja

Lekka PWA (strona instalowana na ekranie telefonu) z **wydarzeniami w Radomsku i okolicy**:
koncerty, teatr i kabaret, wystawy, kino, sport i rekreacja, wydarzenia dla dzieci, spotkania, warsztaty, jarmarki.

- **Tylko prawdziwe wydarzenia z oficjalnych stron** organizatorów, instytucji i miast. Każde wydarzenie ma link do źródła.
- Miasta: **Radomsko, Bełchatów, Piotrków Trybunalski, Częstochowa**.
- Zakładki (dolny pasek, 5 przycisków; adresy `#odkrywaj`, `#zapisane`, `#polec`, `#dodaj`, Start bez `#`):
  - **Start** (domyślna):
    - powitanie: co to za aplikacja;
    - szybkie kafelki Dziś / Jutro / Weekend / Wszystkie z licznikami, które otwierają Odkrywaj;
    - 4 najbliższe wydarzenia;
    - karta instalacji z instrukcją Android/iPhone (pokazuje się instrukcja dla danego telefonu);
    - „📍 Jak daleko?”;
    - „🗺️ Jak się poruszać?” (opis zakładek i Wyglądu);
    - pod „Odkrywaj wydarzenia” linijka „🗓️ Lista wydarzeń z dnia: …” (pole `updated` z `events.json`) i przycisk „🔄 Aktualizuj aplikację” (to samo w stopce).
  - **Odkrywaj**:
    - przełącznik Dziś / Jutro / Weekend / Wszystko;
    - kafelki **Miasto** i **Kategorie** z licznikami; wszystkie kafelki widoczne naraz, bez przewijania w bok;
    - lista wydarzeń, karta „Postaw kawę”, karta instalacji.
  - **Zapisane**:
    - gwiazdka zapisuje wydarzenie na telefonie;
    - „Przypomnij” pobiera plik `.ics` z alarmem (1 dzień, 2 godz. lub 30 min wcześniej; dla wydarzeń bez godziny: dzień wcześniej o 9:00 albo tego dnia o 8:00);
    - jest też link do Kalendarza Google;
    - karta „Postaw kawę” i sekcja „Jak to działa?”.
  - **Poleć**:
    - „Udostępnij aplikację” (systemowe udostępnianie), WhatsApp, Facebook, SMS, Kopiuj link;
    - grafika na status (`status-wydarzenia.jpg`, 1080×1920) z przyciskiem udostępnienia jako pliku (WhatsApp → Mój status) albo pobrania, plus instrukcja;
    - „Plan na weekend” (lista wydarzeń w wybranym mieście jako tekst);
    - duży kod QR (`qr-aplikacja.png`).
  - **Dodaj**: formularz zgłoszenia, który otwiera pocztę z gotową wiadomością na **kontakt@radomskolastminute.pl**. Link do oficjalnego ogłoszenia jest obowiązkowy. Jest też przycisk „Skopiuj treść zgłoszenia”.
- **Bez bazy danych, bez Supabase, bez mapy, bez logowania** (decyzja właściciela, „na razie”).
- Etap: aplikacja działa pod domeną. Gotowe są naklejki A4 i ulotka „Dziękuję za kawę”.

## 2. Właściciel i sposób współpracy (PREFERENCJE)

- Rozmowa **po polsku**. Właściciel nie jest programistą.
- Instrukcje podawaj **krok po kroku**, z dokładnymi nazwami przycisków (GitHub, OVH). Często przychodzą zrzuty ekranu z pytaniem „co dalej?”, więc odpowiadaj krótko i konkretnie.
- Pliki wgrywa **ręcznie przez stronę GitHuba** (Add file → Upload files). Oddawaj:
  - ZIP tylko ze zmienionymi plikami;
  - pełny ZIP projektu;
  - listę plików do wgrania.
- **Wszystkie pliki w jednym folderze, bez podfolderów.** Folder `icons/` nie wgrał się przez stronę GitHuba, przez co ikony i kod QR dawały błąd 404.
- Styl aplikacji i materiałów: na wzór „Kiedy wywóz?” (smieci.radomskolastminute.pl): karty, kafelki, dolny pasek, czcionka systemowa w aplikacji i Nunito w drukach. Kolory jednak **radosne**: gradient fiolet → róż → pomarańcz.
- **Nie zagracaj** głównego ekranu długimi opisami.
- Opisy wydarzeń krótkie, **własnymi słowami**, bez kopiowania akapitów ze stron organizatorów.
- W aplikacji **nie ma linku do „Kiedy wywóz?”** (decyzja właściciela 2.12). Na ulotce „Dziękuję za kawę” są wszystkie trzy aplikacje.
- Po każdej zmianie:
  - test w przeglądarce (Playwright, telefon 390×844);
  - sprawdzenie, że nie ma błędów JS ani błędów 404;
  - podbicie wersji cache w `sw.js` i `?v=` w `index.html`.

## 3. Infrastruktura

| Element | Gdzie / co |
|---|---|
| Domena | **https://wydarzenia.radomskolastminute.pl**. DNS w OVH: rekord CNAME `wydarzenia` → `radomskofryzjerlastminute-lab.github.io.` (obok `smieci` i `www`). |
| Hosting | GitHub Pages, repo **publiczne** `radomskofryzjerlastminute-lab/wydarzenia-radomsko`, gałąź main, katalog główny (`/ (root)`). Pliki **CNAME** i `.nojekyll` – nie usuwać. |
| Zapasowy adres | https://radomskofryzjerlastminute-lab.github.io/wydarzenia-radomsko/ |
| Dane | jeden plik `events.json` w repo, edytowany ręcznie na GitHubie |
| Zgłoszenia | `mailto:` na kontakt@radomskolastminute.pl, bez serwera |
| Kawa | https://buycoffee.to/kawadlalastminute; kod QR od właściciela: `kawa-qr.png` (z logo filiżanki) |
| Sekrety | brak (projekt nie ma żadnych kluczy) |

## 4. Żelazne zasady (NIE ŁAMAĆ)

1. **Tylko wydarzenia z oficjalnych stron** (instytucja, organizator, urząd miasta, regionalny portal województwa). Nie bierz wydarzeń z samych serwisów biletowych ani agregatorów. Pole `source.url` jest obowiązkowe.
2. Nie wymyślaj godzin ani cen. Gdy źródło ich nie podaje: `"time": null`, `"price": null`. Aplikacja pokaże wtedy „godz. u org.” albo „sprawdź u organizatora”.
3. Nie usuwaj **CNAME** ani `.nojekyll`.
4. **Bez podfolderów.** Wszystkie pliki w katalogu głównym repo.
5. **Nie zmieniaj `id` opublikowanego wydarzenia.** Od `id` zależą zapisane gwiazdki i przypomnienia (UID w `.ics`).
6. Po zmianie `index.html`, `app.js` lub `styles.css`:
   - podbij `VERSION` w `sw.js` (obecnie **v9-2026-12-14**);
   - podbij `?v=` przy `styles.css` i `app.js` w `index.html` i w `sw.js` (obecnie **9**);
   - podbij „Wersja aplikacji” w stopce.
   Sama zmiana `events.json` tego nie wymaga, bo service worker pobiera go zawsze najpierw z sieci.
7. Godziny wpisuj w **czasie polskim**. Aplikacja sama przelicza czas letni i zimowy (`warsawToDate`).
8. W repo publicznym nie umieszczaj żadnych danych prywatnych.

## 5. Pliki aplikacji (wszystkie w katalogu głównym)

| Plik | Do czego |
|---|---|
| `index.html` | szkielet, 3 widoki (`vOdkrywaj`, `vZapisane`, `vDodaj`), okna `#detail` (szczegóły) i `#look` (wygląd); w `<head>` skrypt ustawiający motyw przed wczytaniem CSS (bez mrugania) |
| `styles.css` | wygląd: motywy `[data-theme]`, tła `[data-bg]`, kafelki `.gtiles`, wydarzenia `.tile`, karta `.coffee` |
| `app.js` | cała logika: filtry, daty, zapisane, `.ics`, Google Calendar, formularz, motywy; listy `CAT`, `CITIES`, `THEMES`, `BGS` |
| `events.json` | **lista wydarzeń, edytowana najczęściej** |
| `sw.js` | service worker: offline; `events.json` najpierw z sieci, reszta z pamięci z odświeżaniem w tle |
| `manifest.webmanifest` | instalacja (theme_color #7c3aed) |
| `ikona.svg` | biały bilet z gwiazdką bez tła (nagłówek) |
| `ikona-kafel.svg`, `favicon.svg` | bilet na tle gradientu |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | ikony telefonu |
| `kawa-qr.png` | kod QR BuyCoffee (od właściciela) |
| `status-wydarzenia.jpg` | grafika na status 1080×1920 z kodem QR (zakładka Poleć) |
| `post-wydarzenia.jpg` | grafika kwadratowa 1080×1080; także podgląd linku (og:image) w WhatsAppie i na Facebooku |
| `qr-aplikacja.png` | kod QR aplikacji (zakładka Poleć) |
| `README.md` | instrukcja dla właściciela: wgrywanie, DNS, dodawanie wydarzeń, źródła |
| `KONTEKST-PROJEKTU.md` | ten plik |
| `CNAME`, `.nojekyll` | GitHub Pages |

### Format wydarzenia (`events.json` → `events[]`)

```json
{
  "id": "miasto-RRRR-MM-DD-krotka-nazwa",
  "city": "radomsko | belchatow | piotrkow | czestochowa",
  "title": "Nazwa",
  "date": "RRRR-MM-DD",
  "time": "GG:MM albo null",
  "endDate": "RRRR-MM-DD (opcjonalnie: wydarzenia kilkudniowe)",
  "endTime": "GG:MM (opcjonalnie; bez niego kalendarz przyjmuje 2 h)",
  "lat": 51.0, "lng": 19.0,
  "category": "koncert | teatr | wystawa | kino | sport | dzieci | spotkanie | warsztaty | inne",
  "place": "Miejsce",
  "address": "Ulica, miasto",
  "organizer": "Organizator",
  "price": "tekst albo null",
  "description": "1–2 zdania własnymi słowami",
  "source": { "name": "Nazwa źródła", "url": "https://..." }
}
```

- Na górze pliku jest `"updated": "RRRR-MM-DD"`. Zmieniaj przy każdej aktualizacji, bo data pokazuje się w stopce.
- Wystawa bez znanej daty otwarcia: `"date": null` i `"endDate"`.
- Wydarzenie z kilkoma godzinami: pierwsza godzina w `time`, pozostałe w opisie.
- `lat` i `lng` (współrzędne miejsca) są opcjonalne. Bez nich odległość liczymy do centrum miasta, a „Dojazd” szuka miejsca po nazwie i adresie.
- Minione wydarzenia znikają same. Raz w miesiącu warto je usunąć z pliku.

## 6. Najważniejsze mechanizmy

- **Daty:** dzień liczony w strefie Europe/Warsaw (`todayStr`). „Weekend” to od pn do czw najbliższe pt–nd, w pt pt–nd, w sb sb–nd, w nd tylko nd. Do testów: `?dzis=RRRR-MM-DD` w adresie.
- **Wydarzenia kilkudniowe** (`date` ≠ `endDate`): osobna grupa „Kilkudniowe – jarmarki, wystawy, cykle”. Na kafelku ikona kategorii i „od dd.mm” albo „do dd.mm”. W `.ics` jako wydarzenie całodniowe.
- **Filtry:**
  - kafelki Miasto (Wszystkie miasta + 4) i Kategorie (Wszystkie + 9);
  - liczniki liczone dla wybranego terminu i drugiego filtra;
  - kafelki z zerem są wyszarzone, ale widoczne;
  - ponowne kliknięcie wybranego kafelka wraca do „Wszystkie”.
- **Odległości:**
  - Okno „📍 Skąd liczyć odległość?”: GPS („Użyj mojej lokalizacji”, zapis zaokrąglony do ok. 100 m) albo jedno z 4 miast; można też wyłączyć.
  - Odległość w linii prostej (haversine) do `lat`/`lng` wydarzenia albo do centrum miasta (`CITIES[..].lat/lng`).
  - Gdy brak dokładnych współrzędnych, a odległość < 5 km lub to samo miasto, pokazuje się „na miejscu”.
  - Na kafelku plakietka „ok. 34 km”, w Odkrywaj przełącznik „Wg czasu / Najbliżej”, w szczegółach przycisk „🧭 Dojazd” (Google Maps).
  - Lokalizacja nie wychodzi z telefonu. Przy zgodzie GPS odświeżana po cichu przy starcie.
- **Instalacja:**
  - karta na Start;
  - fioletowy pasek „📲 Dodaj Wydarzenia do ekranu głównego” [Jak?] [✕] nad dolnym menu: przy 2. wizycie po 2,5 s, przy 1. po 20 s; ✕ ukrywa go na 14 dni (`wr_inst_x`); licznik wizyt `wr_visits`;
  - „Jak?” na Androidzie otwiera systemowe okno instalacji, a w innych przypadkach przewija do instrukcji;
  - nic z tego nie pokazuje się w zainstalowanej aplikacji.
- **Udostępnianie:**
  - wydarzenie ma przyciski „📤 Udostępnij” i „💬 WhatsApp” z tekstem i linkiem `#e=<id>`;
  - aplikacja i plan na weekend w zakładce Poleć;
  - teksty w `APP_TEXT` i `weekendText()` w app.js.
- **Pamięć przeglądarki (localStorage):**
  - `wr_saved_v1`: zapisane wydarzenia (z kopią danych);
  - `wr_look`: motyw i tło, np. `{t:"radosny", b:"jasne"}`;
  - `wr_city`: wybrane miasto;
  - `wr_origin`: skąd liczyć odległość, `{m:"gps",lat,lng}`, `{m:"city",c}` albo `{m:"off"}`;
  - `wr_visits`, `wr_inst_x`: pasek instalacji.
- **Wygląd:** przycisk 🎨 „Wygląd” w nagłówku i link w stopce.
  - Motywy: **Radosny** (domyślny; gradient #7c3aed → #db2777 → #f97316, akcent #fde047), Klasyczny (zieleń), Scena MDK, Koncert nocą, Muzeum w ratuszu, Aquara, Świąteczny jarmark, Biblioteka, Stadion.
  - Tła: Jasne, Kremowe, Białe, Ciemne, Noc, Jak telefon.
  - Nowy motyw: blok `[data-theme="…"]` w `styles.css` (zmienne `--g`, `--g2`, `--head`, `--head2`, `--head3`, `--acc`, `--acc-ink`, `--btn`) i wpis w `THEMES` w `app.js`.
- **Aktualizuj aplikację** (`updateApp()` w app.js, przyciski `[data-update]`, data w `.updDate`):
  - najpierw pobiera `events.json` z sieci; bez internetu niczego nie kasuje i pokazuje komunikat;
  - potem `reg.update()` service workera, usuwa całą pamięć podręczną (`caches`) i przeładowuje stronę;
  - po przeładowaniu toast „✅ Zaktualizowano. Lista wydarzeń z dnia …” (flaga `wr_upd_done` w sessionStorage).
- **Udostępnianie:** link `https://wydarzenia.radomskolastminute.pl/#e=<id>` otwiera szczegóły wydarzenia.
- **Instalacja:** karta z instrukcją dla Androida i iPhone'a, przycisk „Zainstaluj aplikację” (beforeinstallprompt). Karta znika w zainstalowanej aplikacji.
- **Zatwierdzanie zgłoszeń:** ręcznie. Właściciel sprawdza link do źródła w e-mailu i dopisuje blok do `events.json` na GitHubie (opis w README).

### Oficjalne źródła wydarzeń

- **Radomsko:**
  - MDK: https://mdkradomsko.pl/ (kalendarz na stronie głównej, kino);
  - MOSiR: https://mosir-radomsko.pl/aktualnosci;
  - Muzeum Regionalne: https://muzeum.radomsko.pl/aktualnosci/;
  - MBP: http://www.mbp-radomsko.pl/ (strona zapętla się przy przekierowaniu http↔https, więc sprawdzać ręcznie);
  - Starostwo: https://www.radomszczanski.pl/aktualnosci-22-kultura.html.
- **Bełchatów:**
  - MCK: https://www.mckbelchatow.pl/wydarzenia/wydarzenia_2026;
  - zestawienia miesięczne na portalu województwa: https://lodzkie.travel/.
- **Piotrków Trybunalski:**
  - miejski kalendarz (MOK, OSiR, Muzeum, Mediateka): https://karta.piotrkow.pl/kalendarz-imprez;
  - https://biblioteka.piotrkow.pl/wydarzenia/.
  - Pomijamy powtarzalne zajęcia: basen dla seniorów, ligi amatorskie, turnieje szkolne.
- **Częstochowa:**
  - Filharmonia: https://www.filharmonia.com.pl/repertuar;
  - Teatr im. A. Mickiewicza: https://www.teatr-mickiewicza.pl/repertuar;
  - DMD Arena: https://hala-czestochowa.pl/kalendarz-imprez/;
  - miasto: https://plus.czestochowa.pl/ i https://wczestochowie.pl/.

## 7. Testowanie (dla AI)

- Lokalnie: `python3 -m http.server` w folderze projektu i Playwright z Chrome (telefon 390×844, `timezone_id="Europe/Warsaw"`).
- **Zawsze sprawdzaj:**
  - Dziś / Jutro / Weekend / Wszystko;
  - kafelki Miasto i Kategorie oraz zapamiętanie miasta po przeładowaniu;
  - okno szczegółów i pobranie `.ics` (godziny w UTC: zimą −1 h, latem −2 h);
  - Zapisane i plakietka z liczbą;
  - walidacja formularza „Dodaj”;
  - okno „Wygląd” i przeładowanie z zapisanym motywem;
  - link `#e=<id>`;
  - brak błędów JS i odpowiedzi 4xx (wszystkie pliki się wczytują).
- Na serwerze: otwórz `https://wydarzenia.radomskolastminute.pl/ikona.svg`. Jeśli widać bilet, pliki są wgrane.
- Kody QR w drukach sprawdzaj dekoderem (OpenCV `QRCodeDetector().detectAndDecodeMulti`).

## 8. Historia zmian (skrót)

- 2026-12-02 (v1): pierwsza wersja.
  - Zakładki Odkrywaj / Zapisane / Dodaj; 18 wydarzeń z oficjalnych stron w Radomsku (MDK, MOSiR, Muzeum, MBP przez starostwo, Starostwo).
  - `.ics` z alarmem, formularz mailto.
  - Wdrożenie na GitHub Pages i DNS w OVH (CNAME `wydarzenia`). GitHub zgłaszał „DNS check unsuccessful” do czasu rozejścia się DNS, potem ponownie wpisana domena.
- 2026-12-02 (v2): wygląd na wzór „Kiedy wywóz?”. Karty nachodzące na nagłówek, kafelki kategorii w siatce 2 kolumny (wszystkie widoczne), dolny pasek, karta instalacji.
- 2026-12-02 (v3): motywy kolorów i tła (okno „Wygląd”) nawiązujące do Radomska.
- 2026-12-02 (v4): domyślny motyw **Radosny** (gradient fiolet → róż → pomarańcz). Naklejki A4 6× 9×9 cm w tym stylu.
- 2026-12-02 (v5): karta **„Postaw kawę”** jak w „Kiedy wywóz?” (Odkrywaj i Zapisane). Usunięty link do „Kiedy wywóz?” ze stopki i z opisu motywu.
- 2026-12-02 (v6):
  - kod QR kawy od właściciela (`kawa-qr.png`);
  - nowa ikona **bilet z gwiazdką** (wybrana z 3 propozycji: bilet / konfetti / gwiazda w reflektorach);
  - **wszystkie pliki przeniesione do katalogu głównego**, bo folder `icons/` nie wgrał się na GitHuba.
- 2026-12-02: naklejki zaktualizowane: ikona biletu i usunięty adres pod ikonkami.
- 2026-12-02 (v7): **miasta**: Bełchatów, Piotrków Trybunalski, Częstochowa.
  - Pole `city`, kafelki Miasto z licznikami, nazwa miasta przy wydarzeniu, wybór miasta w formularzu.
  - 71 wydarzeń (Częstochowa 27, Radomsko 18, Piotrków 16, Bełchatów 10).
  - Grupa „Kilkudniowe”.
- 2026-12-02: ulotka A5 „Dziękuję za kawę” (`Prezent-aplikacje-Radomsko.pdf`) odtworzona z 3 kafelkami:
  - „✂️ Uroda i zdrowie” (dawniej „Last Minute Radomsko”), tło fioletowe #6d28d9;
  - „🗓️ Kiedy wywóz?”;
  - nowy kafelek „🎟️ Wydarzenia” w gradiencie aplikacji.
- 2026-12-03: naklejki Wydarzenia dopasowane proporcjami do wzoru „Kiedy wywóz?”:
  - tło prawie do linii cięcia, większy tytuł, kod QR i ikonki;
  - podtytuł w jednej linii, bez ozdobnych kółek.
- 2026-12-03 (v8):
  - **strona Start** (co to za aplikacja, szybkie kafelki, najbliższe wydarzenia, jak się poruszać);
  - **odległości** (GPS albo miasto, „Najbliżej”, „Dojazd”);
  - **zachęta do instalacji** (karta z instrukcją dla danego telefonu i pasek „Dodaj do ekranu głównego”);
  - zakładka **Poleć** (udostępnianie, WhatsApp, Facebook, SMS, grafika na status 1080×1920, plan na weekend, kod QR);
  - przycisk WhatsApp przy wydarzeniu;
  - og:image to grafika kwadratowa;
  - dolne menu ma 5 przycisków.
- 2026-12-14 (v9): data aktualizacji listy na Start i w stopce oraz przycisk **„🔄 Aktualizuj aplikację”**. Ze stopki usunięte zdublowane zdanie „Wydarzenia zaktualizowane …”.
- 2026-12-14: aktualizacja `events.json` (tylko dane, bez zmian w kodzie):
  - usunięte 36 minionych wydarzeń; dodane 18 nowych (razem 84: Częstochowa 44, Radomsko 20, Piotrków 14, Bełchatów 6);
  - nowe m.in.: 2 wystawy w Muzeum Regionalnym w Radomsku, MDK luty (Jezioro Łabędzie, Budka Suflera, Prezent urodzinowy), kolędowanie i Miejski Sylwester w Bełchatowie, koncert kolęd PSM i gale/koncerty przy świecach w Piotrkowie, luty w Filharmonii Częstochowskiej;
  - uzupełnione godziny 4 wydarzeń MDK w styczniu;
  - wystawy muzealne mają koniec podany przez muzeum tylko miesiącem, więc `endDate` = ostatni dzień miesiąca;
  - Teatr im. Mickiewicza i DMD Arena nie mają jeszcze nowych terminów na luty (DMD: od marca), lodzkie.travel nie ma jeszcze zestawienia na styczeń.
- 2026-12-02: tekst na profil BuyCoffee z opisem aplikacji Wydarzenia („wszystkie aplikacje” zamiast „obie”).

## 9. Otwarte sprawy / do zrobienia

- [ ] Wgrać wersję 8 (a jeśli 7 nie była wgrana – pełny ZIP **razem z `events.json`**) i sprawdzić `…/ikona.svg` oraz `…/kawa-qr.png` na serwerze. Usunąć z repo stary folder `icons/`, jeśli jest.
- [ ] Sprawdzić w GitHub → Settings → Pages, czy zaznaczone jest **Enforce HTTPS** (bez HTTPS nie działa tryb offline ani instalacja).
- [ ] Regularna aktualizacja `events.json` (np. raz w tygodniu). Propozycja: zadanie, które co tydzień sprawdza oficjalne strony i przygotowuje nowy `events.json` do wgrania.
- [ ] Zaproponowane, czeka na decyzję: formularz „Dodaj” dołącza do e-maila gotowy blok JSON do wklejenia (szybsze zatwierdzanie).
- [ ] Później, po decyzji właściciela: Supabase (zgłoszenia w bazie i przycisk Zatwierdź / Odrzuć w panelu admina), mapa.
- [ ] Do rozważenia: dokładne współrzędne (`lat`/`lng`) dla stałych miejsc (MDK, Filharmonia, DMD Arena…), żeby odległości w tym samym mieście były dokładniejsze.
- [ ] Źródła druków i grafik (`naklejki.html`, `prezent.html`, `share.html` – status i post) (`naklejki.html`, `prezent.html`, emoji SVG z `@iconify-json/noto`, czcionki `@fontsource/nunito`) były tylko w sesji roboczej AI. Przy zmianie druków trzeba je odtworzyć z PDF.
- 2026-12-23 – maskotka: kotek Minutek na ekranie startowym (`minutek.webp` – ruchomy, `minutek-stoi.webp` – dla osób z wyłączonymi animacjami). Po dotknięciu podskakuje.

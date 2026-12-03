# Wydarzenia Radomsko i okolice

Lekka aplikacja PWA (strona, którą można „zainstalować” na telefonie) pod adresem **wydarzenia.radomskolastminute.pl**.
Bez serwera, bez bazy danych, bez mapy. Wszystkie wydarzenia są w jednym pliku: `events.json`.

**Zakładki**
- **Start**: co to za aplikacja, szybkie kafelki Dziś/Jutro/Weekend, najbliższe wydarzenia, instalacja na telefonie, odległości, jak się poruszać.
- **Odkrywaj**: Dziś / Jutro / Weekend / Wszystko oraz filtr kategorii.
- **Zapisane**: gwiazdka zapisuje wydarzenie na telefonie. „Przypomnij” pobiera plik `.ics` z alarmem (1 dzień, 2 godz. lub 30 min wcześniej), który otwiera się w kalendarzu telefonu. Jest też przycisk do Kalendarza Google.
- **Poleć**: udostępnianie aplikacji (WhatsApp, Facebook, SMS, link), grafika na status, plan na weekend, kod QR.
- **Dodaj**: formularz otwiera pocztę z gotowym zgłoszeniem na kontakt@radomskolastminute.pl. Wymagany jest link do oficjalnego ogłoszenia.

---

## Część 1. Pierwsze wgranie na GitHub (jednorazowo)

1. **Rozpakuj ZIP** na komputerze. GitHub nie rozpakowuje ZIP-ów sam, dlatego wgrywasz zawartość folderu, a nie plik `.zip`.
2. Wejdź na **github.com**, kliknij **+** (prawy górny róg), potem **New repository**.
   - Nazwa: `wydarzenia-radomsko`
   - Zaznacz **Public** (darmowy GitHub Pages działa z publicznym repozytorium).
   - Nie zaznaczaj „Add a README”.
   - Kliknij **Create repository**.
3. Na stronie nowego repozytorium kliknij link **uploading an existing file**.
4. Otwórz rozpakowany folder `wydarzenia-radomsko`, **zaznacz wszystko w środku** (Ctrl+A / Cmd+A) i przeciągnij do okna przeglądarki. Wszystkie pliki są w jednym folderze, bez podfolderów, więc nic się nie zgubi.
   - Pliki `.nojekyll` i `CNAME` mogą być ukryte. Na Macu pokażesz je skrótem Cmd+Shift+. (kropka), a w Windows: Eksplorator → Widok → Pokaż → Ukryte elementy.
5. Na dole wpisz opis, np. „Pierwsza wersja”, i kliknij **Commit changes**.
6. Sprawdź listę plików. Powinno być: `index.html`, `app.js`, `styles.css`, `events.json`, `sw.js`, `manifest.webmanifest`, `CNAME`, `.nojekyll`, `README.md`, ikony (`ikona.svg`, `ikona-kafel.svg`, `favicon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`) i `kawa-qr.png`.

## Część 2. Włączenie strony (GitHub Pages)

1. W repozytorium kliknij **Settings**, potem z lewej **Pages**.
2. W polu **Source** wybierz **Deploy from a branch**.
3. W polu **Branch** wybierz `main` i folder `/ (root)`, potem kliknij **Save**.
4. W polu **Custom domain** powinno już być `wydarzenia.radomskolastminute.pl`, bo wczytało się z pliku `CNAME`. Jeśli pole jest puste, wpisz ten adres i kliknij **Save**.

## Część 3. Adres wydarzenia.radomskolastminute.pl (DNS)

To robisz w panelu firmy, u której masz domenę radomskolastminute.pl (np. OVH, home.pl, nazwa.pl, Cloudflare). Jeśli „Kiedy wywóz?” działa już na GitHub Pages, robisz to tak samo jak tam.

1. Otwórz ustawienia **DNS** domeny `radomskolastminute.pl`.
2. Dodaj nowy rekord:
   - Typ: **CNAME**
   - Nazwa / host: `wydarzenia`
   - Wartość / cel: `TWOJ-LOGIN.github.io.` (Twój login na GitHubie i kropka na końcu, jeśli panel jej wymaga)
   - TTL: domyślny
3. Zapisz. Zmiana działa zwykle po 15 minutach, czasem do 24 godzin.
4. Wróć do **Settings → Pages**. Gdy pojawi się zielony komunikat, że DNS jest poprawny, zaznacz **Enforce HTTPS**. Pole może być nieaktywne przez pierwsze kilkadziesiąt minut, bo GitHub w tym czasie wystawia certyfikat.
5. Otwórz https://wydarzenia.radomskolastminute.pl na telefonie i sprawdź, czy lista się wczytuje.

> Aplikację instalujesz na telefonie z menu przeglądarki: na Androidzie (Chrome) „Zainstaluj aplikację” albo przycisk „Zainstaluj” w nagłówku, na iPhonie (Safari) Udostępnij → „Do ekranu początkowego”.

---

## Część 4. Dodawanie i zmiana wydarzeń (co tydzień)

Wszystko edytujesz w jednym pliku `events.json`, bezpośrednio na GitHubie.

1. W repozytorium kliknij plik `events.json`, potem ikonę ołówka (**Edit this file**).
2. Skopiuj jeden z bloków `{ ... }` i wklej go pod ostatnim, **pamiętając o przecinku** między blokami.
3. Zmień pola według wzoru poniżej.
4. U góry pliku zmień `"updated"` na dzisiejszą datę.
5. Kliknij **Commit changes…**, a potem znowu **Commit changes**. Strona zaktualizuje się w ciągu 1–2 minut.

### Wzór wydarzenia

```json
{
  "id": "mdk-2027-02-09-jezioro-labedzie",
  "city": "radomsko",
  "title": "Jezioro Łabędzie – Królewski Balet Klasyczny",
  "date": "2027-02-09",
  "time": "19:00",
  "category": "teatr",
  "place": "Miejski Dom Kultury",
  "address": "ul. Brzeźnicka 5, Radomsko",
  "organizer": "MDK Radomsko",
  "price": "Bilety w kasie MDK",
  "description": "Krótki opis, 1–2 zdania, własnymi słowami.",
  "source": { "name": "MDK Radomsko", "url": "https://mdkradomsko.pl/..." }
}
```

| Pole | Co wpisać |
|---|---|
| `id` | Unikalna nazwa bez polskich znaków i spacji, np. `instytucja-data-nazwa`. Nie zmieniaj jej po publikacji, bo od niej zależą zapisane gwiazdki i przypomnienia. |
| `date` | Data w formacie `RRRR-MM-DD`. |
| `time` | Godzina `GG:MM` albo `null`, jeśli organizator jej nie podał. |
| `endDate` | Opcjonalnie, dla wystaw: data końca. Przy wystawie bez znanej daty otwarcia ustaw `"date": null`. Wystawa pokazuje się wtedy w sekcji „Trwa”. |
| `endTime` | Opcjonalnie: godzina końca. Bez niej kalendarz przyjmie 2 godziny. |
| `city` | Miasto: `radomsko`, `belchatow`, `piotrkow` albo `czestochowa`. Bez tego pola wydarzenie trafi do Radomska. |
| `category` | Jedna z: `koncert`, `teatr`, `wystawa`, `kino`, `sport`, `dzieci`, `spotkanie`, `warsztaty`, `inne`. |
| `price` | Tekst, np. `"Wstęp wolny"`, albo `null`. Aplikacja wyświetli wtedy „sprawdź u organizatora”. |
| `source` | **Obowiązkowo**: link do ogłoszenia na oficjalnej stronie organizatora. |

**Godziny** wpisuj zawsze w czasie polskim. Aplikacja sama uwzględnia czas letni i zimowy.
**Minione wydarzenia** znikają same, ale raz w miesiącu warto je usunąć z pliku, żeby był krótszy.

### Czy plik jest poprawny?
Jeśli po zmianie lista na stronie jest pusta i widać komunikat „Nie udało się wczytać wydarzeń”, w pliku jest błąd składni. Najczęściej to brakujący przecinek między `}` a `{` albo przecinek po ostatnim bloku. Wklej zawartość pliku do https://jsonlint.com: pokaże numer błędnej linii.

### Skąd brać wydarzenia (oficjalne strony)

**Radomsko**
- MDK Radomsko, kalendarz na stronie głównej: https://mdkradomsko.pl/
- MOSiR Radomsko: https://mosir-radomsko.pl/aktualnosci
- Muzeum Regionalne: https://muzeum.radomsko.pl/aktualnosci/
- Miejska Biblioteka Publiczna: http://www.mbp-radomsko.pl/
- Starostwo Powiatowe, kategoria Kultura: https://www.radomszczanski.pl/aktualnosci-22-kultura.html

**Bełchatów**
- MCK Bełchatów: https://www.mckbelchatow.pl/wydarzenia/wydarzenia_2026
- Województwo Łódzkie, miesięczne zestawienia wydarzeń: https://lodzkie.travel/

**Piotrków Trybunalski**
- Miejski kalendarz imprez (MOK, OSiR, Muzeum, Mediateka): https://karta.piotrkow.pl/kalendarz-imprez
- Biblioteka i Kino PIKSEL: https://biblioteka.piotrkow.pl/wydarzenia/

**Częstochowa**
- Filharmonia Częstochowska: https://www.filharmonia.com.pl/repertuar
- Teatr im. A. Mickiewicza: https://www.teatr-mickiewicza.pl/repertuar
- DMD Arena (hala miejska): https://hala-czestochowa.pl/kalendarz-imprez/
- Miasto: https://plus.czestochowa.pl/ i https://wczestochowie.pl/

Opisy pisz własnymi słowami, krótko, bez kopiowania całych akapitów z ogłoszeń.

---

## Część 5. Zmiana wyglądu lub kodu

- **Motywy i tło**: użytkownik wybiera je przyciskiem 🎨 Wygląd w nagłówku albo linkiem w stopce. Domyślny jest motyw Radosny (fiolet, róż i pomarańcz, jak na naklejkach). Inne motywy to Klasyczny, Scena MDK, Koncert nocą, Muzeum w ratuszu, Aquara, Świąteczny jarmark, Biblioteka i Stadion. Tła: Jasne, Kremowe, Białe, Ciemne, Noc i Jak telefon. Wybór zapisuje się na urządzeniu. Nowy motyw dodasz, kopiując jeden blok `[data-theme="..."]` na początku `styles.css` i dopisując go do listy `THEMES` w `app.js`.
- **Kolory**: na początku pliku `styles.css` (`--accent` to kolor główny). Tam dopasujesz wygląd do „Kiedy wywóz?”.
- Po każdej zmianie w `app.js`, `styles.css` lub `index.html` zmień też wersję w pierwszej linii `sw.js`, np. `v1-2026-12-02` na `v2-2027-01-10`. Bez tego telefony z zainstalowaną aplikacją mogą przez jakiś czas pokazywać starą wersję. Przy zmianie samego `events.json` nie trzeba tego robić.
- **Podgląd na innej dacie** (do testów): dopisz do adresu `?dzis=2026-12-05`.

## Pliki

| Plik | Do czego służy |
|---|---|
| `index.html` | Szkielet strony i trzy zakładki |
| `styles.css` | Wygląd (jasny i ciemny motyw) |
| `app.js` | Logika: filtry, zapisane, pliki .ics, formularz |
| `events.json` | **Lista wydarzeń: ten plik edytujesz najczęściej** |
| `sw.js` | Działanie offline |
| `manifest.webmanifest`, ikony `*.png` / `*.svg` | Instalacja na telefonie i ikony |
| `CNAME` | Adres wydarzenia.radomskolastminute.pl dla GitHub Pages |
| `status-wydarzenia.jpg`, `post-wydarzenia.jpg`, `qr-aplikacja.png` | Grafiki do udostępniania (status, post, kod QR) |
| `kawa-qr.png` | Kod QR do „Postaw kawę” (buycoffee.to) |
| `KONTEKST-PROJEKTU.md` | Ustalenia i historia projektu – dla AI i na przyszłość |
| `.nojekyll` | Mówi GitHubowi, żeby niczego nie przetwarzał |

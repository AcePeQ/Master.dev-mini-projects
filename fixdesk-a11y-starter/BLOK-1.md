# Blok 1 — semantyka i czytnik ekranu

## Sytuacja

Przejmujesz działający panel zgłoszeń serwisowych. Obsługa myszą wygląda poprawnie, ale semantyka i nazwy kontrolek są niespójne. Popraw HTML tak, aby użytkownik czytnika mógł rozpoznać strukturę i funkcje interfejsu.

Najpierw sprawdź nazwy i role w drzewie dostępności DevTools. W Chrome zaznacz element w Elements i znajdź panel Accessibility. Potem porównaj wynik z rzeczywistym czytnikiem ekranu; instrukcja dla Windows jest w CZYTNIK.md.

## Sześć obszarów do naprawy

1. **Główna treść i nagłówki.** Strona powinna mieć semantyczny obszar główny i główny nagłówek. Tytuł listy zgłoszeń ma być nagłówkiem sekcji, a tytuły kart jego podsekcjami. Dobierz także znacznik tytułu okna formularza. Zachowaj klasy, identyfikatory i wygląd.

2. **Dwa wyzwalacze akcji.** Sprawdź „Nowe zgłoszenie”: obecnie udaje przycisk. Wykorzystaj natywny element zamiast dopisywania obsługi Enter i Spacji do diva. Sprawdź również nazwę przycisku „Zastosuj filtry” i usuń niepotrzebne nadpisania widocznego tekstu. Klawiaturą ma dać się otworzyć formularz i uruchomić filtrowanie.

3. **Etykiety pól.** Napraw powiązania widocznych etykiet z wyborem statusu oraz polami w formularzu zgłoszenia. Sam tekst obok kontrolki nie musi być jej etykietą. Kliknięcie etykiety powinno aktywować właściwą kontrolkę. Zachowaj potrzebny opis adresu e-mail; sprawdź, czym różni się nazwa od opisu.

4. **Przycisk z samą ikoną.** Przycisk × w oknie ma otrzymać zrozumiałą nazwę dostępną dla czytnika. Ikona pozostaje widoczna, a jej dekoracyjny znak nie musi być osobno odczytywany.

5. **Dwa obrazy o różnych funkcjach.** Symbol w nagłówku jest obok pełnej nazwy FixDesk. Ilustracja drukarki przekazuje kod błędu, którego nie zapisano w opisie karty. Dobierz alt osobno dla każdego przypadku. Nie zmieniaj treści grafik ani nie usuwaj ich, żeby ukryć problem.

6. **Treść tylko dla czytnika.** Etykieta wyszukiwarki zawiera dodatkowy tekst .visually-hidden. Ma być pomijany wizualnie, ale dostępny przy odczytywaniu nazwy pola. Obecne display: none tego nie zapewnia. Popraw klasę tak, aby nie zajmowała widocznego miejsca i nie powodowała poziomego przewijania.

## Sprawdzenie

- W drzewie dostępności sprawdź rolę i nazwę obu przycisków oraz pola wyszukiwania.
- Kliknij etykietę każdej naprawianej kontrolki.
- Przejdź po nagłówkach czytnikiem. Sprawdź główny tytuł, sekcję i karty.
- Posłuchaj nazw kontrolek, przycisku zamknięcia oraz informacji z grafiki drukarki. Symbol marki nie powinien powtarzać obok tekstu nazwy FixDesk.
- Po zmianie znacznika „Nowe zgłoszenie” sprawdź Enter i Spację. Sposób obsługi samego modala dopracujesz w bloku 2.

Wyślij zmienione fragmenty index.html, klasę .visually-hidden oraz krótką obserwację z testu. Nie musisz wysyłać całego projektu.

Kończymy na sześciu obszarach. Nie przebudowujesz panelu ani nie piszesz od nowa jego logiki.

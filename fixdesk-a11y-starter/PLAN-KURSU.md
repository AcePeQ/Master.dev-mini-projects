# Pozostały zakres tego projektu

## Blok 2 — klawiatura i fokus

Wykorzystamy przygotowane funkcje modala oraz opakowanie #page-shell. Okno #ticket-modal znajduje się poza tym opakowaniem.

- Przy otwarciu zapamiętaj element wywołujący i przenieś fokus do odpowiedniego elementu okna.
- Podczas otwarcia tło ma być nieaktywne także dla klawiatury. Przyda się właściwość inert opakowania strony.
- Usuń dodatnie tabindex z pól. Zachowaj naturalną kolejność DOM.
- Obsłuż Escape oraz cykl Tab i Shift+Tab w oknie. Aktualna lista elementów focusowalnych ma odpowiadać formularzowi.
- Przy zamknięciu przywróć interakcję z tłem oraz fokus na przycisku otwierającym, o ile nadal istnieje.
- Sprawdź anulowanie, przycisk ×, Escape oraz poprawne wysłanie lokalnego formularza.

W tym ćwiczeniu naprawiamy istniejący niestandardowy modal, żeby przećwiczyć cały mechanizm. Przy wyborze rozwiązania do nowej aplikacji omówimy także natywny dialog i showModal(), które zapewniają część tych zachowań.

## Blok 3 — komunikaty, kontrast i audyt

- Przygotuj #notification do ogłaszania zmian bez przenoszenia do niego fokusu. Gotowa funkcja announce już aktualizuje jego tekst po filtrowaniu, dodaniu i zmianie statusu.
- Sprawdź, które komunikaty wymagają spokojnego ogłoszenia, a kiedy uzasadnione byłoby przerwanie bieżącego odczytu. Nie oznaczaj wszystkich aktualizacji jako alarmu.
- Zmierz i popraw kontrast jasnego tekstu pomocniczego, zachowując wygląd panelu. Dla zwykłego tekstu przyjmujemy minimum 4.5:1; dla dużego tekstu 3:1 według definicji WCAG.
- Zachowaj tekstowe oznaczenie statusu, aby kolor nie był jedynym nośnikiem informacji.
- Uruchom Lighthouse lub axe i popraw wykryte problemy. Wynik narzędzia uzupełnij testem klawiatury, czytnika, powiększenia i wszystkich stanów okna.

Po tych trzech blokach kończymy projekt i powtórkę Website Accessibility, v3. Nie dodajemy nowych modułów biznesowych.

## Źródła

- [Pełny zakres kursu](https://master.dev/courses/accessibility-v3/)
- [WAI: modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WAI: wymagania kontrastu tekstu](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [WAI: możliwości i ograniczenia narzędzi](https://www.w3.org/WAI/test-evaluate/tools/selecting/)

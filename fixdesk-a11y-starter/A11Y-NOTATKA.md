# Dostępność — przypomnienie do pierwszego bloku

## Rola, nazwa, opis i zachowanie

Rola mówi, czym jest element. Nazwa pozwala rozpoznać jego cel, a opis dodaje informacje pomocnicze. Widoczny tekst przycisku zwykle wystarcza jako jego nazwa. aria-label może go nadpisać, więc dodawanie tego atrybutu do każdego przycisku bywa szkodliwe.

ARIA opisuje semantykę. Role=button nie dopisuje automatycznie obsługi Enter, Spacji ani całej funkcjonalności natywnego przycisku. Gdy HTML ma właściwy element, zacznij od niego.

Label powiązany przez for i id nazywa kontrolkę. Placeholder nie zastępuje stałej, widocznej etykiety. Aria-describedby wskazuje dodatkowy opis; nie musi powtarzać nazwy.

## Obrazy i ukrywanie

Alt dobierasz według funkcji obrazu w danym miejscu. Obraz informacyjny przekazuje informację potrzebną do zrozumienia treści. Dekoracyjny lub powtarzający sąsiedni tekst zwykle otrzymuje pusty alt. Brak atrybutu i pusty alt nie są równoważne.

Display: none usuwa element z wizualnego układu i zwykle z drzewa dostępności. Klasa visually-hidden ma ukrywać treść wizualnie, zachowując jej dostępność. Jawne odwołania ARIA do ukrytych elementów mają dodatkowe reguły — nie traktuj samej niewidoczności jako pewnego sposobu usunięcia nazwy lub opisu.

## Fokus modala

Po otwarciu fokus trafia do odpowiedniego elementu w oknie. Podczas obsługi pozostaje w nim, a tło jest nieaktywne. Po zamknięciu zwykle wraca na element wywołujący. Wyjątkiem jest np. usunięcie tego elementu lub przebieg zadania, który uzasadnia inny logiczny cel.

Nie każdy element czytany przez czytnik musi być dostępny klawiszem Tab. Czytniki mają również nawigację po nagłówkach, regionach i zwykłej treści.

## Dokumentacja

- [WAI: etykiety formularzy](https://www.w3.org/WAI/tutorials/forms/labels/)
- [WAI: dobór alt](https://www.w3.org/WAI/tutorials/images/decision-tree/)
- [WAI: przyciski](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
- [WAI: okna modalne](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

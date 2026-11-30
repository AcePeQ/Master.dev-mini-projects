# FixDesk — starter dostępności

Otwórz index.html przez Live Server. To statyczny projekt: nie wymaga API, Node ani instalowania paczek. Działa również po zwykłym otwarciu pliku; do późniejszego audytu wygodniejszy będzie lokalny adres HTTP.

Panel potrafi filtrować zgłoszenia, zmieniać ich status i dodawać nowe przez formularz w oknie. Dane są lokalne i wracają do stanu początkowego po odświeżeniu.

Celowo pozostawiono usterki dostępności. Nie traktuj startera jako wzorca gotowej dostępnej aplikacji.

## Jeden panel, trzy bloki

1. **Semantyka i nazwy:** index.html oraz klasa .visually-hidden w style.css. Zacznij od BLOK-1.md.
2. **Klawiatura i fokus:** funkcje openModal, closeModal i handleModalKeydown w app.js, kolejność fokusu oraz zachowanie tła.
3. **Komunikaty i audyt:** region aktualizacji #notification, kontrast i końcowy test ręczny oraz automatyczny.

Zakres bloków 2–3 jest opisany w PLAN-KURSU.md. W pierwszym bloku nie musisz jeszcze rozwiązywać zarządzania fokusem ani kontrastu.

Zachowaj identyfikatory, klasy i data-action używane przez JS. Możesz zmieniać znaczniki HTML i atrybuty dostępności. Gotowy CSS opiera się na klasach, więc zmiana np. p na h1 lub div na button nie wymaga przebudowy wyglądu.

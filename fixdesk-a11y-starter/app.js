// Działanie panelu jest gotowe. Blok 2 uzupełnisz w funkcjach otwierania,
// zamykania oraz obsługi klawiatury modala. Blok 1 dotyczy głównie HTML.
const pageShell = document.querySelector("#page-shell");
const modal = document.querySelector("#ticket-modal");
const requestForm = document.querySelector("#request-form");
const filtersForm = document.querySelector("#filters-form");
const ticketList = document.querySelector("#ticket-list");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const notification = document.querySelector("#notification");
let nextTicketId = 103;
let modalTrigger = null;

function announce(message) {
  notification.textContent = message;
}

function applyFilters(announceResult = false) {
  const { search, status } = Object.fromEntries(new FormData(filtersForm));
  const query = search.trim().toLowerCase();
  let visibleCount = 0;
  for (const ticket of ticketList.querySelectorAll("[data-ticket]")) {
    const title = ticket.querySelector(".ticket-title").textContent.toLowerCase();
    const matchesQuery = !query || title.includes(query) || ticket.dataset.id.includes(query);
    const matchesStatus = status === "all" || ticket.dataset.status === status;
    ticket.hidden = !(matchesQuery && matchesStatus);
    if (!ticket.hidden) visibleCount++;
  }
  resultsCount.textContent = `Liczba zgłoszeń: ${visibleCount}`;
  emptyState.hidden = visibleCount !== 0;
  if (announceResult) announce(`Wyszukiwanie zakończone. Liczba znalezionych zgłoszeń: ${visibleCount}.`);
}

function openModal(trigger) {
  modal.hidden = false;
  document.body.classList.add("has-modal");
  // TODO blok 2: zapamiętaj wywołujący element, zadbaj o tło i fokus.
  modalTrigger = trigger;
  pageShell.inert = true;

  requestForm.querySelector("#request-title").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("has-modal");
  // TODO blok 2: przywróć interakcję z tłem i odpowiedni fokus.
  pageShell.inert = false;
  modalTrigger.focus();
  modalTrigger = null;
}

function handleModalKeydown(event) {
  if (modal.hidden) return;
  // TODO blok 2: Escape oraz Tab / Shift+Tab w otwartym modalu.
  if (event.key === "Escape") {
    closeModal();
  }

  if (event.key === "Tab") {
    const modalEl = document.querySelector("#ticket-modal");
    const activeFocusableEl = document.activeElement;
    const keyboardfocusableElements = [
      ...modalEl.querySelectorAll(
        'a, button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
      )].filter(el => !el.hasAttribute("disabled"));

    console.log(keyboardfocusableElements)

    if (event.shiftKey) {
      if (activeFocusableEl === keyboardfocusableElements[0]) {
        event.preventDefault();
        keyboardfocusableElements[keyboardfocusableElements.length - 1].focus();
      }
    } else {
      if (activeFocusableEl === keyboardfocusableElements[keyboardfocusableElements.length - 1]) {
        event.preventDefault();
        keyboardfocusableElements[0].focus();
      }
    }
  }
}

function addTicket({ title, description }) {
  const id = nextTicketId++;
  const fragment = document.querySelector("#ticket-template").content.cloneNode(true);
  const card = fragment.querySelector("[data-ticket]");
  card.dataset.id = String(id);
  card.dataset.status = "open";
  const heading = fragment.querySelector("[data-field='title']");
  heading.id = `ticket-${id}-title`;
  heading.textContent = title;
  fragment.querySelector("article").setAttribute("aria-labelledby", heading.id);
  fragment.querySelector("[data-field='id']").textContent = `#${id}`;
  fragment.querySelector("[data-field='description']").textContent = description || "Brak dodatkowego opisu.";
  fragment.querySelector("[data-action='toggle-status']").textContent = `Zamknij zgłoszenie #${id}`;
  ticketList.prepend(fragment);
}

filtersForm.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters(true);
});

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  addTicket({ title: data.title.trim(), description: data.description.trim() });
  requestForm.reset();
  closeModal();
  applyFilters();
  announce("Dodano nowe zgłoszenie.");
});

document.addEventListener("click", (event) => {
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  if (action === "open-modal") openModal(actionEl);
  if (action === "close-modal") closeModal();
  if (action === "toggle-status") {
    const card = actionEl.closest("[data-ticket]");
    card.dataset.status = card.dataset.status === "open" ? "closed" : "open";
    const isClosed = card.dataset.status === "closed";
    card.querySelector("[data-field='status']").textContent = isClosed ? "Zamknięte" : "Otwarte";
    actionEl.textContent = `${isClosed ? "Otwórz ponownie" : "Zamknij"} zgłoszenie #${card.dataset.id}`;
    applyFilters();
    announce(`Zgłoszenie #${card.dataset.id}: ${isClosed ? "zamknięte" : "otwarte"}.`);
  }
});
document.addEventListener("keydown", handleModalKeydown);
applyFilters();

class TicketSystem {
  constructor() {
    this.tickets = [];
  }

  addTicket(ticket) {
    if (!(ticket instanceof Ticket)) return false;
    if (this.tickets.find(ticketItem => ticketItem.id === ticket.id)) return false;

    this.tickets.push(ticket);
    return true;
  }

  findTicketById(id) {
    const ticket = this.tickets.find(ticket => ticket.id === id);
    return ticket ? ticket : false;
  }

  getSummary() {

  }
}

class Ticket {
  constructor(id, title, description, person, priority) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.person = person;
    this.priority = priority;
    this.status = "new";
    this.technician = null;
  }

  setTechnician(technician) {
    this.technician = technician;
    return true;
  }

  changePriority(priority) {
    if (this.status === "resolved") return false;
    this.priority = priority;
    return true;
  }

  changeStatus() {
    if ((this.status === "new" && !this.technician) || this.status === "resolved") return false;

    if (this.status === "new") {
      this.status = "in_progress";
    } else if (this.status === "in_progress") {
      this.status = "resolved";
    }

    return true;
  }
}


class IncidentTicket extends Ticket {
  static #availablePriorities = ["low", "medium", "high", "critical"];

  constructor(id, title, description, person, priority) {
    if (!IncidentTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    super(id, title, description, person, priority)
  }

  changePriority(priority) {
    if (!IncidentTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    return super.changePriority(priority);
  }
}

class RequestTicket extends Ticket {
  static #availablePriorities = ["low", "medium", "high"];

  constructor(id, title, description, person, priority) {
    if (!RequestTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    super(id, title, description, person, priority)
  }

  changePriority(priority) {
    if (!RequestTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    return super.changePriority(priority);
  }
}


const incident = new IncidentTicket("001", "Test", "Test", "TestPerson", "low");
const request = new RequestTicket("002", "Test", "Test", "TestPerson", "medium");



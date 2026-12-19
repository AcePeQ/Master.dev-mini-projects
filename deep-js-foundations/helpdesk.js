class TicketSystem {
  static #priorityEnum = {
    "critical": 4,
    "high": 3,
    "medium": 2,
    "low": 1,
  }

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

  getTicketsByStatus(status) {
    return this.tickets.filter(ticket => ticket.status === status);
  }

  getTicketsByTechnician(technicianName) {
    return this.tickets.filter(ticket => ticket.technician === technicianName);
  }

  getSortedTicketsByPriority() {
    const unresolvedTickets = this.tickets.filter(ticket => ticket.status !== "resolved");

    return unresolvedTickets.sort((a, b) => {
      const ticket1PriorityNumber = TicketSystem.#priorityEnum[a.priority];
      const ticket2PriorityNumber = TicketSystem.#priorityEnum[b.priority];

      return ticket2PriorityNumber - ticket1PriorityNumber;
    })
  }

  getStatusStats() {
    return this.tickets.reduce((acc, ticket) => {
      acc[ticket.status] += 1;
      return acc;
    }, {
      "new": 0,
      "in_progress": 0,
      "resolved": 0
    })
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

  getSummary(type, typeDetails) {
    return `
        ${this.id}: ${this.title}
        ${this.status.replace("_", " ")}, ${this.priority}
        ${type}: ${typeDetails}
        Person who sent a ticket: ${this.person}
        Technician who was assigned for the ticket: ${this.technician ?? "Unassigned"}
        Details: ${this.description}
      `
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

  constructor(id, title, description, person, priority, system) {
    if (!IncidentTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    super(id, title, description, person, priority)
    this.affectedSystem = system;
  }

  changePriority(priority) {
    if (!IncidentTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    return super.changePriority(priority);
  }

  getSummary() {
    return super.getSummary("Incident", this.affectedSystem)
  }
}

class RequestTicket extends Ticket {
  static #availablePriorities = ["low", "medium", "high"];

  constructor(id, title, description, person, priority, type) {
    if (!RequestTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    super(id, title, description, person, priority)
    this.serviceType = type;
  }

  getSummary() {
    return super.getSummary("Request", this.serviceType)
  }

  changePriority(priority) {
    if (!RequestTicket.#availablePriorities.includes(priority)) throw new Error("Invalid priority!");

    return super.changePriority(priority);
  }
}

const ticketSystem = new TicketSystem();
const incident = new IncidentTicket("001", "Test", "Test", "TestPerson", "low", "Email");
const request = new RequestTicket("002", "Test", "Test", "TestPerson", "medium", "Account creation");

ticketSystem.addTicket(incident);
ticketSystem.addTicket(request);


console.assert(incident.id === "001", true)
console.assert(incident.description === "Test", true)
console.assert(incident.title === "Test", true)
console.assert(incident.person === "TestPerson", true)
console.assert(incident.priority === "low", true)

console.assert(ticketSystem.findTicketById("001") === incident, true);
console.assert(ticketSystem.findTicketById("004") === false, true);

console.assert(incident.changePriority("critical") === true, "Change priority to critical");
console.assert(request.changePriority("low") === true, "Change priority to low");

console.assert(ticketSystem.addTicket(new IncidentTicket("001", "Test", "Test", "TestPerson", "low")) === false, "Add new Incident Ticket with ID 001");
console.assert(ticketSystem.addTicket(new RequestTicket("001", "Test", "Test", "TestPerson", "low")) === false, "Add new Request ticket with id001");

console.log(ticketSystem.tickets);

console.assert(incident.changeStatus() === false, "status new")
console.assert(incident.changeStatus() === false, "status in progress")

incident.setTechnician("Jarek");
console.assert(incident.technician === "Jarek");

console.assert(incident.changeStatus() === true, "status new")
console.assert(incident.status === "in_progress");
console.assert(incident.changeStatus() === true, "status in progress")
console.assert(incident.status === "resolved");
console.assert(incident.changeStatus() === false, "status resolved")
console.assert(incident.changeStatus() === false, "status resolved")

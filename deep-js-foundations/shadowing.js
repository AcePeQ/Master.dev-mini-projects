const ticketBase = {
  describe() {
    return `${this.id}: ${this.subject}`;
  },
};

const urgentTicket = Object.create(ticketBase);

urgentTicket.describe = function () {
  return `[PILNE] ${urgentTicket.__proto__.describe.call(this)}`;
};

const ticket = Object.create(urgentTicket);
ticket.id = "S-42";
ticket.subject = "Awaria drukarki";

console.log(ticket.describe());
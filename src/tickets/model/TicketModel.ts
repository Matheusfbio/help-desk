type Ticket = {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  status: "OPEN" | "ANSWERED";
};

class TicketModel {
  private tickets: Ticket[] = [];

  createTicket(title: string, description: string, ownerId: string): Ticket {
    const newTicket: Ticket = {
      id: crypto.randomUUID(),
      title,
      description,
      ownerId,
      status: "OPEN",
    };
    this.tickets.push(newTicket);
    return newTicket;
  }

  getTicketById(id: string): Ticket | undefined {
    return this.tickets.find((ticket) => ticket.id === id);
  }

  updateTicketStatus(
    id: string,
    status: "OPEN" | "ANSWERED",
  ): Ticket | undefined {
    const ticket = this.getTicketById(id);
    if (ticket) {
      ticket.status = status;
    }
    return ticket;
  }

  getTicketsByOwner(ownerId: string): Ticket[] {
    return this.tickets.filter((ticket) => ticket.ownerId === ownerId);
  }
}

export default TicketModel;

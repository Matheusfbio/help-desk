"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class TicketModel {
    tickets = [];
    createTicket(title, description, ownerId) {
        const newTicket = {
            id: crypto.randomUUID(),
            title,
            description,
            ownerId,
            status: "OPEN",
        };
        this.tickets.push(newTicket);
        return newTicket;
    }
    getTicketById(id) {
        return this.tickets.find((ticket) => ticket.id === id);
    }
    updateTicketStatus(id, status) {
        const ticket = this.getTicketById(id);
        if (ticket) {
            ticket.status = status;
        }
        return ticket;
    }
    getTicketsByOwner(ownerId) {
        return this.tickets.filter((ticket) => ticket.ownerId === ownerId);
    }
}
exports.default = TicketModel;
//# sourceMappingURL=TicketModel.js.map
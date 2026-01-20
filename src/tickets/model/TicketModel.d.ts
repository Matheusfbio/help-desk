type Ticket = {
    id: string;
    title: string;
    description: string;
    ownerId: string;
    status: "OPEN" | "ANSWERED";
};
declare class TicketModel {
    private tickets;
    createTicket(title: string, description: string, ownerId: string): Ticket;
    getTicketById(id: string): Ticket | undefined;
    updateTicketStatus(id: string, status: "OPEN" | "ANSWERED"): Ticket | undefined;
    getTicketsByOwner(ownerId: string): Ticket[];
}
export default TicketModel;
//# sourceMappingURL=TicketModel.d.ts.map
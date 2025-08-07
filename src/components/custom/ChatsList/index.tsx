
import { TicketsListHeader } from "./TicketsListHeader";
import { TicketItem } from "./TicketItem";
import { useUnit } from "effector-react";
import { $paginatedTickets } from "../../../model";

export const ChatsList = () => {
  const [tickets] = useUnit([$paginatedTickets]);

  if (!tickets.length) return <h2>Empty list...</h2>;

  return (
    <div style={{ borderColor: "#919191" }} className="border rounded-xl w-full">
      <TicketsListHeader />
      <ul className="flex flex-col w-full">
        {tickets.map((ticket) => (
          <TicketItem ticket={ticket} key={ticket.id} />
        ))}
      </ul>
    </div>
  );
};

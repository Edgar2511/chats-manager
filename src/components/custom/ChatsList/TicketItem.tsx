import { LIST_ITEMS } from "../../../constants";

import { type Ticket } from "../../../types";
import { generateFormattedDateParts } from "../../../utils";
import { AppButton } from "../Button";

import { Badge } from "../../ui/badge";
import { Ellipsis, MessageSquare } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../../ui/select";

interface TicketItemProps {
  ticket: Ticket;
}

const badgeTypes = {
  open: "success",
  pending: "warn",
  closed: "default",
  answered: "info",
  waiting_for_reply: "error",
} as const;

export const TicketItem = (props: TicketItemProps) => {
  const { ticket } = props;
  const { datePart, timePart } = generateFormattedDateParts(ticket.date);

  const options = ["Refund", "Hand over ticker", "Close ticket"];

  return (
    <li
      key={ticket.id}
      className={`w-full h-[80px] flex items-center border-t`}
      style={{ borderColor: "rgb(145, 145, 145)" }}
    >
      <div className={`pl-[35px] ${LIST_ITEMS.title.widthClass}`}>
        <span className="text-[#49454F] font-medium text-[16px] line-clamp-2">
          {ticket.title}
        </span>
      </div>
      <div className={`pl-[35px] ${LIST_ITEMS.theme.widthClass}`}>
        <span className="text-[#49454F] font-medium text-[16px] line-clamp-2 capitalize">
          {ticket.theme}
        </span>
      </div>
      <div className={`pl-[35px] ${LIST_ITEMS.date.widthClass}`}>
        <span className="text-[#000000] font-medium text-[16px]">
          {datePart} <span className="text-[#8B8B8B]">{timePart}</span>
        </span>
      </div>
      <div className={`pl-[35px] ${LIST_ITEMS.author.widthClass}`}>
        <span className="text-[#49454F] font-medium text-[16px] line-clamp-2 capitalize">
          {ticket.author}
        </span>
      </div>
      <div className={`pl-[35px] ${LIST_ITEMS.message.widthClass}`}>
        <span className="text-[#49454F] font-medium text-[16px] line-clamp-2 capitalize">
          {ticket.message}
        </span>
      </div>
      <div className={`pl-[35px] ${LIST_ITEMS.status.widthClass}`}>
        <div className="flex flex-row items-center justify-between w-full pr-4">
          <Badge variant={badgeTypes[ticket.status]} className="capitalize">
            {ticket.status.split("_").join(" ")}
          </Badge>
          <div className="flex flex-row gap-5 items-center">
            <AppButton className="w-[38px] h-[38px]">
              <MessageSquare />
            </AppButton>
            <Select>
              <SelectTrigger className="w-fit border-none shadow-none">
                <Ellipsis />
              </SelectTrigger>
              <SelectContent>
                {options.map((field) => (
                  <SelectItem value={field} key={field}>
                    {field}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </li>
  );
};

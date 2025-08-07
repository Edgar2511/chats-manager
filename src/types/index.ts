export const SORTING_FIELDS = {
  DATE: "date",
  TITLE: "title",
  THEME: "theme",
} as const;

export type TimeFilter = "today" | "week" | "month" | "all_time";

export type TicketStatus =
  | "open"
  | "pending"
  | "answered"
  | "closed"
  | "waiting_for_reply";

export type TicketTheme =
  | "refund"
  | "partnership"
  | "technical"
  | "billing"
  | "general";

export interface Ticket {
  id: string;
  title: string;
  theme: TicketTheme;
  date: string;
  author: string;
  message: string;
  status: TicketStatus;
  unreadMessages?: number;
  priority?: number;
}

export interface TicketStats {
  total: number;
  open: number;
  pending: number;
  answered: number;
  closed: number;
  refundRate: number;
}

export type SORTING_FIELD =
  (typeof SORTING_FIELDS)[keyof typeof SORTING_FIELDS];

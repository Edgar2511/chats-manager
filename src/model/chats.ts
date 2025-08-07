import { createEvent, createStore, sample, combine } from "effector";
import { SORTING_FIELDS, type Ticket, type TicketStatus, type SORTING_FIELD, type TicketStats, type TimeFilter } from "../types";

// --- Helpers ---
const generateMockTickets = (): Ticket[] => {
  const themes: Ticket['theme'][] = ['refund', 'partnership', 'technical', 'billing', 'general'];
  const statuses: TicketStatus[] = ['open', 'pending', 'answered', 'closed', 'waiting_for_reply'];
  const authors = ['Username#1', 'Username#2', 'Username#3', 'Username#4', 'Username#5'];
  
  return Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;
    const randomOffset = Math.floor(Math.random() * 1000000000);
    const randomDate = new Date(Date.now() - randomOffset);
    const formattedDate = `${randomDate.getDate().toString().padStart(2, '0')}.${(randomDate.getMonth() + 1).toString().padStart(2, '0')}.${randomDate.getFullYear()} ${randomDate.getHours().toString().padStart(2, '0')}:${randomDate.getMinutes().toString().padStart(2, '0')}`;
    
    return {
      id: id.toString(),
      title: `Ticket#${id} longer name`,
      theme: themes[Math.floor(Math.random() * themes.length)],
      date: formattedDate,
      author: authors[Math.floor(Math.random() * authors.length)],
      message: 'First message of this ticket. It\'s purpose is to state the problem.',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      unreadMessages: Math.random() > 0.7 ? Math.floor(Math.random() * 5) + 1 : undefined,
      priority: Math.floor(Math.random() * 10) + 1
    };
  });
};

// --- Events ---
export const setActiveStatus = createEvent<TicketStatus | 'all'>();
export const setChatsSortBy = createEvent<SORTING_FIELD>();
export const setChatsPage = createEvent<number>();
export const setChatsItemsPerPage = createEvent<number>();
export const setTimeFilter = createEvent<TimeFilter>();

// --- Stores ---
export const $activeStatus = createStore<TicketStatus | 'all'>('all')
  .on(setActiveStatus, (_, status) => status);

export const $chatsSortBy = createStore<SORTING_FIELD>(SORTING_FIELDS.DATE)
  .on(setChatsSortBy, (_, sort) => sort);

export const $chatsCurrentPage = createStore(1)
  .on(setChatsPage, (_, page) => page);

export const $chatsItemsPerPage = createStore(10)
  .on(setChatsItemsPerPage, (_, val) => val);

export const $timeFilter = createStore<TimeFilter>('today')
  .on(setTimeFilter, (_, filter) => filter);

// Reset page to 1 when filters change
sample({
  clock: [setActiveStatus, setChatsSortBy, setChatsItemsPerPage],
  fn: () => 1,
  target: setChatsPage,
});

// --- Tickets Data ---
export const $tickets = createStore<Ticket[]>(generateMockTickets());

// --- Derived Stores ---
export const $filteredTickets = combine(
  {
    tickets: $tickets,
    activeStatus: $activeStatus,
    sortBy: $chatsSortBy,
  },
  ({ tickets, activeStatus, sortBy }) => {
    let result = [...tickets];

    // Filter by status
    if (activeStatus !== 'all') {
      result = result.filter(ticket => ticket.status === activeStatus);
    }

    // Sort tickets
    switch (sortBy) {
      case SORTING_FIELDS.DATE:
        result.sort((a, b) => {
          const dateA = new Date(a.date.split(' ')[0].split('.').reverse().join('-') + ' ' + a.date.split(' ')[1]);
          const dateB = new Date(b.date.split(' ')[0].split('.').reverse().join('-') + ' ' + b.date.split(' ')[1]);
          return dateB.getTime() - dateA.getTime();
        });
        break;
      case SORTING_FIELDS.TITLE:
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case SORTING_FIELDS.THEME:
        result.sort((a, b) => a.theme.localeCompare(b.theme));
        break;
      default:
        result.sort((a, b) => a.id.localeCompare(b.id));
    }

    return result;
  }
);

export const $paginatedTickets = combine(
  $filteredTickets,
  $chatsCurrentPage,
  $chatsItemsPerPage,
  (filtered, page, perPage) => {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    return filtered.slice(start, end);
  }
);

export const $chatsTotalPages = combine(
  $filteredTickets,
  $chatsItemsPerPage,
  (items, perPage) => Math.ceil(items.length / perPage)
);

// --- Stats for tabs ---
export const $ticketStats = combine($tickets, (tickets) => {
  const stats: TicketStats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    pending: tickets.filter(t => t.status === 'pending').length,
    answered: tickets.filter(t => t.status === 'answered').length,
    closed: tickets.filter(t => t.status === 'closed').length,
    refundRate: 15, // Mock value
  };
  
  return stats;
});

// --- Time-based stats ---
export const $currentStats = combine($timeFilter, (timeFilter) => {
  const mockStatsByTime: Record<TimeFilter, TicketStats> = {
    today: {
      total: 350,
      open: 33,
      pending: 45,
      answered: 67,
      closed: 95,
      refundRate: 24
    },
    week: {
      total: 1250,
      open: 89,
      pending: 123,
      answered: 234,
      closed: 456,
      refundRate: 18
    },
    month: {
      total: 5200,
      open: 234,
      pending: 456,
      answered: 789,
      closed: 1890,
      refundRate: 15
    },
    all_time: {
      total: 15600,
      open: 567,
      pending: 1234,
      answered: 2345,
      closed: 8900,
      refundRate: 12
    }
  };
  
  return mockStatsByTime[timeFilter];
});

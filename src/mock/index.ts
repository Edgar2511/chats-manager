import type { Ticket, TicketStats, TimeFilter } from "../types";

export const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Ticket#1 longer name',
    theme: 'refund',
    date: '12.12.2024 15:30',
    author: 'Username#1',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'waiting_for_reply',
    unreadMessages: 2,
    priority: 2
  },
  {
    id: '2',
    title: 'Ticket#2 longer name',
    theme: 'partnership',
    date: '12.12.2024 14:25',
    author: 'Username#2',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'open',
    priority: 4
  },
  {
    id: '3',
    title: 'Ticket#3 longer name',
    theme: 'refund',
    date: '12.12.2024 13:15',
    author: 'Username#3',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'open',
    priority: 5
  },
  {
    id: '4',
    title: 'Ticket#4 longer name',
    theme: 'partnership',
    date: '12.12.2024 12:45',
    author: 'Username#4',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'open',
    priority: 7
  },
  {
    id: '5',
    title: 'Ticket#5 longer name',
    theme: 'refund',
    date: '12.12.2024 11:30',
    author: 'Username#1',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'pending',
    priority: 7
  },
  {
    id: '6',
    title: 'Ticket#6 longer name',
    theme: 'partnership',
    date: '12.12.2024 10:20',
    author: 'Username#2',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'answered',
    priority: 10
  },
  {
    id: '7',
    title: 'Ticket#7 longer name',
    theme: 'refund',
    date: '12.12.2024 09:15',
    author: 'Username#3',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'closed',
    priority: 2
  },
  {
    id: '8',
    title: 'Ticket#8 longer name',
    theme: 'partnership',
    date: '12.12.2024 08:45',
    author: 'Username#4',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'closed',
    priority: 2
  },
  {
    id: '9',
    title: 'Ticket#9 longer name',
    theme: 'refund',
    date: '12.12.2024 07:30',
    author: 'Username#1',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'closed',
    priority: 2
  },
  {
    id: '10',
    title: 'Ticket#10 longer name',
    theme: 'partnership',
    date: '12.12.2024 06:20',
    author: 'Username#2',
    message: 'First message of this ticket. It\'s purpose is to state the problem.',
    status: 'closed',
    priority: 2
  }
]

export const mockStatsByTime: Record<TimeFilter, TicketStats> = {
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
}
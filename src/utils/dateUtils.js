import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';

export const getTodayStr = () => format(new Date(), 'yyyy-MM-dd');

export const getLast7Days = () => {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => format(subDays(today, 6 - i), 'yyyy-MM-dd'));
};

export const getLast30Days = () => {
  const today = new Date();
  return Array.from({ length: 30 }, (_, i) => format(subDays(today, 29 - i), 'yyyy-MM-dd'));
};

export const getCurrentWeek = () => {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 });
  const end = endOfWeek(new Date(), { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end }).map(d => format(d, 'yyyy-MM-dd'));
};

export const getPastDays = (numDays) => {
  const today = new Date();
  return Array.from({ length: numDays }, (_, i) => format(subDays(today, numDays - 1 - i), 'yyyy-MM-dd'));
};

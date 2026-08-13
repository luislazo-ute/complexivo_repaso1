export type ReservationEvent = {
  id: string;
  reservation_id: number;
  event_type: string;
  date?: string;
  note?: string;
  created_at?: string;
};
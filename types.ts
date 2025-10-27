
export interface DeliveryEntry {
  id: string;
  date: string; // YYYY-MM-DD format
  customer: string;
  contract: string;
  depth: number | null;
  pipeDia: number;
  qtyPipes: number;
  qtyTrucks: number;
  truckBy: string;
  notes: string;
}

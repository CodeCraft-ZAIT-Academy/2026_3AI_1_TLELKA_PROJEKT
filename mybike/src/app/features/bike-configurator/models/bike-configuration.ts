//export interface BikeConfiguration {}

/* @req P2 – model kompletnej konfigurácie bicykla */

export interface BikeConfiguration {
  id: string;
  name: string;
  createdAt: string;

  frameId: string | null;
  forkId: string | null;
  wheelId: string | null;
  tireId: string | null;
  brakeId: string | null;
  rotorId: string | null;
  drivetrainId: string | null;
  crankId: string | null;
  handlebarId: string | null;
  stemId: string | null;
  seatpostId: string | null;

  crankLength: number | null;
  chainringSize: 30 | 32 | 34 | 36 | null;
  crankType: 'round' | 'oval' | null;

  totalPrice: number;
  isCompleted: boolean;
}


export enum SoundType {
  CHAINSAW = 'CHAINSAW',
  GUNSHOT = 'GUNSHOT',
  BIRD_CALL = 'BIRD_CALL',
  RAIN = 'RAIN',
  WIND = 'WIND'
}

export interface Detection {
  id: string;
  type: SoundType;
  timestamp: Date;
  confidence: number;
  location: { x: number; y: number };
  intensity: number;
}

export interface ReportData {
  summary: string;
  threatLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  recommendations: string[];
}

/**
 * Contract: Orquestração e Periodização Dinâmica de Treinamento (HYROX Periodização)
 * Feature: 013-dynamic-periodization-login-approval
 */

export type PeriodInputMode = 'DATES' | 'DAYS' | 'WEEKS';
export type PeriodPreset = 'HYROX_26D' | 'CUSTOM';
export type PhaseKey = 'BASE' | 'OVERLOAD' | 'SPECIFIC' | 'TAPERING';

export type WorkoutCategory =
  | 'STRENGTH'
  | 'AEROBIC'
  | 'COMPROMISED'
  | 'ERG_CAPACITY'
  | 'SPEED'
  | 'SIMULATION'
  | 'REST'
  | 'RACE_DAY';

export interface PhaseWeights {
  base: number;      // padrão: 0.30
  overload: number;  // padrão: 0.30
  specific: number;  // padrão: 0.25
  tapering: number;  // padrão: 0.15
}

export interface PeriodConfig {
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD (inclusiva; dia alvo/competição)
  totalDays: number; // 7..365
  inputMode: PeriodInputMode;
  preset: PeriodPreset;
  phaseWeights: PhaseWeights;
  updatedAt: string; // ISO 8601
}

export interface PhaseTotals {
  sessionCount: number;
  activeDays: number;
  restDays: number;
  totalDurationMin: number;
  totalDistanceKm: number;
  totalPlannedSRPE: number;
  avgPlannedRPE: number;
}

export interface GeneratedPhase {
  id: 1 | 2 | 3 | 4;
  key: PhaseKey;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  dateRangeLabel: string;
  durationDays: number;
  targetPct: number;
  actualPct: number;
  volumeRel: number;
  intensitySpec: number;
  focus: string;
  color: string;
  totals: PhaseTotals;
}

export interface GeneratedWorkoutDay {
  dayNum: number;
  date: string;      // DD/MM
  isoDate: string;   // YYYY-MM-DD
  weekday: string;
  microcycle: 1 | 2 | 3 | 4;
  phaseKey: PhaseKey;
  type: string;
  category: WorkoutCategory;
  loadIndex: number;
  durationMin: number;
  plannedDistanceKm: number;
  plannedRPE: number;
  plannedSRPE: number;
  volumeDesc: string;
  targetZone: string;
  targetRPE: string;
  nutritionType: 'LOW' | 'MODERATE' | 'HIGH' | 'CARB_LOAD' | 'RACE_DAY';
  blocks: Array<{
    name: string;
    details: string;
    usesRW?: string[];
    overload?: number;
    strengthPrescriptions?: Array<{
      exId: string;
      name: string;
      defaultPct: number;
      sets: string;
      targetRIR: string;
    }>;
  }>;
  coachTip: string;
}

export interface PeriodizationMathAudit {
  isValid: boolean;
  totalDays: number;
  sumPhaseDays: number;
  daysDelta: number;
  totalSRPE: number;
  sumPhaseSRPE: number;
  sRpeDelta: number;
  totalDistanceKm: number;
  sumPhaseDistanceKm: number;
  distanceDelta: number;
  totalDurationMin: number;
  sumPhaseDurationMin: number;
  durationDelta: number;
  activeDays: number;
  restDays: number;
  enduranceRatioPct: number;
  taperingVolumeDropPct: number;
  errors: string[];
}

export interface DynamicPeriodizationResult {
  config: PeriodConfig;
  phases: GeneratedPhase[];
  workouts: GeneratedWorkoutDay[];
  audit: PeriodizationMathAudit;
}

export type CalculateInclusiveDaysFn = (startDateIso: string, endDateIso: string) => number;

export type AllocatePhaseDaysFn = (
  totalDays: number,
  weights?: PhaseWeights,
  preset?: PeriodPreset
) => Record<PhaseKey, number>;

export type GenerateDynamicPeriodizationFn = (
  config: PeriodConfig
) => DynamicPeriodizationResult;

export type ValidatePeriodizationMathFn = (
  result: Pick<DynamicPeriodizationResult, 'config' | 'phases' | 'workouts'>
) => PeriodizationMathAudit;

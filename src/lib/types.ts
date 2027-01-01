export type EstateRoomId =
  | 'private-estates'
  | 'luxury-hospitality'
  | 'private-catering'
  | 'post-construction'
  | 'bespoke-concierge';

export interface EstateRoomStage {
  readonly id: EstateRoomId;
  readonly index: string;      // np. "01", "02", "03"
  readonly levelLabel: string; // np. "LEVEL 01 · DINING & TERRACE"
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}

export type FormStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string };

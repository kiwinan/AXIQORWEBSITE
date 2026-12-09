/** Capability status. Never set RELEASED or VALIDATED without internal evidence. */
export type Status = 'RELEASED' | 'VALIDATED' | 'FORTHCOMING' | 'TBD';

export const statusLabel: Record<Status, string> = {
  RELEASED: 'Released',
  VALIDATED: 'Validated',
  FORTHCOMING: 'Forthcoming',
  TBD: 'Status: TBD',
};

export const statusMeaning: Record<Status, string> = {
  RELEASED: 'Generally available to customers.',
  VALIDATED: 'Built and independently or internally acceptance-tested; not yet generally available.',
  FORTHCOMING: 'On the roadmap. Not available today.',
  TBD: 'Status not yet confirmed. Do not rely on this capability until it is labelled.',
};

export type Bullet = { text: string; status?: Status };

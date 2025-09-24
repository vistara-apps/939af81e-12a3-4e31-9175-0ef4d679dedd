export const TASK_CATEGORIES = [
  'Development',
  'Design',
  'Marketing',
  'Research',
  'Content',
  'Testing',
  'Community',
  'Other'
] as const;

export const DIFFICULTY_LEVELS = [
  'Easy',
  'Medium', 
  'Hard'
] as const;

export const TASK_STATUS = [
  'Open',
  'Claimed',
  'Completed',
  'Failed'
] as const;

export const PAYOUT_STATUS = [
  'Pending',
  'Successful',
  'Failed'
] as const;

export const REPUTATION_THRESHOLDS = {
  NOVICE: 0,
  APPRENTICE: 100,
  SKILLED: 500,
  EXPERT: 1000,
  MASTER: 2500
} as const;

export const PLATFORM_FEE_PERCENTAGE = 5; // 5% platform fee

export interface Agent {
  agentId: string;
  walletAddress: string;
  reputationScore: number;
  registeredOn: string;
  displayName?: string;
  avatar?: string;
  completedTasks: number;
}

export interface Task {
  taskId: string;
  title: string;
  description: string;
  issuerId: string;
  issuerName: string;
  reward: string;
  rewardAmount: number;
  status: 'Open' | 'Claimed' | 'Completed' | 'Failed';
  claimedByAgentId?: string;
  createdAt: string;
  expiresAt: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
}

export interface Receipt {
  receiptId: string;
  taskId: string;
  agentId: string;
  signature: string;
  completionDetails: string;
  signedAt: string;
  payoutStatus: 'Pending' | 'Successful' | 'Failed';
  transactionHash?: string;
}

export interface TaskFilter {
  status?: Task['status'];
  category?: string;
  difficulty?: Task['difficulty'];
  minReward?: number;
  maxReward?: number;
}

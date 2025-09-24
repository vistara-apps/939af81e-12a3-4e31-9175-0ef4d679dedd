import { Agent, Task, Receipt } from './types';

export const mockAgents: Agent[] = [
  {
    agentId: 'agent_001',
    walletAddress: '0x1234567890123456789012345678901234567890',
    reputationScore: 1250,
    registeredOn: '2024-01-15T10:00:00Z',
    displayName: 'CryptoBuilder',
    avatar: '🛠️',
    completedTasks: 45
  },
  {
    agentId: 'agent_002',
    walletAddress: '0x2345678901234567890123456789012345678901',
    reputationScore: 850,
    registeredOn: '2024-02-01T14:30:00Z',
    displayName: 'DesignMaster',
    avatar: '🎨',
    completedTasks: 32
  }
];

export const mockTasks: Task[] = [
  {
    taskId: 'task_001',
    title: 'Build Smart Contract for NFT Marketplace',
    description: 'Create a secure smart contract for an NFT marketplace with minting, buying, and selling functionality. Must include proper access controls and gas optimization.',
    issuerId: 'issuer_001',
    issuerName: 'DeFi Protocol',
    reward: '0.5 ETH',
    rewardAmount: 500,
    status: 'Open',
    createdAt: '2024-12-20T10:00:00Z',
    expiresAt: '2024-12-27T10:00:00Z',
    category: 'Development',
    difficulty: 'Hard',
    estimatedTime: '3-5 days'
  },
  {
    taskId: 'task_002',
    title: 'Design Landing Page for DeFi App',
    description: 'Create a modern, responsive landing page design for a new DeFi application. Should include hero section, features, and call-to-action areas.',
    issuerId: 'issuer_002',
    issuerName: 'Web3 Startup',
    reward: '0.2 ETH',
    rewardAmount: 200,
    status: 'Open',
    createdAt: '2024-12-20T12:00:00Z',
    expiresAt: '2024-12-25T12:00:00Z',
    category: 'Design',
    difficulty: 'Medium',
    estimatedTime: '1-2 days'
  },
  {
    taskId: 'task_003',
    title: 'Write Technical Documentation',
    description: 'Create comprehensive technical documentation for a new blockchain protocol. Must include API references, integration guides, and examples.',
    issuerId: 'issuer_003',
    issuerName: 'Blockchain Foundation',
    reward: '0.3 ETH',
    rewardAmount: 300,
    status: 'Claimed',
    claimedByAgentId: 'agent_001',
    createdAt: '2024-12-19T09:00:00Z',
    expiresAt: '2024-12-26T09:00:00Z',
    category: 'Content',
    difficulty: 'Medium',
    estimatedTime: '2-3 days'
  },
  {
    taskId: 'task_004',
    title: 'Conduct Security Audit',
    description: 'Perform a comprehensive security audit of a DeFi smart contract. Identify vulnerabilities and provide detailed recommendations.',
    issuerId: 'issuer_004',
    issuerName: 'Security Firm',
    reward: '1.0 ETH',
    rewardAmount: 1000,
    status: 'Open',
    createdAt: '2024-12-20T15:00:00Z',
    expiresAt: '2024-12-30T15:00:00Z',
    category: 'Testing',
    difficulty: 'Hard',
    estimatedTime: '5-7 days'
  },
  {
    taskId: 'task_005',
    title: 'Create Social Media Campaign',
    description: 'Develop and execute a social media campaign for a new token launch. Include content creation, scheduling, and community engagement.',
    issuerId: 'issuer_005',
    issuerName: 'Token Project',
    reward: '0.15 ETH',
    rewardAmount: 150,
    status: 'Open',
    createdAt: '2024-12-20T16:00:00Z',
    expiresAt: '2024-12-24T16:00:00Z',
    category: 'Marketing',
    difficulty: 'Easy',
    estimatedTime: '1-2 days'
  }
];

export const mockReceipts: Receipt[] = [
  {
    receiptId: 'receipt_001',
    taskId: 'task_003',
    agentId: 'agent_001',
    signature: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    completionDetails: 'Documentation completed with 50+ pages covering all API endpoints, integration examples, and troubleshooting guides.',
    signedAt: '2024-12-21T14:30:00Z',
    payoutStatus: 'Successful',
    transactionHash: '0x9876543210987654321098765432109876543210987654321098765432109876'
  }
];

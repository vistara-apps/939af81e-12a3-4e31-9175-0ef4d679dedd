'use client';

import { Task } from '@/lib/types';
import { formatTimeRemaining, formatReward } from '@/lib/utils';
import { Clock, DollarSign, User, Zap } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface TaskCardProps {
  task: Task;
  onClaim?: (taskId: string) => void;
  onView?: (taskId: string) => void;
}

export function TaskCard({ task, onClaim, onView }: TaskCardProps) {
  const isExpired = new Date(task.expiresAt) < new Date();
  const canClaim = task.status === 'Open' && !isExpired;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400';
      case 'Medium': return 'text-yellow-400';
      case 'Hard': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Development': return '💻';
      case 'Design': return '🎨';
      case 'Marketing': return '📢';
      case 'Research': return '🔍';
      case 'Content': return '✍️';
      case 'Testing': return '🧪';
      case 'Community': return '👥';
      default: return '📋';
    }
  };

  return (
    <div className="task-card animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getCategoryIcon(task.category)}</span>
          <div>
            <h3 className="text-lg font-semibold text-fg mb-1">{task.title}</h3>
            <div className="flex items-center space-x-2 text-sm text-muted">
              <User className="w-4 h-4" />
              <span>{task.issuerName}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={task.status} />
      </div>

      <p className="text-muted text-sm mb-4 line-clamp-2">{task.description}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-accent" />
            <span className="font-semibold text-accent">{task.reward}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Zap className={`w-4 h-4 ${getDifficultyColor(task.difficulty)}`} />
            <span className={getDifficultyColor(task.difficulty)}>{task.difficulty}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-muted" />
            <span className="text-muted">{task.estimatedTime}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted">
          {isExpired ? (
            <span className="text-red-400">Expired</span>
          ) : (
            <span>{formatTimeRemaining(task.expiresAt)}</span>
          )}
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => onView?.(task.taskId)}
            className="btn-secondary text-sm px-4 py-2"
          >
            View Details
          </button>
          {canClaim && (
            <button
              onClick={() => onClaim?.(task.taskId)}
              className="btn-primary text-sm px-4 py-2"
            >
              Claim Task
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

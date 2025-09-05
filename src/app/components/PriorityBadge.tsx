import React from 'react';
import './todo.css';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high';
}

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const color =
    priority === 'high' ? 'bg-red-500' :
    priority === 'medium' ? 'bg-yellow-500' :
    'bg-green-500';
  return (
    <span className={`priority-badge ${color}`}>{priority}</span>
  );
};

export default PriorityBadge;

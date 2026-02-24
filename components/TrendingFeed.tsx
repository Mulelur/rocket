import React from 'react';
import { ChevronDown } from 'lucide-react';

interface TrendingUser {
  name: string;
  username: string;
  avatar: string;
  content: string;
  timestamp: string;
  verified?: boolean;
}

interface TrendingFeedProps {
  timeframe: string;
  users: TrendingUser[];
  onUserClick?: (user: any) => void;
}

const TrendingFeed: React.FC<TrendingFeedProps> = ({ timeframe, users, onUserClick }) => {
  return (
    <div className="w-80 bg-white border-l border-gray-200 h-screen overflow-y-auto">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Trending {timeframe}</h2>
          <ChevronDown size={20} className="text-gray-400" />
        </div>
      </div>

      <div className="p-4">
        {users.map((user, index) => (
          <div 
            key={index} 
            className="flex items-start space-x-3 mb-6 hover:bg-gray-50 p-3 rounded-lg transition-colors cursor-pointer"
            onClick={() => onUserClick?.(user)}
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-semibold text-gray-900 text-sm truncate">{user.name}</span>
                {user.verified && (
                  <span className="text-orange-500 text-sm">🧡</span>
                )}
                <span className="text-gray-500 text-sm">{user.timestamp}</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">{user.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingFeed;
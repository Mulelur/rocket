import React from 'react';
import { ChevronDown } from 'lucide-react';
import PostCard from './PostCard';

interface MainFeedProps {
  onThreadClick?: (thread: any) => void;
  onUserClick?: (user: any) => void;
}

const MainFeed: React.FC<MainFeedProps> = ({ onThreadClick, onUserClick }) => {
  const posts = [
    {
      author: {
        name: 'Orange🧡Man👨',
        username: 'swiss',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
        verified: true,
      },
      content: "I'm thinking of a number...\n\n1-100",
      timestamp: '11 hr.',
      stats: {
        comments: 90,
        reposts: 54,
        likes: 43,
        shares: 28,
      },
      tags: [
        { name: '🍄33', count: 0 },
      ],
    },
    {
      author: {
        name: 'Ben Justman',
        username: 'BenJustman',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
        verified: true,
      },
      content: 'Which of these do you prefer?\n\n2023 Satoshi\'s Reserve is coming.',
      timestamp: '23 hr.',
      images: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      ],
      stats: {
        comments: 45,
        reposts: 23,
        likes: 78,
        shares: 12,
      },
    },
  ];

  return (
    <div className="flex-1 bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-gray-900">Trending 24h</span>
          <ChevronDown size={20} className="text-gray-400" />
        </div>
      </div>

      <div className="p-6">
        {posts.map((post, index) => (
          <PostCard 
            key={index} 
            {...post} 
            onClick={() => onThreadClick?.(post)}
            onUserClick={() => onUserClick?.(post.author)}
          />
        ))}
      </div>
    </div>
  );
};

export default MainFeed;
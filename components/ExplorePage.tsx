import React from 'react';
import { Compass, TrendingUp, Hash, Users } from 'lucide-react';

interface ExplorePageProps {
  onUserClick?: (user: any) => void;
}

const ExplorePage: React.FC<ExplorePageProps> = ({ onUserClick }) => {
  const trendingTopics = [
    { tag: '#bitcoin', posts: '12.5k posts', trend: '+15%' },
    { tag: '#nostr', posts: '8.2k posts', trend: '+23%' },
    { tag: '#decentralized', posts: '5.1k posts', trend: '+8%' },
    { tag: '#privacy', posts: '3.8k posts', trend: '+12%' },
  ];

  const suggestedUsers = [
    {
      name: 'Vitalik Buterin',
      username: 'vitalik',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      followers: '2.1M',
      verified: true,
    },
    {
      name: 'Andreas Antonopoulos',
      username: 'aantonop',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      followers: '890K',
      verified: true,
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Compass className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Explore</h2>
          </div>
          <p className="text-gray-600">Discover trending topics and new voices</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="text-green-600" size={20} />
              <h3 className="text-lg font-semibold text-gray-900">Trending Topics</h3>
            </div>
            <div className="space-y-4">
              {trendingTopics.map((topic, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <Hash className="text-purple-600" size={16} />
                    <div>
                      <p className="font-medium text-gray-900">{topic.tag}</p>
                      <p className="text-sm text-gray-500">{topic.posts}</p>
                    </div>
                  </div>
                  <span className="text-green-600 text-sm font-medium">{topic.trend}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Users className="text-blue-600" size={20} />
              <h3 className="text-lg font-semibold text-gray-900">Suggested Users</h3>
            </div>
            <div className="space-y-4">
              {suggestedUsers.map((user, index) => (
                <div key={index} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <button onClick={() => onUserClick?.(user)}>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover hover:opacity-80 transition-opacity"
                      />
                    </button>
                    <div>
                      <div className="flex items-center space-x-1">
                        <button 
                          onClick={() => onUserClick?.(user)}
                          className="font-medium text-gray-900 hover:underline"
                        >
                          {user.name}
                        </button>
                        {user.verified && <span className="text-blue-500">✓</span>}
                      </div>
                      <button 
                        onClick={() => onUserClick?.(user)}
                        className="text-sm text-gray-500 hover:underline"
                      >
                        @{user.username} • {user.followers} followers
                      </button>
                    </div>
                  </div>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
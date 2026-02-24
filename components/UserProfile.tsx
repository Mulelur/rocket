import React, { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, Link as LinkIcon, MessageCircle, UserPlus, MoreHorizontal } from 'lucide-react';
import PostCard from './PostCard';

interface UserProfileProps {
  user: {
    name: string;
    username: string;
    avatar: string;
    verified?: boolean;
  };
  onBack: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onBack }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('posts');

  // Extended user data
  const profileData = {
    ...user,
    bio: 'Building the future of decentralized social media. Bitcoin maximalist. Nostr enthusiast. 🧡⚡',
    location: 'San Francisco, CA',
    website: 'https://example.com',
    joinedDate: 'Joined March 2023',
    following: 1234,
    followers: 5678,
    posts: 892,
    coverImage: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&dpr=2',
  };

  const userPosts = [
    {
      author: user,
      content: "Just published a new article about the future of decentralized social media. The paradigm shift is happening faster than most people realize. 🚀",
      timestamp: '2h',
      stats: {
        comments: 45,
        reposts: 23,
        likes: 156,
        shares: 12,
      },
    },
    {
      author: user,
      content: "The beauty of Nostr is in its simplicity. No complex governance, no token economics, just pure protocol-level innovation. This is how we build lasting infrastructure.",
      timestamp: '1d',
      images: ['https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2'],
      stats: {
        comments: 78,
        reposts: 45,
        likes: 234,
        shares: 28,
      },
    },
    {
      author: user,
      content: "GM! ☀️ Starting the day with some Bitcoin reading. The more I learn, the more bullish I become. Stack sats, stay humble. 🧡",
      timestamp: '2d',
      stats: {
        comments: 32,
        reposts: 18,
        likes: 89,
        shares: 7,
      },
    },
  ];

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleMessage = () => {
    // Handle message functionality
    console.log('Message user');
  };

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-800">{profileData.name}</h1>
            <p className="text-sm text-gray-500">{profileData.posts} posts</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Cover Image */}
        <div className="relative">
          <img
            src={profileData.coverImage}
            alt="Cover"
            className="w-full h-48 object-cover"
          />
          <div className="absolute -bottom-16 left-6">
            <img
              src={profileData.avatar}
              alt={profileData.name}
              className="w-32 h-32 rounded-full border-4 border-white object-cover"
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="bg-white px-6 pt-20 pb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{profileData.name}</h1>
                {profileData.verified && (
                  <span className="text-blue-500 text-xl">✓</span>
                )}
              </div>
              <p className="text-gray-500 mb-3">@{profileData.username}</p>
              <p className="text-gray-800 mb-4">{profileData.bio}</p>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin size={16} />
                  <span>{profileData.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <LinkIcon size={16} />
                  <a href={profileData.website} className="text-purple-600 hover:underline">
                    {profileData.website.replace('https://', '')}
                  </a>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar size={16} />
                  <span>{profileData.joinedDate}</span>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm">
                <div>
                  <span className="font-bold text-gray-900">{profileData.following.toLocaleString()}</span>
                  <span className="text-gray-500 ml-1">Following</span>
                </div>
                <div>
                  <span className="font-bold text-gray-900">{profileData.followers.toLocaleString()}</span>
                  <span className="text-gray-500 ml-1">Followers</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                <MoreHorizontal size={20} className="text-gray-600" />
              </button>
              <button
                onClick={handleMessage}
                className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
              >
                <MessageCircle size={20} className="text-gray-600" />
              </button>
              <button
                onClick={handleFollow}
                className={`flex items-center space-x-2 px-6 py-2 rounded-full font-medium transition-colors ${
                  isFollowing
                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                <UserPlus size={16} />
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-gray-200">
          <div className="flex space-x-8 px-6">
            {['posts', 'replies', 'media', 'likes'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'posts' && (
            <div className="space-y-4">
              {userPosts.map((post, index) => (
                <PostCard key={index} {...post} />
              ))}
            </div>
          )}
          
          {activeTab === 'replies' && (
            <div className="text-center py-12">
              <MessageCircle className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No replies yet</h3>
              <p className="text-gray-500">When {profileData.name} replies to posts, they'll show up here</p>
            </div>
          )}
          
          {activeTab === 'media' && (
            <div className="text-center py-12">
              <div className="mx-auto text-gray-400 mb-4 w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                📷
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No media yet</h3>
              <p className="text-gray-500">Photos and videos shared by {profileData.name} will appear here</p>
            </div>
          )}
          
          {activeTab === 'likes' && (
            <div className="text-center py-12">
              <div className="mx-auto text-gray-400 mb-4 w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                ❤️
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No likes yet</h3>
              <p className="text-gray-500">Posts liked by {profileData.name} will show up here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
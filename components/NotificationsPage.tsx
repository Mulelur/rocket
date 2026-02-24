import React from 'react';
import { Bell, Heart, MessageCircle, Repeat2, UserPlus } from 'lucide-react';

const NotificationsPage: React.FC = () => {
  const notifications = [
    {
      type: 'like',
      user: {
        name: 'Derek Ross',
        username: 'derekross',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      action: 'liked your post',
      content: 'I\'m thinking of a number...',
      timestamp: '5m',
      read: false,
    },
    {
      type: 'repost',
      user: {
        name: 'Ben Justman',
        username: 'benjustman',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      action: 'reposted your post',
      content: 'Which of these do you prefer?',
      timestamp: '1h',
      read: false,
    },
    {
      type: 'comment',
      user: {
        name: 'HODL',
        username: 'hodl',
        avatar: 'https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      action: 'commented on your post',
      content: 'Great insight about traveling!',
      timestamp: '2h',
      read: true,
    },
    {
      type: 'follow',
      user: {
        name: 'Marty Bent',
        username: 'martybent',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      action: 'started following you',
      timestamp: '3h',
      read: true,
    },
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="text-red-500" size={20} fill="currentColor" />;
      case 'repost':
        return <Repeat2 className="text-green-500" size={20} />;
      case 'comment':
        return <MessageCircle className="text-blue-500" size={20} />;
      case 'follow':
        return <UserPlus className="text-purple-500" size={20} />;
      default:
        return <Bell className="text-gray-500" size={20} />;
    }
  };

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Bell className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
          </div>
          <p className="text-gray-600">Stay updated with your latest interactions</p>
        </div>

        <div className="space-y-2">
          {notifications.map((notification, index) => (
            <div key={index} className={`bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow ${
              !notification.read ? 'border-l-4 border-l-purple-500' : ''
            }`}>
              <div className="flex items-start space-x-3">
                <img
                  src={notification.user.avatar}
                  alt={notification.user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900">{notification.user.name}</span>
                    <span className="text-gray-500 text-sm">{notification.action}</span>
                    <span className="text-gray-400 text-sm">•</span>
                    <span className="text-gray-500 text-sm">{notification.timestamp}</span>
                  </div>
                  {notification.content && (
                    <p className="text-gray-600 text-sm mt-1">"{notification.content}"</p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  {getNotificationIcon(notification.type)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications yet</h3>
            <p className="text-gray-500">When you get notifications, they'll show up here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
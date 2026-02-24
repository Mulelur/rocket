import React from 'react';
import { Mail, Search, MoreHorizontal } from 'lucide-react';

const MessagesPage: React.FC = () => {
  const conversations = [
    {
      name: 'Derek Ross',
      username: 'derekross',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      lastMessage: 'Thanks for the zap! 🙏',
      timestamp: '2m',
      unread: true,
    },
    {
      name: 'Ben Justman',
      username: 'benjustman',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      lastMessage: 'Which design do you prefer?',
      timestamp: '1h',
      unread: false,
    },
    {
      name: 'HODL',
      username: 'hodl',
      avatar: 'https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      lastMessage: 'Great point about traveling!',
      timestamp: '3h',
      unread: false,
    },
  ];

  return (
    <div className="flex-1 bg-gray-50">
      <div className="flex h-full">
        <div className="w-80 bg-white border-r border-gray-200">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <Mail className="text-purple-600" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Messages</h2>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
              />
            </div>
          </div>
          
          <div className="overflow-y-auto">
            {conversations.map((conversation, index) => (
              <div key={index} className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${
                conversation.unread ? 'bg-purple-50' : ''
              }`}>
                <div className="flex items-center space-x-3">
                  <img
                    src={conversation.avatar}
                    alt={conversation.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className={`font-medium truncate ${
                        conversation.unread ? 'text-gray-900' : 'text-gray-700'
                      }`}>
                        {conversation.name}
                      </p>
                      <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                    </div>
                    <p className={`text-sm truncate ${
                      conversation.unread ? 'text-gray-900 font-medium' : 'text-gray-500'
                    }`}>
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread && (
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <Mail className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
            <p className="text-gray-500">Choose a conversation from the sidebar to start messaging</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
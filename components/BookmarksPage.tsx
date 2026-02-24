import React from 'react';
import { Bookmark, Calendar, User } from 'lucide-react';

const BookmarksPage: React.FC = () => {
  const bookmarks = [
    {
      author: {
        name: 'Orange🧡Man👨',
        username: 'swiss',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      content: "I'm thinking of a number...\n\n1-100",
      timestamp: '11 hr.',
      bookmarkedAt: '2 days ago',
    },
    {
      author: {
        name: 'Ben Justman',
        username: 'BenJustman',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      content: 'Which of these do you prefer?\n\n2023 Satoshi\'s Reserve is coming.',
      timestamp: '23 hr.',
      bookmarkedAt: '1 day ago',
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Bookmark className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Bookmarks</h2>
          </div>
          <p className="text-gray-600">Posts you've saved for later</p>
        </div>

        <div className="space-y-4">
          {bookmarks.map((bookmark, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={bookmark.author.avatar}
                    alt={bookmark.author.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-900">{bookmark.author.name}</span>
                      <span className="text-gray-500">@{bookmark.author.username}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-500">{bookmark.timestamp}</span>
                    </div>
                  </div>
                </div>
                <Bookmark className="text-purple-600" size={20} fill="currentColor" />
              </div>

              <div className="mb-4">
                <p className="text-gray-800 leading-relaxed">{bookmark.content}</p>
              </div>

              <div className="flex items-center text-sm text-gray-500">
                <Calendar size={16} className="mr-1" />
                <span>Bookmarked {bookmark.bookmarkedAt}</span>
              </div>
            </div>
          ))}
        </div>

        {bookmarks.length === 0 && (
          <div className="text-center py-12">
            <Bookmark className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No bookmarks yet</h3>
            <p className="text-gray-500">Start bookmarking posts to save them for later</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookmarksPage;
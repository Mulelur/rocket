import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Repeat2, Heart, Share, Flag, MoreHorizontal, Send, Image, Smile } from 'lucide-react';

interface ThreadDetailsProps {
  thread: {
    author: {
      name: string;
      username: string;
      avatar: string;
      verified?: boolean;
    };
    content: string;
    timestamp: string;
    images?: string[];
    stats: {
      comments: number;
      reposts: number;
      likes: number;
      shares: number;
    };
    tags?: Array<{ name: string; count: number }>;
  };
  onBack: () => void;
}

const ThreadDetails: React.FC<ThreadDetailsProps> = ({ thread, onBack }) => {
  const [comment, setComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isReposted, setIsReposted] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [comments, setComments] = useState([
    {
      id: 1,
      author: {
        name: 'Derek Ross',
        username: 'derekross',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
        verified: true,
      },
      content: 'Great post! Really insightful perspective on this topic.',
      timestamp: '2h',
      likes: 12,
      replies: 3,
    },
    {
      id: 2,
      author: {
        name: 'Ben Justman',
        username: 'benjustman',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
        verified: true,
      },
      content: 'I agree with this completely. Thanks for sharing!',
      timestamp: '1h',
      likes: 8,
      replies: 1,
    },
  ]);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      const newComment = {
        id: comments.length + 1,
        author: {
          name: 'You',
          username: 'you',
          avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
          verified: false,
        },
        content: comment,
        timestamp: 'now',
        likes: 0,
        replies: 0,
      };
      setComments([...comments, newComment]);
      setComment('');
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleRepost = () => {
    setIsReposted(!isReposted);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    // You could add a toast notification here
  };

  const reportReasons = [
    'Spam',
    'Harassment',
    'Hate speech',
    'Violence',
    'Misinformation',
    'Copyright violation',
    'Other',
  ];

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
          <h1 className="text-xl font-semibold text-gray-800">Thread</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        {/* Main Thread Post */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <img
                src={thread.author.avatar}
                alt={thread.author.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-900">{thread.author.name}</span>
                  {thread.author.verified && (
                    <span className="text-blue-500">✓</span>
                  )}
                  <span className="text-gray-500">@{thread.author.username}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{thread.timestamp}</span>
                </div>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="mb-4">
            <p className="text-gray-800 leading-relaxed text-lg">{thread.content}</p>
          </div>

          {thread.tags && thread.tags.length > 0 && (
            <div className="mb-4">
              {thread.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm text-gray-700 mr-2 mb-2"
                >
                  {tag.name} {tag.count}
                </span>
              ))}
            </div>
          )}

          {thread.images && thread.images.length > 0 && (
            <div className="mb-6">
              <div className={`grid gap-2 ${thread.images.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {thread.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Post image ${index + 1}`}
                    className="rounded-lg object-cover w-full h-64"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Engagement Stats */}
          <div className="flex items-center space-x-6 py-4 border-t border-b border-gray-100 text-sm text-gray-500">
            <span><strong>{thread.stats.comments}</strong> Comments</span>
            <span><strong>{thread.stats.reposts + (isReposted ? 1 : 0)}</strong> Reposts</span>
            <span><strong>{thread.stats.likes + (isLiked ? 1 : 0)}</strong> Likes</span>
            <span><strong>{thread.stats.shares}</strong> Shares</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button className="flex items-center space-x-2 text-gray-500 hover:text-purple-600 transition-colors">
              <MessageCircle size={20} />
              <span className="text-sm font-medium">Comment</span>
            </button>
            
            <button 
              onClick={handleRepost}
              className={`flex items-center space-x-2 transition-colors ${
                isReposted ? 'text-green-600' : 'text-gray-500 hover:text-green-600'
              }`}
            >
              <Repeat2 size={20} />
              <span className="text-sm font-medium">Repost</span>
            </button>
            
            <button 
              onClick={handleLike}
              className={`flex items-center space-x-2 transition-colors ${
                isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
              }`}
            >
              <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              <span className="text-sm font-medium">Like</span>
            </button>
            
            <button 
              onClick={handleShare}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors"
            >
              <Share size={20} />
              <span className="text-sm font-medium">Share</span>
            </button>

            <button 
              onClick={() => setShowReportModal(true)}
              className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors"
            >
              <Flag size={20} />
              <span className="text-sm font-medium">Report</span>
            </button>
          </div>
        </div>

        {/* Comment Form */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <form onSubmit={handleSubmitComment}>
            <div className="flex space-x-3">
              <img
                src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2"
                alt="Your avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows={3}
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      className="text-gray-400 hover:text-purple-600 transition-colors"
                    >
                      <Image size={20} />
                    </button>
                    <button
                      type="button"
                      className="text-gray-400 hover:text-purple-600 transition-colors"
                    >
                      <Smile size={20} />
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={!comment.trim()}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <Send size={16} />
                    <span>Comment</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Comments */}
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <img
                  src={comment.author.avatar}
                  alt={comment.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium text-gray-900">{comment.author.name}</span>
                    {comment.author.verified && (
                      <span className="text-blue-500">✓</span>
                    )}
                    <span className="text-gray-500">@{comment.author.username}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{comment.timestamp}</span>
                  </div>
                  <p className="text-gray-800 mb-3">{comment.content}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors">
                      <Heart size={16} />
                      <span>{comment.likes}</span>
                    </button>
                    <button className="text-gray-500 hover:text-purple-600 transition-colors">
                      Reply
                    </button>
                    {comment.replies > 0 && (
                      <span className="text-gray-500">{comment.replies} replies</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Post</h3>
            <p className="text-gray-600 mb-4">Why are you reporting this post?</p>
            <div className="space-y-2 mb-6">
              {reportReasons.map((reason) => (
                <button
                  key={reason}
                  className="w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  onClick={() => {
                    // Handle report submission
                    setShowReportModal(false);
                  }}
                >
                  {reason}
                </button>
              ))}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreadDetails;
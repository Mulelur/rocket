import React, { useState } from 'react';
import { ArrowLeft, Heart, MessageCircle, Share, Bookmark, Clock, User, Send, Image, Smile } from 'lucide-react';

interface ReadDetailsProps {
  read: {
    id: number;
    title: string;
    author: string;
    authorUsername: string;
    authorAvatar: string;
    readTime: string;
    publishedAt: string;
    category: string;
    image: string;
    excerpt: string;
    content: string;
    saved: boolean;
    likes: number;
    comments: number;
  };
  onBack: () => void;
}

const ReadDetails: React.FC<ReadDetailsProps> = ({ read, onBack }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(read.saved);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: 1,
      author: {
        name: 'Derek Ross',
        username: 'derekross',
        avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      content: 'Excellent article! This really helped me understand the concepts better.',
      timestamp: '2h ago',
      likes: 12,
    },
    {
      id: 2,
      author: {
        name: 'Ben Justman',
        username: 'benjustman',
        avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      },
      content: 'Great insights! Looking forward to more content like this.',
      timestamp: '1h ago',
      likes: 8,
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
        },
        content: comment,
        timestamp: 'now',
        likes: 0,
      };
      setComments([...comments, newComment]);
      setComment('');
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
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
          <h1 className="text-xl font-semibold text-gray-800">Article</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Article Header */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
          <img
            src={read.image}
            alt={read.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="inline-block bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                {read.category}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSave}
                  className={`p-2 rounded-full transition-colors ${
                    isSaved ? 'text-yellow-500 hover:text-yellow-600' : 'text-gray-400 hover:text-yellow-500'
                  }`}
                >
                  <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{read.title}</h1>
            <p className="text-xl text-gray-600 mb-6">{read.excerpt}</p>

            <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200">
              <img
                src={read.authorAvatar}
                alt={read.author}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{read.author}</p>
                <p className="text-gray-500">@{read.authorUsername}</p>
              </div>
              <div className="text-sm text-gray-500">
                <div className="flex items-center space-x-1 mb-1">
                  <Clock size={16} />
                  <span>{read.readTime}</span>
                </div>
                <p>{read.publishedAt}</p>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none mb-8">
              {read.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-800 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Engagement Stats */}
            <div className="flex items-center space-x-6 py-4 border-t border-b border-gray-100 text-sm text-gray-500">
              <span><strong>{read.likes + (isLiked ? 1 : 0)}</strong> Likes</span>
              <span><strong>{read.comments + comments.length}</strong> Comments</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4">
              <button 
                onClick={handleLike}
                className={`flex items-center space-x-2 transition-colors ${
                  isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                }`}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
                <span className="text-sm font-medium">Like</span>
              </button>
              
              <button className="flex items-center space-x-2 text-gray-500 hover:text-purple-600 transition-colors">
                <MessageCircle size={20} />
                <span className="text-sm font-medium">Comment</span>
              </button>
              
              <button 
                onClick={handleShare}
                className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors"
              >
                <Share size={20} />
                <span className="text-sm font-medium">Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Comment Form */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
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
                  placeholder="Share your thoughts on this article..."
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
          <h3 className="text-lg font-semibold text-gray-900">Comments ({comments.length})</h3>
          {comments.map((comment) => (
            <div key={comment.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start space-x-3">
                <img
                  src={comment.author.avatar}
                  alt={comment.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium text-gray-900">{comment.author.name}</span>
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
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReadDetails;
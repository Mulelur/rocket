import React from 'react';
import { BookOpen, Clock, Star } from 'lucide-react';

interface ReadsPageProps {
  onReadClick?: (read: any) => void;
}

const ReadsPage: React.FC<ReadsPageProps> = ({ onReadClick }) => {
  const readingList = [
    {
      id: 1,
      title: 'Understanding Bitcoin and Nostr',
      author: 'Satoshi Nakamoto',
      authorUsername: 'satoshi',
      authorAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      readTime: '15 min read',
      publishedAt: '2 days ago',
      category: 'Technology',
      image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      excerpt: 'A comprehensive guide to understanding the revolutionary potential of Bitcoin and the Nostr protocol for decentralized communication.',
      content: `Bitcoin represents a paradigm shift in how we think about money and value transfer. Combined with protocols like Nostr, we're seeing the emergence of a truly decentralized digital ecosystem.

The beauty of Bitcoin lies not just in its monetary properties, but in its ability to enable trustless transactions without intermediaries. This same principle applies to Nostr, which enables censorship-resistant communication.

Together, these technologies are building the foundation for a more open and free internet, where users maintain control over their data and financial sovereignty.`,
      saved: true,
      likes: 234,
      comments: 45,
    },
    {
      id: 2,
      title: 'The Future of Decentralized Social Media',
      author: 'Jack Dorsey',
      authorUsername: 'jack',
      authorAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      readTime: '8 min read',
      publishedAt: '1 day ago',
      category: 'Social Media',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      excerpt: 'Exploring how decentralized protocols are reshaping social media and giving power back to users.',
      content: `The current social media landscape is dominated by centralized platforms that control user data and content distribution. This model is fundamentally flawed and unsustainable.

Decentralized social media protocols like Nostr offer a different approach - one where users own their identity and data. This shift represents more than just a technical upgrade; it's a philosophical change toward user empowerment.

The future of social media will be built on open protocols, not closed platforms. Users will have the freedom to choose their client, their algorithm, and their community without being locked into a single platform's ecosystem.`,
      saved: false,
      likes: 189,
      comments: 32,
    },
    {
      id: 3,
      title: 'Privacy in the Digital Age',
      author: 'Edward Snowden',
      authorUsername: 'snowden',
      authorAvatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
      readTime: '12 min read',
      publishedAt: '3 days ago',
      category: 'Privacy',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2',
      excerpt: 'Understanding the importance of privacy and how to protect yourself in an increasingly connected world.',
      content: `Privacy is not about hiding something wrong; it's about protecting something right. In our digital age, privacy has become a fundamental human right that requires active protection.

The surveillance apparatus built by governments and corporations threatens the very foundation of free society. Every click, every message, every movement is tracked and stored.

But there is hope. Technologies like encryption, decentralized networks, and privacy-focused protocols are giving individuals the tools to reclaim their digital sovereignty. The fight for privacy is the fight for freedom itself.`,
      saved: true,
      likes: 456,
      comments: 78,
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Your Reading List</h2>
          </div>
          <p className="text-gray-600">Discover and save articles that matter to you</p>
        </div>

        <div className="grid gap-6">
          {readingList.map((article, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onReadClick?.(article)}
            >
              <div className="flex">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-48 h-32 object-cover"
                />
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded-full mb-2">
                        {article.category}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
                      <p className="text-gray-600 text-sm">by {article.author}</p>
                    </div>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-2">{article.excerpt}</p>
                    <button className={`p-2 rounded-full transition-colors ${
                      article.saved ? 'text-yellow-500 hover:text-yellow-600' : 'text-gray-400 hover:text-yellow-500'
                    }`}>
                      <Star size={20} fill={article.saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock size={16} />
                      <span>{article.readTime}</span>
                    </div>
                    <span>•</span>
                    <span>{article.publishedAt}</span>
                    <span>•</span>
                    <span>{article.likes} likes</span>
                    <span>•</span>
                    <span>{article.comments} comments</span>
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

export default ReadsPage;
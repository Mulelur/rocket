import React from 'react';
import { Download, FileText, Image, Video, Music } from 'lucide-react';

const DownloadsPage: React.FC = () => {
  const downloads = [
    {
      name: 'Bitcoin Whitepaper.pdf',
      type: 'document',
      size: '184 KB',
      downloadedAt: '2 hours ago',
      author: 'Satoshi Nakamoto',
    },
    {
      name: 'Nostr Protocol Guide.pdf',
      type: 'document',
      size: '2.1 MB',
      downloadedAt: '1 day ago',
      author: 'fiatjaf',
    },
    {
      name: 'Lightning Network Explained.mp4',
      type: 'video',
      size: '45.2 MB',
      downloadedAt: '3 days ago',
      author: 'Andreas Antonopoulos',
    },
    {
      name: 'Decentralization Podcast.mp3',
      type: 'audio',
      size: '28.7 MB',
      downloadedAt: '1 week ago',
      author: 'Tim Ferriss',
    },
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'document':
        return <FileText className="text-red-500" size={24} />;
      case 'image':
        return <Image className="text-green-500" size={24} />;
      case 'video':
        return <Video className="text-blue-500" size={24} />;
      case 'audio':
        return <Music className="text-purple-500" size={24} />;
      default:
        return <FileText className="text-gray-500" size={24} />;
    }
  };

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Download className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Downloads</h2>
          </div>
          <p className="text-gray-600">Files you've downloaded from the platform</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Downloads</h3>
          </div>
          
          <div className="divide-y divide-gray-200">
            {downloads.map((download, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getFileIcon(download.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 truncate">{download.name}</h4>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                      <span>by {download.author}</span>
                      <span>•</span>
                      <span>{download.size}</span>
                      <span>•</span>
                      <span>{download.downloadedAt}</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <button className="text-purple-600 hover:text-purple-700 transition-colors">
                      <Download size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {downloads.length === 0 && (
          <div className="text-center py-12">
            <Download className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No downloads yet</h3>
            <p className="text-gray-500">Files you download will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DownloadsPage;
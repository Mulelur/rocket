import React from "react";
import { Zap, Settings, User, HelpCircle } from "lucide-react";

const Header: React.FC = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="text-white" size={18} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Rocket</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <HelpCircle size={20} />
          </button>
          {/* <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={20} />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <User size={20} />
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default Header;

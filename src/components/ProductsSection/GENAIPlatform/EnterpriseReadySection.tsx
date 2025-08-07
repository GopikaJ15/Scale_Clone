import React, { useState } from 'react';
import { Check, Home, Brain, Database, Settings, Play, Users, Plus, MoreHorizontal, X } from 'lucide-react';

const EnterpriseReadySection: React.FC = () => {
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserEmail, setNewUserEmail] = useState('');

  const users = [
    { name: "Dev 1", email: "dev1@test.com", role: "Dev", actions: "Remove" },
    { name: "Dev 2", email: "dev2@test.com", role: "Dev", actions: "Remove" },
    { name: "test 1", email: "test@test.com", role: "Test", actions: "Remove" },
  ];

  return (
    <div className="bg-black text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Enterprise-Ready
            </h2>
            
            {/* Feature Items */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  State-of-the-art custom guardrails give you control over 
                  interactions and model behavior, control agent access to 
                  systems and data, and configure custom alerts on 
                  interactions to ensure you remain aware and in control of 
                  agent behavior.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Securely customize and deploy AI applications and 
                  agents in your own VPC, including AWS, Azure, and GCP.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Enterprise-grade RBAC and SAML SSO built-in.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Secure centralized management of API keys.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Interface Mockup */}
          <div className="relative">
            <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl">
              {/* Browser Header */}
              <div className="flex items-center space-x-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* Interface Content */}
              <div className="flex h-[500px]">
                {/* Sidebar */}
                <div className="w-48 bg-gray-800 border-r border-gray-700 p-4">
                  {/* GP Header */}
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">GP</span>
                    </div>
                  </div>

                  {/* Navigation Items */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Home className="w-4 h-4" />
                      <span className="text-sm">Home</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Brain className="w-4 h-4" />
                      <span className="text-sm">Models</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Database className="w-4 h-4" />
                      <span className="text-sm">Datasets</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Deployments</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Play className="w-4 h-4" />
                      <span className="text-sm">Evaluation</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Play className="w-4 h-4" />
                      <span className="text-sm">Playground</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-white bg-gray-700 cursor-pointer p-2 rounded">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Admin</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 bg-gray-900">
                  {/* Header */}
                  <div className="p-6 border-b border-gray-700">
                    <h2 className="text-white text-xl font-semibold mb-2">Settings</h2>
                    <p className="text-gray-400 text-sm">Manage your profile settings and team membership.</p>
                    
                    {/* Tabs */}
                    <div className="flex space-x-6 mt-6">
                      <span className="text-gray-400 hover:text-white cursor-pointer text-sm">Profile</span>
                      <span className="text-gray-400 hover:text-white cursor-pointer text-sm">API Key</span>
                      <span className="text-white border-b-2 border-blue-500 pb-2 cursor-pointer text-sm">Accounts</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Account Header */}
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-white font-medium">Account: Wealth Management</h3>
                      <button 
                        onClick={() => setShowAddUserModal(true)}
                        className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add User</span>
                      </button>
                    </div>

                    {/* Add User Modal/Section */}
                    {showAddUserModal && (
                      <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-600">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-white font-medium">Add Users to Account: Wealth Management</h4>
                          <button 
                            onClick={() => setShowAddUserModal(false)}
                            className="text-gray-400 hover:text-white"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <label className="text-gray-300 text-sm">Enter user emails below</label>
                            <p className="text-gray-400 text-xs">Start typing, adding emails as a comma separated list.</p>
                          </div>
                          <input
                            type="text"
                            value={newUserEmail}
                            onChange={(e) => setNewUserEmail(e.target.value)}
                            placeholder="user@example.com"
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white text-sm"
                          />
                          <div className="flex justify-end space-x-3">
                            <button 
                              onClick={() => setShowAddUserModal(false)}
                              className="px-4 py-2 bg-gray-700 text-white rounded text-sm hover:bg-gray-600"
                            >
                              Cancel
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                              Add Users
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Users Table */}
                    <div className="space-y-2">
                      {/* Table Header */}
                      <div className="grid grid-cols-4 gap-4 text-gray-400 text-xs font-medium px-3 py-2">
                        <div>Name</div>
                        <div>Email</div>
                        <div>Role</div>
                        <div>Actions</div>
                      </div>

                      {/* Table Rows */}
                      {users.map((user, index) => (
                        <div key={index} className="grid grid-cols-4 gap-4 text-white text-sm py-3 px-3 hover:bg-gray-800 rounded">
                          <div>{user.name}</div>
                          <div className="text-gray-300">{user.email}</div>
                          <div>{user.role}</div>
                          <div className="flex items-center space-x-2">
                            <button className="text-gray-400 hover:text-white">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                            <span className="text-gray-400 text-xs">{user.actions}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseReadySection;
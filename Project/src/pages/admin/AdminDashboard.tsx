import React from 'react';
import { motion } from 'framer-motion';
import { Users, Gamepad2, TrendingUp, Award } from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 bg-primary-600/20 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-primary-500" />
              </div>
              <span className="text-sm text-gray-400">Total Users</span>
            </div>
            <h3 className="text-3xl font-bold">1,234</h3>
            <p className="text-sm text-success-500 mt-2">+12% from last month</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 bg-accent-600/20 rounded-lg flex items-center justify-center">
                <Gamepad2 className="h-6 w-6 text-accent-500" />
              </div>
              <span className="text-sm text-gray-400">Total Games</span>
            </div>
            <h3 className="text-3xl font-bold">156</h3>
            <p className="text-sm text-success-500 mt-2">+5 new this week</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 bg-success-600/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success-500" />
              </div>
              <span className="text-sm text-gray-400">Total Plays</span>
            </div>
            <h3 className="text-3xl font-bold">45.2K</h3>
            <p className="text-sm text-success-500 mt-2">+18% from last week</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 bg-warning-600/20 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-warning-500" />
              </div>
              <span className="text-sm text-gray-400">Featured Games</span>
            </div>
            <h3 className="text-3xl font-bold">12</h3>
            <p className="text-sm text-warning-500 mt-2">Updated today</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-primary-600/20 rounded-lg flex items-center justify-center mr-4">
                  <Users className="h-5 w-5 text-primary-500" />
                </div>
                <div>
                  <p className="font-medium">New User Registration</p>
                  <p className="text-sm text-gray-400">John Doe joined the platform</p>
                </div>
              </div>
              <span className="text-sm text-gray-400">2 minutes ago</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-accent-600/20 rounded-lg flex items-center justify-center mr-4">
                  <Gamepad2 className="h-5 w-5 text-accent-500" />
                </div>
                <div>
                  <p className="font-medium">New Game Added</p>
                  <p className="text-sm text-gray-400">Space Explorer was added to the catalog</p>
                </div>
              </div>
              <span className="text-sm text-gray-400">1 hour ago</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-success-600/20 rounded-lg flex items-center justify-center mr-4">
                  <Award className="h-5 w-5 text-success-500" />
                </div>
                <div>
                  <p className="font-medium">Game Featured</p>
                  <p className="text-sm text-gray-400">Pixel Adventure was featured</p>
                </div>
              </div>
              <span className="text-sm text-gray-400">3 hours ago</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
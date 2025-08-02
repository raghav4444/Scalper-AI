import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Camera } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error('Username cannot be empty');
      return;
    }

    try {
      setLoading(true);
      const { error } = await updateProfile({ username });
      
      if (error) throw error;
      
      toast.success('Profile updated successfully');
      setEditing(false);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-custom py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden">
          {/* Profile Header */}
          <div className="relative h-32 bg-gradient-to-r from-primary-600 to-accent-600">
            <div className="absolute -bottom-12 left-8">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-gray-800 border-4 border-gray-800 overflow-hidden">
                  {user?.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt={user.username}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-gray-700">
                      <User className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                </div>
                <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="pt-16 px-8 pb-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">Profile Settings</h1>
              <button
                onClick={() => setEditing(!editing)}
                className="btn-outline"
              >
                {editing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-400 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Username
                  </label>
                  <p className="text-lg">{user?.username}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">
                    Email
                  </label>
                  <div className="flex items-center text-lg">
                    <Mail className="h-5 w-5 mr-2 text-gray-400" />
                    {user?.email}
                  </div>
                </div>

                {user?.isAdmin && (
                  <div className="mt-8 p-4 bg-accent-600/20 rounded-lg">
                    <p className="font-medium text-accent-400">Admin Account</p>
                    <p className="text-sm text-gray-400 mt-1">
                      You have administrative privileges
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
import React, { useState } from 'react';
import RoleGuard from '../components/RoleGuard';
import { FileEdit, Save, Upload, BookOpen, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const EditorPage = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Security');
  const [content, setContent] = useState('');
  const [posts, setPosts] = useState([
    { id: 1, title: 'Understanding JWT Claims & Expiry', category: 'Tutorial', status: 'Published', date: '2026-08-01' },
    { id: 2, title: 'Role-Based Access Control Best Practices', category: 'Security', status: 'Draft', date: '2526-08-04' }
  ]);

  const handleSaveDraft = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a title.");
      return;
    }
    const newPost = {
      id: Date.now(),
      title,
      category,
      status: 'Draft',
      date: new Date().toISOString().split('T')[0]
    };
    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
    toast.success("Draft saved successfully!");
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Title and Content are required to publish.");
      return;
    }
    const newPost = {
      id: Date.now(),
      title,
      category,
      status: 'Published',
      date: new Date().toISOString().split('T')[0]
    };
    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
    toast.success("Article published and signed with RBAC token!");
  };

  return (
    <RoleGuard allowedRoles={['Admin', 'Editor']}>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="border-b border-slate-205/60 dark:border-slate-850/60 pb-5">
          <h1 className="text-2xl font-black text-slate-905 dark:text-white flex items-center">
            <FileEdit className="w-7 h-7 mr-2 text-amber-500" />
            Content Editor Console
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Publishing Workspace. Restrict access to <span className="font-semibold text-amber-500">Admin</span> and <span className="font-semibold text-amber-500">Editor</span> credentials only.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Editor Form */}
          <div className="lg:col-span-2 bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
              <FileEdit className="w-5 h-5 mr-2 text-indigo-500" />
              Compose Article
            </h3>

            <form className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Article Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="block w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-950 dark:text-white placeholder-slate-450 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm font-medium"
                  placeholder="e.g. Deciphering HMAC Signatures"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="block w-full px-3 py-2.5 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm font-medium"
                  >
                    <option value="Security">Security</option>
                    <option value="Cryptography">Cryptography</option>
                    <option value="JWT Tutorial">JWT Tutorial</option>
                    <option value="Access Control">Access Control</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Body Content
                </label>
                <textarea
                  rows="6"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="block w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-950 dark:text-white placeholder-slate-455 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm font-medium resize-none"
                  placeholder="Write something insightful here..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="inline-flex items-center justify-center px-4 py-2.5 border border-slate-250 dark:border-slate-650 rounded-xl text-sm font-bold text-slate-705 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm cursor-pointer"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={handlePublish}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-750 transition-all shadow-md shadow-orange-500/10 cursor-pointer"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Publish Live
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar: Article Directory */}
          <div className="bg-white/70 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-indigo-500" />
              Document Catalog
            </h3>

            <div className="space-y-3">
              {posts.map((post) => (
                <div key={post.id} className="p-3.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-850 rounded-xl space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <span className={`inline-flex items-center text-[10px] font-bold px-1.5 py-0.2 rounded ${
                      post.status === 'Published' 
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                    {post.title}
                  </h4>
                  <div className="flex items-center text-[10px] text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    Modified {post.date}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </RoleGuard>
  );
};

export default EditorPage;

import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/UI';
import { ECO_GROUPS, AWARENESS_POSTS } from '../constants';
import { Users, MessageSquare, Plus, Search, Send, ArrowLeft, UserPlus, Heart, Share2, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CommunityView: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'groups' | 'awareness'>('groups');
  const [message, setMessage] = useState('');

  const activeGroup = ECO_GROUPS.find(g => g.id === selectedGroup);

  const mockMessages = [
    { id: '1', sender: 'Alice', text: 'Hey everyone! Ready for the weekend plantation drive?', time: '10:30 AM' },
    { id: '2', sender: 'Bob', text: 'Count me in! I have 5 saplings ready.', time: '10:32 AM' },
    { id: '3', sender: 'You', text: 'I can bring some tools and water.', time: '10:45 AM' },
    { id: '4', sender: 'Charlie', text: 'Great! Let’s meet at the North Gate.', time: '11:00 AM' },
  ];

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col">
      <AnimatePresence mode="wait">
        {!selectedGroup ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 flex-1 overflow-y-auto pr-2"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="text-2xl font-serif">EcoHero Community</h3>
                <p className="text-surface-500">Connect and collaborate with fellow eco-warriors.</p>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={activeView === 'groups' ? 'primary' : 'outline'} 
                  onClick={() => setActiveView('groups')}
                  size="sm"
                >
                  Groups
                </Button>
                <Button 
                  variant={activeView === 'awareness' ? 'primary' : 'outline'} 
                  onClick={() => setActiveView('awareness')}
                  size="sm"
                >
                  Awareness
                </Button>
              </div>
            </div>

            {activeView === 'groups' ? (
              <>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="Search groups or people..." 
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-surface-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ECO_GROUPS.map((group) => (
                    <Card key={group.id} onClick={() => setSelectedGroup(group.id)} className="flex flex-col gap-4 group">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                          <img src={group.avatar} alt={group.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="text-xl font-medium text-surface-900 truncate">{group.name}</h4>
                            <Badge color="brand">{group.memberCount} members</Badge>
                          </div>
                          <p className="text-sm text-surface-500 line-clamp-1 mb-2">{group.description}</p>
                        </div>
                      </div>
                      
                      {/* Group Goals */}
                      <div className="bg-surface-50 p-3 rounded-xl space-y-2">
                        <div className="flex justify-between text-[10px] font-bold text-surface-500 uppercase">
                          <span className="flex items-center gap-1"><Target size={10} /> Monthly Goal</span>
                          <span>75%</span>
                        </div>
                        <div className="w-full h-1.5 bg-surface-200 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-500 w-[75%]"></div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-brand-600 font-semibold text-sm pt-2 border-t border-surface-100">
                        <MessageSquare size={16} />
                        <span>Join Discussion</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-6">
                {AWARENESS_POSTS.map((post) => (
                  <Card key={post.id} className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <Badge color="blue" className="mb-2">{post.category}</Badge>
                        <h4 className="text-xl font-serif text-surface-900">{post.title}</h4>
                      </div>
                      <span className="text-xs text-surface-400">{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-surface-600 leading-relaxed">{post.content}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-surface-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-surface-200"></div>
                        <span className="text-sm font-medium text-surface-700">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-sm text-surface-400 hover:text-red-500 transition-colors">
                          <Heart size={18} /> {post.likes}
                        </button>
                        <button className="flex items-center gap-1 text-sm text-surface-400 hover:text-brand-600 transition-colors">
                          <Share2 size={18} />
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col bg-white rounded-3xl border border-surface-200 overflow-hidden shadow-sm"
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-surface-100 flex items-center justify-between bg-surface-50/50">
              <div className="flex items-center gap-4">
                <button onClick={() => setSelectedGroup(null)} className="p-2 hover:bg-surface-100 rounded-full transition-colors">
                  <ArrowLeft size={20} />
                </button>
                <div className="w-10 h-10 rounded-xl overflow-hidden">
                  <img src={activeGroup?.avatar} alt={activeGroup?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-surface-900">{activeGroup?.name}</h4>
                  <p className="text-xs text-surface-500">{activeGroup?.memberCount} members online</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" className="p-2"><UserPlus size={20} /></Button>
                <Button variant="ghost" className="p-2"><Search size={20} /></Button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {mockMessages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-surface-400">{msg.sender}</span>
                    <span className="text-[10px] text-surface-300">{msg.time}</span>
                  </div>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                    msg.sender === 'You' 
                      ? 'bg-brand-600 text-white rounded-tr-none' 
                      : 'bg-surface-100 text-surface-900 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-surface-100 bg-white">
              <div className="flex items-center gap-3 bg-surface-50 rounded-2xl px-4 py-2 border border-surface-200">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..." 
                  className="flex-1 bg-transparent border-none focus:outline-none py-2 text-sm"
                />
                <button 
                  className={`p-2 rounded-xl transition-all ${message.trim() ? 'bg-brand-600 text-white' : 'text-surface-300'}`}
                  disabled={!message.trim()}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

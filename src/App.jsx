import React, { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'trending', label: 'Trending', icon: '🔥' },
    { id: 'generator', label: 'AI Generator', icon: '🤖' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'content', label: 'Content', icon: '🎬' },
    { id: 'subscribers', label: 'Subscribers', icon: '👥' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const analyticsCards = [
    {
      title: 'Total Views',
      value: '2.4M',
      change: '+12.5%',
      changeType: 'positive',
      icon: '👁️'
    },
    {
      title: 'Subscribers',
      value: '45.2K',
      change: '+8.2%',
      changeType: 'positive',
      icon: '📈'
    },
    {
      title: 'Avg. Engagement',
      value: '8.7%',
      change: '+2.1%',
      changeType: 'positive',
      icon: '💬'
    },
    {
      title: 'Revenue',
      value: '$12.4K',
      change: '-3.1%',
      changeType: 'negative',
      icon: '💰'
    }
  ];

  const trendingContent = [
    { title: 'How AI is Changing Content Creation', views: '125K', growth: '+23%', status: 'trending' },
    { title: 'Top 10 YouTube Hacks for 2024', views: '89K', growth: '+18%', status: 'hot' },
    { title: 'Future of Remote Work', views: '67K', growth: '+15%', status: 'rising' },
    { title: 'Mobile Photography Tips', views: '54K', growth: '+12%', status: 'steady' },
    { title: 'Tech Reviews: Latest Gadgets', views: '43K', growth: '+9%', status: 'steady' }
  ];

  const recentActivity = [
    { action: 'New subscriber', detail: 'John Doe subscribed', time: '2 min ago', type: 'subscriber' },
    { action: 'Video uploaded', detail: '"AI Content Creation Guide" published', time: '1 hour ago', type: 'upload' },
    { action: 'Comment', detail: 'New comment on "YouTube Hacks"', time: '3 hours ago', type: 'comment' },
    { action: 'Like', detail: 'Video reached 10K likes', time: '5 hours ago', type: 'like' },
    { action: 'Share', detail: 'Content shared 500 times', time: '1 day ago', type: 'share' }
  ];

  // Trending Videos Data
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Technology', 'Gaming', 'Education', 'Entertainment', 'Lifestyle', 'Music', 'Sports'];

  const trendingVideos = [
    {
      id: 1,
      title: 'Building the Future: AI Revolution in 2024',
      channel: 'TechVision',
      channelAvatar: 'TV',
      views: '2.3M',
      likes: '185K',
      trendScore: 98,
      category: 'Technology',
      thumbnail: '🎯',
      duration: '12:34',
      uploadedAt: '2 hours ago'
    },
    {
      id: 2,
      title: '10 Mind-Blowing Space Discoveries This Year',
      channel: 'Cosmic Explorer',
      channelAvatar: 'CE',
      views: '1.8M',
      likes: '142K',
      trendScore: 95,
      category: 'Education',
      thumbnail: '🚀',
      duration: '15:22',
      uploadedAt: '4 hours ago'
    },
    {
      id: 3,
      title: 'Epic Gaming Moments That Shocked Everyone',
      channel: 'GameMaster Pro',
      channelAvatar: 'GP',
      views: '3.1M',
      likes: '267K',
      trendScore: 97,
      category: 'Gaming',
      thumbnail: '🎮',
      duration: '18:45',
      uploadedAt: '6 hours ago'
    },
    {
      id: 4,
      title: 'The Art of Cooking: Master Chef Secrets',
      channel: 'Culinary Arts',
      channelAvatar: 'CA',
      views: '956K',
      likes: '78K',
      trendScore: 89,
      category: 'Lifestyle',
      thumbnail: '👨‍🍳',
      duration: '22:10',
      uploadedAt: '8 hours ago'
    },
    {
      id: 5,
      title: 'Top 10 Songs That Defined Generation Z',
      channel: 'Music Vibes',
      channelAvatar: 'MV',
      views: '4.2M',
      likes: '389K',
      trendScore: 96,
      category: 'Music',
      thumbnail: '🎵',
      duration: '14:56',
      uploadedAt: '10 hours ago'
    },
    {
      id: 6,
      title: 'Extreme Sports: Death-Defying Adventures',
      channel: 'Adrenaline Rush',
      channelAvatar: 'AR',
      views: '1.5M',
      likes: '123K',
      trendScore: 92,
      category: 'Sports',
      thumbnail: '🏂',
      duration: '16:28',
      uploadedAt: '12 hours ago'
    },
    {
      id: 7,
      title: 'Hollywood Blockbusters Behind the Scenes',
      channel: 'Cinema Secrets',
      channelAvatar: 'CS',
      views: '2.7M',
      likes: '198K',
      trendScore: 94,
      category: 'Entertainment',
      thumbnail: '🎬',
      duration: '20:15',
      uploadedAt: '14 hours ago'
    },
    {
      id: 8,
      title: 'Smart Home Automation: Complete Setup Guide',
      channel: 'Smart Living',
      channelAvatar: 'SL',
      views: '789K',
      likes: '65K',
      trendScore: 87,
      category: 'Technology',
      thumbnail: '🏠',
      duration: '25:33',
      uploadedAt: '16 hours ago'
    }
  ];

  const filteredVideos = selectedCategory === 'All'
    ? trendingVideos
    : trendingVideos.filter(video => video.category === selectedCategory);

  // AI Generator State
  const [niche, setNiche] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIdeas, setGeneratedIdeas] = useState(null);

  const handleGenerate = async () => {
    if (!niche.trim()) return;

    setIsGenerating(true);

    // Simulate API call
    setTimeout(() => {
      setGeneratedIdeas({
        titles: [
          `"${niche}: The Ultimate Beginner's Guide (2024)"`,
          `"Top 10 ${niche} Mistakes to Avoid"`,
          `"${niche} vs ${niche === 'Tech' ? 'Traditional Methods' : 'Modern Alternatives'}: Which is Better?"`,
          `"How I Made $${Math.floor(Math.random() * 5000) + 1000} with ${niche} Content"`,
          `"${niche} Secrets: What They Don't Tell You"`
        ],
        thumbnails: [
          'Split-screen design with before/after comparison',
          'Bold text overlay with question mark',
          'Professional headshot with text graphics',
          'Animated elements with trending colors',
          'Minimalist design with strong focal point'
        ],
        keywords: [
          niche.toLowerCase(),
          `${niche} tutorial`,
          `${niche} guide`,
          `learn ${niche}`,
          `${niche} tips`,
          `${niche} 2024`,
          `best ${niche}`,
          `${niche} beginners`
        ],
        hashtags: [
          `#${niche.replace(/\s+/g, '')}`,
          `#Learn${niche.replace(/\s+/g, '')}`,
          `#${niche.replace(/\s+/g, '')}Tutorial`,
          `#ContentCreation`,
          `#YouTubeTips`,
          `#${niche.replace(/\s+/g, '')}Guide`,
          `#CreatorEconomy`,
          `#DigitalContent`
        ]
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col shadow-sm">
        {/* Logo */}
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
            TrendTube AI
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-red-900/20 text-red-400 border-r-2 border-red-600'
                      : 'text-gray-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">JD</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">John Doe</p>
              <p className="text-xs text-gray-400">Content Creator</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-slate-800 border-b border-slate-700 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold capitalize text-white">{activeTab}</h2>
            <div className="flex items-center space-x-4">
              <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                Create Content
              </button>
              <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-slate-600 transition-colors cursor-pointer">
                <span className="text-gray-300">🔔</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-auto">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Analytics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {analyticsCards.map((card, index) => (
                  <div key={index} className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">{card.icon}</span>
                      <span className={`text-sm px-2 py-1 rounded-full font-medium ${
                        card.changeType === 'positive'
                          ? 'bg-green-900 text-green-300'
                          : 'bg-red-900 text-red-300'
                      }`}>
                        {card.change}
                      </span>
                    </div>
                    <h3 className="text-gray-400 text-sm mb-1">{card.title}</h3>
                    <p className="text-2xl font-bold text-white">{card.value}</p>
                  </div>
                ))}
              </div>

              {/* Charts and Tables Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Subscriber Growth Chart */}
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold mb-4 text-white">Subscriber Growth</h3>
                  <div className="h-64 flex items-end justify-between space-x-2">
                    {[65, 72, 68, 85, 92, 88, 95].map((height, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-gradient-to-t from-red-500 to-red-400 rounded-t transition-all duration-300 hover:from-red-600 hover:to-red-500"
                          style={{ height: `${height}%` }}
                        ></div>
                        <span className="text-xs text-gray-400 mt-2">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trending Content Table */}
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold mb-4 text-white">Trending Content</h3>
                  <div className="space-y-3">
                    {trendingContent.map((content, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm text-white truncate">{content.title}</h4>
                          <p className="text-xs text-gray-400">{content.views} views</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                            content.status === 'trending' ? 'bg-red-900 text-red-300' :
                            content.status === 'hot' ? 'bg-orange-900 text-orange-300' :
                            content.status === 'rising' ? 'bg-yellow-900 text-yellow-300' :
                            'bg-green-900 text-green-300'
                          }`}>
                            {content.status}
                          </span>
                          <span className="text-green-400 text-sm font-medium">{content.growth}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4 text-white">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-4 p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        activity.type === 'subscriber' ? 'bg-green-900 text-green-300' :
                        activity.type === 'upload' ? 'bg-blue-900 text-blue-300' :
                        activity.type === 'comment' ? 'bg-purple-900 text-purple-300' :
                        activity.type === 'like' ? 'bg-red-900 text-red-300' :
                        'bg-yellow-900 text-yellow-300'
                      }`}>
                        {activity.type === 'subscriber' ? '👤' :
                         activity.type === 'upload' ? '📤' :
                         activity.type === 'comment' ? '💬' :
                         activity.type === 'like' ? '❤️' : '🔗'}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{activity.action}</p>
                        <p className="text-xs text-gray-400">{activity.detail}</p>
                      </div>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI Generator Content */}
          {activeTab === 'generator' && (
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Input Section */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-sm">
                <h3 className="text-2xl font-semibold mb-6 flex items-center text-white">
                  <span className="text-3xl mr-3">🤖</span>
                  AI Video Idea Generator
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Enter your niche or topic
                    </label>
                    <input
                      type="text"
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                      placeholder="e.g., Cooking, Tech Reviews, Fitness, Travel..."
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={!niche.trim() || isGenerating}
                    className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none flex items-center space-x-2"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Generating Ideas...</span>
                      </>
                    ) : (
                      <>
                        <span>🎯</span>
                        <span>Generate Video Ideas</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Results Section */}
              {generatedIdeas && (
                <div className="space-y-8">
                  {/* Video Title Suggestions */}
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-sm">
                    <h4 className="text-xl font-semibold mb-6 flex items-center text-white">
                      <span className="text-2xl mr-3">🎬</span>
                      Video Title Suggestions
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {generatedIdeas.titles.map((title, index) => (
                        <div key={index} className="bg-slate-700 p-4 rounded-lg border border-slate-600 hover:bg-slate-600 transition-colors">
                          <p className="text-sm font-medium text-white">{title}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-green-400">High potential</span>
                            <button className="text-xs text-red-400 hover:text-red-300">Copy</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Thumbnail Ideas */}
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-sm">
                    <h4 className="text-xl font-semibold mb-6 flex items-center text-white">
                      <span className="text-2xl mr-3">🖼️</span>
                      Thumbnail Ideas
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {generatedIdeas.thumbnails.map((thumbnail, index) => (
                        <div key={index} className="bg-slate-700 p-4 rounded-lg border border-slate-600 hover:bg-slate-600 transition-colors">
                          <div className="w-full h-24 bg-gradient-to-br from-red-900 to-red-800 rounded-lg mb-3 flex items-center justify-center">
                            <span className="text-2xl">📸</span>
                          </div>
                          <p className="text-sm font-medium text-white">{thumbnail}</p>
                          <button className="text-xs text-red-400 hover:text-red-300 mt-2">Use this idea</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SEO Keywords & Hashtags */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* SEO Keywords */}
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-sm">
                      <h4 className="text-xl font-semibold mb-6 flex items-center text-white">
                        <span className="text-2xl mr-3">🔍</span>
                        SEO Keywords
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {generatedIdeas.keywords.map((keyword, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-red-900 text-red-300 rounded-full text-sm hover:bg-red-800 transition-colors cursor-pointer"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                      <button className="mt-4 text-sm text-red-400 hover:text-red-300">
                        Copy all keywords
                      </button>
                    </div>

                    {/* Hashtag Suggestions */}
                    <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 shadow-sm">
                      <h4 className="text-xl font-semibold mb-6 flex items-center text-white">
                        <span className="text-2xl mr-3">#</span>
                        Hashtag Suggestions
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {generatedIdeas.hashtags.map((hashtag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-red-900 text-red-300 rounded-full text-sm hover:bg-red-800 transition-colors cursor-pointer"
                          >
                            {hashtag}
                          </span>
                        ))}
                      </div>
                      <button className="mt-4 text-sm text-red-400 hover:text-red-300">
                        Copy all hashtags
                      </button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                      <span>📝</span>
                      <span>Create Video Script</span>
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                      <span>🎨</span>
                      <span>Generate Thumbnail</span>
                    </button>
                    <button className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2">
                      <span>🔄</span>
                      <span>Generate More Ideas</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Trending Videos Content */}
          {activeTab === 'trending' && (
            <div className="space-y-6">
              {/* Header with Category Filters */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-white flex items-center">
                      <span className="text-3xl mr-3">🔥</span>
                      Trending Videos
                    </h3>
                    <p className="text-gray-400">Discover what's hot on YouTube right now</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          selectedCategory === category
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Trending Videos Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredVideos.map((video) => (
                  <div key={video.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gradient-to-br from-red-900 to-red-800 flex items-center justify-center">
                      <span className="text-4xl">{video.thumbnail}</span>
                      <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </div>
                      <div className="absolute top-2 left-2">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                          video.trendScore >= 95 ? 'bg-red-500 text-white' :
                          video.trendScore >= 90 ? 'bg-orange-500 text-white' :
                          'bg-yellow-500 text-black'
                        }`}>
                          🔥 {video.trendScore}
                        </span>
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-4">
                      <h4 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-red-400 transition-colors text-white">
                        {video.title}
                      </h4>

                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-6 h-6 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-xs font-semibold text-white">
                          {video.channelAvatar}
                        </div>
                        <span className="text-xs text-gray-400 hover:text-gray-300 transition-colors">
                          {video.channel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                        <span>{video.views} views</span>
                        <span>{video.uploadedAt}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <span className="text-red-500">❤️</span>
                          <span className="text-xs text-gray-400">{video.likes}</span>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          video.category === 'Technology' ? 'bg-blue-900 text-blue-300' :
                          video.category === 'Gaming' ? 'bg-green-900 text-green-300' :
                          video.category === 'Education' ? 'bg-purple-900 text-purple-300' :
                          video.category === 'Entertainment' ? 'bg-pink-900 text-pink-300' :
                          video.category === 'Lifestyle' ? 'bg-yellow-900 text-yellow-300' :
                          video.category === 'Music' ? 'bg-indigo-900 text-indigo-300' :
                          'bg-slate-700 text-gray-300'
                        }`}>
                          {video.category}
                        </span>
                      </div>
                    </div>

                    {/* Hover Actions */}
                    <div className="px-4 pb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1">
                          <span>📊</span>
                          <span>Analyze</span>
                        </button>
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 px-3 rounded-lg transition-colors flex items-center justify-center space-x-1">
                          <span>📝</span>
                          <span>Ideas</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center">
                <button className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
                  Load More Videos
                </button>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {activeTab !== 'dashboard' && activeTab !== 'generator' && activeTab !== 'trending' && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="text-xl font-semibold mb-2 capitalize text-white">{activeTab} Page</h3>
                <p className="text-gray-400">This section is under development</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
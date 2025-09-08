'use client';

import { useState } from 'react';
import { MessageSquare, Star, ThumbsUp, Filter, Search, Clock, Trash, Edit } from 'lucide-react';

// Tipe untuk data komentar
type Comment = {
  id: number;
  user: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
  replies: number;
  status: 'published' | 'pending';
};

const CommentPage = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'published' | 'pending'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      user: 'Sarah Johnson',
      avatar: '/api/placeholder/50/50',
      rating: 5,
      comment: 'Desain website baru Apple sangat intuitif dan mudah digunakan. Saya suka bagaimana kategori produk disusun dengan rapi.',
      date: '25 Apr 2025',
      likes: 24,
      replies: 3,
      status: 'published'
    },
    {
      id: 2,
      user: 'Ahmad Fauzi',
      avatar: '/api/placeholder/50/50',
      rating: 4,
      comment: 'Proses checkout sangat cepat dan efisien. Namun, saya berharap ada lebih banyak pilihan metode pembayaran lokal.',
      date: '24 Apr 2025',
      likes: 18,
      replies: 2,
      status: 'published'
    },
    {
      id: 3,
      user: 'Dewi Kusuma',
      avatar: '/api/placeholder/50/50',
      rating: 3,
      comment: 'Halaman spesifikasi produk sangat informatif, tetapi saya kesulitan menemukan informasi tentang garansi di Indonesia.',
      date: '23 Apr 2025',
      likes: 7,
      replies: 1,
      status: 'published'
    },
    {
      id: 4,
      user: 'Budi Santoso',
      avatar: '/api/placeholder/50/50',
      rating: 5,
      comment: 'Aplikasi web Apple sangat responsif di semua perangkat saya. Pengalaman pengguna konsisten baik di desktop maupun mobile.',
      date: '22 Apr 2025',
      likes: 32,
      replies: 5,
      status: 'published'
    },
    {
      id: 5,
      user: 'Rina Marlina',
      avatar: '/api/placeholder/50/50',
      rating: 2,
      comment: 'Saya mengalami beberapa masalah saat mencoba melihat status pesanan saya. Halaman status pesanan sering kali error.',
      date: '21 Apr 2025',
      likes: 4,
      replies: 2,
      status: 'pending'
    }
  ]);

  // Filter comments based on active tab and search query
  const filteredComments = comments.filter((comment) => {
    const matchesSearch = comment.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           comment.user.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'pending') return comment.status === 'pending' && matchesSearch;
    if (activeTab === 'published') return comment.status === 'published' && matchesSearch;

    return false;
  });

  // Handle comment status change
  const handleStatusChange = (id: number, newStatus: 'published' | 'pending') => {
    setComments(comments.map(comment =>
      comment.id === id ? { ...comment, status: newStatus } : comment
    ));
  };

  // Handle comment deletion
  const handleDelete = (id: number) => {
    setComments(comments.filter(comment => comment.id !== id));
  };

  // Rating component
  const RatingStars = ({ rating }: { rating: number }) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  // Comment card component
  const CommentCard = ({ comment }: { comment: Comment }) => {
    return (
      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center">
            <img src={comment.avatar} alt={comment.user} className="w-10 h-10 rounded-full mr-3" />
            <div>
              <h3 className="font-semibold">{comment.user}</h3>
              <div className="flex items-center text-sm text-gray-500">
                <Clock size={14} className="mr-1" />
                <span>{comment.date}</span>
              </div>
            </div>
          </div>
          <RatingStars rating={comment.rating} />
        </div>

        <p className="my-3 text-gray-700">{comment.comment}</p>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center space-x-4">
            <button className="flex items-center text-gray-500 hover:text-blue-500">
              <ThumbsUp size={16} className="mr-1" />
              <span>{comment.likes}</span>
            </button>
            <button className="flex items-center text-gray-500 hover:text-blue-500">
              <MessageSquare size={16} className="mr-1" />
              <span>{comment.replies}</span>
            </button>
          </div>

          <div className="flex space-x-2">
            <button className="p-1 text-gray-500 hover:text-blue-500" title="Edit">
              <Edit size={16} />
            </button>
            {comment.status === 'pending' ? (
              <button
                onClick={() => handleStatusChange(comment.id, 'published')}
                className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded hover:bg-green-200"
              >
                Publish
              </button>
            ) : (
              <button
                onClick={() => handleStatusChange(comment.id, 'pending')}
                className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200"
              >
                Pending
              </button>
            )}
            <button
              onClick={() => handleDelete(comment.id)}
              className="p-1 text-gray-500 hover:text-red-500"
              title="Delete"
            >
              <Trash size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4">
          <h2 className="text-xl font-bold text-gray-800">Apple Feedback</h2>
          <p className="text-sm text-gray-500">Admin Dashboard</p>
        </div>

        <nav className="mt-6">
          <button
            className={`flex items-center px-4 py-3 w-full text-left ${activeTab === 'all' ? 'bg-gray-100 border-l-4 border-blue-500' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            <MessageSquare size={18} className="mr-3 text-gray-600" />
            <span className='text-gray-700'>All Comments</span>
            <span className="ml-auto bg-gray-200 text-gray-700 rounded-full px-2 py-0.5 text-xs">
              {comments.length}
            </span>
          </button>

          <button
            className={`flex items-center px-4 py-3 w-full text-left ${activeTab === 'published' ? 'bg-gray-100 border-l-4 border-blue-500' : ''}`}
            onClick={() => setActiveTab('published')}
          >
            <ThumbsUp size={18} className="mr-3 text-gray-600" />
            <span className='text-gray-700 pl-1'>Published</span>
            <span className="ml-auto bg-green-100 text-green-700 rounded-full px-2 py-0.5 text-xs">
              {comments.filter(c => c.status === 'published').length}
            </span>
          </button>

          <button
            className={`flex items-center px-4 py-3 w-full text-left ${activeTab === 'pending' ? 'bg-gray-100 border-l-4 border-blue-500' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            <Clock size={18} className="mr-3 text-gray-600" />
            <span className='pl-1 text-gray-700'>Pending</span>
            <span className="ml-auto bg-yellow-100 text-yellow-700 rounded-full px-2 py-0.5 text-xs">
              {comments.filter(c => c.status === 'pending').length}
            </span>
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">User Comments & Feedback</h1>
          <p className="text-gray-600">Manage and respond to customer comments about your Apple website</p>
        </div>

        {/* Search and filter */}
        <div className="flex mb-6 space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-700" size={18} />
            <input
              type="text"
              placeholder="Search comments..."
              className="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <button className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-50">
            <Filter size={18} className="mr-2 text-gray-600" />
            <span className='text-gray-700'>Filter</span>
          </button>
        </div>

        {/* Comments list */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">
              {activeTab === 'all' ? 'All Comments' :
                activeTab === 'published' ? 'Published Comments' : 'Pending Comments'}
            </h2>
            <span className="text-gray-500 text-sm">{filteredComments.length} comments</span>
          </div>

          {filteredComments.length > 0 ? (
            filteredComments.map(comment => (
              <CommentCard key={comment.id} comment={comment} />
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              No comments found
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CommentPage;

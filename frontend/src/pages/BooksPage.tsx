import { useEffect, useState } from 'react';
import api from '../api/axios';
import { LogOut, BookOpen, Search, Library, CheckCircle, XCircle, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

interface Author {
  id: number;
  name: string;
}

interface Book {
  id: number;
  title: string;
  isAvailable: boolean;
  author: { name: string };
  borrowedBy?: { id: number };
}

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]); // Store authors for the dropdown
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', isbn: '', authorId: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchBooks = async (query = '') => {
    setLoading(true);
    try {
      const res = await api.get(`/books?search=${query}`);
      setBooks(res.data);
    } catch (err) {
      toast.error("Failed to load books");
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  // Fetch authors so we can show them in the dropdown
  const fetchAuthors = async () => {
    try {
      const res = await api.get('/authors');
      setAuthors(res.data);
    } catch (err) {
      console.error("Failed to load authors");
    }
  };

  useEffect(() => { 
    fetchBooks(); 
    fetchAuthors();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchBooks(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const handleBorrow = async (id: number) => {
    try {
      await api.patch(`/books/${id}/borrow`);
      toast.success("Book borrowed!");
      fetchBooks(search);
    } catch (err) {
      toast.error("Failed to borrow.");
    }
  };

  const handleReturn = async (id: number) => {
    try {
      await api.patch(`/books/${id}/return`);
      toast.success("Book returned!");
      fetchBooks(search);
    } catch (err) {
      toast.error("Failed to return.");
    }
  };

  const handleCreateBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title || !newBook.isbn || !newBook.authorId) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/books', {
        title: newBook.title,
        isbn: newBook.isbn,
        authorId: Number(newBook.authorId) // Convert string to number
      });
      toast.success("Book added successfully!");
      setIsModalOpen(false); // Close modal
      setNewBook({ title: '', isbn: '', authorId: '' }); // Reset form
      fetchBooks(search); // Refresh list
    } catch (err) {
      toast.error("Failed to create book.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    toast('Logged out', { icon: '👋' });
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans relative">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-20 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-600/30">
            <Library size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900">LibraryOS</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm font-bold text-gray-700 hidden md:block">{user.name}</span>
          <button onClick={logout} className="p-2 hover:bg-red-50 text-gray-500 hover:text-red-500 rounded-full transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 md:p-8">
        {/* Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Books</h1>
            <p className="text-gray-500">Explore our collection and manage your loans.</p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:w-80">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input 
                type="text"
                placeholder="Search by title..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {/* ADD BOOK BUTTON */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-gray-900 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-black transition-colors flex items-center gap-2 shadow-lg shadow-gray-900/20"
            >
              <Plus size={20} /> <span className="hidden sm:inline">Add Book</span>
            </button>
          </div>
        </div>

        {/* Book Grid (Same as before) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
             [...Array(4)].map((_, i) => (
               <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 animate-pulse">
                 <div className="h-40 bg-gray-200 rounded-xl mb-4"></div>
                 <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                 <div className="h-4 bg-gray-200 rounded w-1/2"></div>
               </div>
             ))
          ) : books.map((book) => (
              <div key={book.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="h-40 bg-gradient-to-br from-blue-500 to-purple-600 p-6 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 group-hover:bg-white/0 transition-colors"></div>
                  <BookOpen className="text-white/80 group-hover:scale-110 transition-transform duration-500" size={48} />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">{book.title}</h3>
                    <p className="text-sm text-gray-500 font-medium">by {book.author.name}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${book.isAvailable ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                      {book.isAvailable ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {book.isAvailable ? 'Available' : 'Borrowed'}
                    </span>
                    {book.isAvailable ? (
                      <button onClick={() => handleBorrow(book.id)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-blue-600/20 shadow-lg">Borrow</button>
                    ) : book.borrowedBy?.id === user.id && (
                      <button onClick={() => handleReturn(book.id)} className="text-gray-600 hover:text-red-600 text-sm font-semibold px-2">Return</button>
                    )}
                  </div>
                </div>
              </div>
          ))}
        </div>
      </main>

      {/* MODAL Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm transition-all">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-bold text-xl text-gray-900">Add New Book</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleCreateBook} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Book Title</label>
                <input 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  placeholder="e.g. The Great Gatsby"
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ISBN</label>
                <input 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  placeholder="e.g. 978-0-123456-78-9"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                <select 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white"
                  value={newBook.authorId}
                  onChange={(e) => setNewBook({...newBook, authorId: e.target.value})}
                >
                  <option value="">Select an author...</option>
                  {authors.map(author => (
                    <option key={author.id} value={author.id}>{author.name}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">Don't see the author? Add them in the API or Seed.</p>
              </div>

              <div className="pt-2 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-black font-medium disabled:opacity-70"
                >
                  {isSubmitting ? 'Saving...' : 'Create Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
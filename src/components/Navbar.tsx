import React from 'react';
import { Menu, X, Rocket, Github, LogOut, User as UserIcon } from 'lucide-react';
import { auth, githubProvider } from '../lib/firebase';
import { signInWithPopup, signOut, User } from 'firebase/auth';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [user, setUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => setUser(u));
    return unsub;
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, githubProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="bg-[#6A0DAD] p-2 rounded-xl">
              <Rocket className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-sans font-black tracking-tighter text-[#6A0DAD]">
              RITUAL
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#6A0DAD] transition-all">Beranda</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#6A0DAD] transition-all">Cari Mentor</a>
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-full border border-purple-100">
                  <img src={user.photoURL || ''} alt="" className="w-6 h-6 rounded-full" />
                  <span className="text-sm font-semibold text-[#6A0DAD]">{user.displayName?.split(' ')[0]}</span>
                </div>
                <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-black transition-all shadow-lg shadow-gray-200"
              >
                <Github className="w-4 h-4" />
                Login Mentor
              </button>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-6 flex flex-col gap-4">
          <a href="#" className="text-lg font-medium text-gray-600">Beranda</a>
          <a href="#" className="text-lg font-medium text-gray-600">Cari Mentor</a>
          <hr className="border-gray-50" />
          {user ? (
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#6A0DAD]">{user.displayName}</span>
              <button onClick={handleLogout} className="text-red-500 flex items-center gap-2">
                <LogOut className="w-5 h-5" /> Logout
              </button>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl flex items-center justify-center gap-2"
            >
              <Github className="w-5 h-5" /> Login dengan GitHub
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

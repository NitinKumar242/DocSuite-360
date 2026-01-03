import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Scissors, Minimize2, Lock, User, Menu, Home, Layers, Settings, Shield, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tools = [
  { name: 'Merge PDF', href: '/tools/merge-pdf', icon: Layers },
  { name: 'Split PDF', href: '/tools/split-pdf', icon: Scissors },
  { name: 'Compress PDF', href: '/tools/compress-pdf', icon: Minimize2 },
  { name: 'Protect PDF', href: '/tools/protect-pdf', icon: Lock },
  { name: 'PDF to Image', href: '/tools/pdf-to-image', icon: ImageIcon },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="bg-white border-r border-slate-200 flex-shrink-0 flex flex-col h-full shadow-lg z-10"
          >
            <div className="p-6 border-b border-slate-100">
              <Link href="/" className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg text-white">
                   <FileText size={24} />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-800">PDF Suite<span className="text-blue-600">.</span></span>
              </Link>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
              <Link href="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${pathname === '/' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                <Home size={18} />
                Dashboard
              </Link>

              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Tools
              </div>

              {tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${pathname === tool.href ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                >
                  <tool.icon size={18} />
                  {tool.name}
                </Link>
              ))}

              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Settings
              </div>
               <Link href="/about" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${pathname === '/about' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                <User size={18} />
                Developer
              </Link>
            </nav>

             <div className="p-4 border-t border-slate-100">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                   <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                      NK
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <p className="text-sm font-medium text-slate-900 truncate">Nitin Kumar</p>
                      <p className="text-xs text-slate-500 truncate">Full Stack Dev</p>
                   </div>
                </div>
             </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-20 sticky top-0">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-4">
             <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">Log in</Link>
             <Link href="/auth/register" className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm shadow-blue-200 transition-all hover:shadow-md hover:shadow-blue-300">Sign up</Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-10 relative">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

"use client";
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Layers, Scissors, Minimize2, Lock, Image as ImageIcon, Wand2, FileText, Settings, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const tools = [
  { name: 'Merge PDF', description: 'Combine multiple PDFs into one unified document.', icon: Layers, href: '/tools/merge-pdf', color: 'bg-blue-500' },
  { name: 'Split PDF', description: 'Extract pages from your PDF or save each page as a separate PDF.', icon: Scissors, href: '/tools/split-pdf', color: 'bg-orange-500' },
  { name: 'Compress PDF', description: 'Reduce the file size of your PDF while maintaining quality.', icon: Minimize2, href: '/tools/compress-pdf', color: 'bg-green-500' },
  { name: 'Protect PDF', description: 'Encrypt your PDF with a password to prevent unauthorized access.', icon: Lock, href: '/tools/protect-pdf', color: 'bg-purple-500' },
  { name: 'PDF to Image', description: 'Convert each page of your PDF into JPG or PNG images.', icon: ImageIcon, href: '/tools/pdf-to-image', color: 'bg-pink-500' },
  { name: 'Image to PDF', description: 'Convert images to PDF securely.', icon: FileText, href: '/tools/image-to-pdf', color: 'bg-indigo-500' },
];

export default function Home() {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto py-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            All the PDF tools you need <br/>
            <span className="text-blue-600">in one place.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            A powerful, secure, and easy-to-use suite of PDF utilities for professionals, students, and businesses.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 + 0.2 }}
            >
              <Link href={tool.href} className="block group h-full">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                  <div className={`w-12 h-12 rounded-xl ${tool.color} text-white flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}>
                    <tool.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{tool.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{tool.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="py-12 border-t border-slate-200 mt-12">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                 <Shield className="w-8 h-8 mx-auto text-blue-600 mb-3" />
                 <h4 className="font-bold text-slate-900">Secure & Encrypted</h4>
                 <p className="text-sm text-slate-500 mt-1">Files are transferred via 256-bit SSL encryption and deleted automatically.</p>
              </div>
              <div>
                 <Wand2 className="w-8 h-8 mx-auto text-blue-600 mb-3" />
                 <h4 className="font-bold text-slate-900">Smart Processing</h4>
                 <p className="text-sm text-slate-500 mt-1">Advanced algorithms ensure the best quality and smallest file size.</p>
              </div>
              <div>
                 <Settings className="w-8 h-8 mx-auto text-blue-600 mb-3" />
                 <h4 className="font-bold text-slate-900">Fully Featured</h4>
                 <p className="text-sm text-slate-500 mt-1">Merge, split, compress, convert, rotate, unlock and watermark PDFs.</p>
              </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}

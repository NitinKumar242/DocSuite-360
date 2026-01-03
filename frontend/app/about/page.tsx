"use client";
import Layout from '@/components/Layout';
import Image from 'next/image';
import { Mail, Phone, MapPin, Instagram, Github, Linkedin, Globe } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
           <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
              <div className="absolute -bottom-16 left-10">
                 <div className="w-32 h-32 rounded-full border-4 border-white bg-white shadow-md overflow-hidden flex items-center justify-center text-4xl font-bold text-blue-600">
                    NK
                    {/* Placeholder for developer image. In real app, use Image component with src */}
                    {/* <Image src="/developer1.png" width={128} height={128} alt="Nitin Kumar" /> */}
                 </div>
              </div>
           </div>

           <div className="pt-20 px-10 pb-10">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <h1 className="text-3xl font-bold text-slate-900">Nitin Kumar</h1>
                    <p className="text-blue-600 font-medium text-lg">App, Web & Game Developer | Prompt Engineer</p>
                    <p className="text-slate-500 text-sm mt-1">25-CE-112</p>
                 </div>
                 <div className="flex gap-3">
                    <a href="https://instagram.com/sannyasinitin" target="_blank" className="p-2 bg-slate-100 rounded-full text-slate-600 hover:text-pink-600 hover:bg-pink-50 transition-colors">
                       <Instagram size={20} />
                    </a>
                    {/* Add other social links if available */}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                 <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-800 border-b pb-2">Contact Information</h3>

                    <div className="flex items-start gap-3">
                       <Mail className="text-blue-500 mt-1" size={20} />
                       <div>
                          <p className="text-sm font-semibold text-slate-900">Email</p>
                          <a href="mailto:nitinkumar.dev.xyz@gmail.com" className="text-slate-600 hover:text-blue-600 block">nitinkumar.dev.xyz@gmail.com</a>
                          <a href="mailto:nitin1998kumarxyz@gmail.com" className="text-slate-600 hover:text-blue-600 block">nitin1998kumarxyz@gmail.com</a>
                       </div>
                    </div>

                    <div className="flex items-start gap-3">
                       <Phone className="text-blue-500 mt-1" size={20} />
                       <div>
                          <p className="text-sm font-semibold text-slate-900">Phone</p>
                          <p className="text-slate-600">+91 7033027779</p>
                       </div>
                    </div>

                    <div className="flex items-start gap-3">
                       <MapPin className="text-blue-500 mt-1" size={20} />
                       <div>
                          <p className="text-sm font-semibold text-slate-900">Address</p>
                          <p className="text-slate-600">
                             Gidhauna Baghi, Bhelwa,<br/>
                             East Champaran, Bihar 01,<br/>
                             845403
                          </p>
                       </div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-800 border-b pb-2">About Me</h3>
                    <p className="text-slate-600 leading-relaxed">
                       I am a passionate Full Stack Developer specializing in building high-quality, scalable web applications.
                       With expertise in modern frameworks like Next.js and Python, I create solutions that solve real-world problems.
                       This PDF Tool Suite is a testament to my commitment to delivering enterprise-grade software.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}

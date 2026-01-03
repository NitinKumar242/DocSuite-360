"use client";
import { useState } from 'react';
import Layout from '@/components/Layout';
import FileUploader from '@/components/FileUploader';
import { Minimize2, ArrowRight, Download, RefreshCw, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function CompressPDF() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCompress = async () => {
    if (!file) {
        setError("Please select a file to compress.");
        return;
    }
    setIsProcessing(true);
    setError(null);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/tools/compress', formData, {
        responseType: 'blob',
        headers: {
            'Content-Type': 'multipart/form-data',
        },
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      setDownloadUrl(url);
    } catch (err) {
      setError("An error occurred while compressing your file. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Minimize2 size={32} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Compress PDF File</h1>
            <p className="text-slate-500 mt-2">Reduce file size while optimizing for maximal quality.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="mb-8">
                <FileUploader
                    multiple={false}
                    onFilesSelected={(selectedFiles) => {
                        setFile(selectedFiles[0] || null);
                        setDownloadUrl(null);
                        setError(null);
                    }}
                />
            </div>

            {error && (
                <motion.div initial={{opacity:0, height: 0}} animate={{opacity: 1, height: 'auto'}} className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-3">
                    <AlertCircle size={20} />
                    {error}
                </motion.div>
            )}

            <div className="flex justify-center">
                {!downloadUrl ? (
                    <button
                        onClick={handleCompress}
                        disabled={!file || isProcessing}
                        className={`
                            flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-bold transition-all
                            ${file && !isProcessing
                                ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-200 hover:shadow-green-300 transform hover:-translate-y-1'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'}
                        `}
                    >
                        {isProcessing ? (
                            <>
                                <RefreshCw className="animate-spin" /> Processing...
                            </>
                        ) : (
                            <>
                                Compress PDF <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                ) : (
                    <motion.a
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        href={downloadUrl}
                        download={`compressed_${file?.name}`}
                        className="flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-1 transition-all"
                    >
                        <Download size={20} /> Download Compressed PDF
                    </motion.a>
                )}
            </div>
        </div>
      </div>
    </Layout>
  );
}

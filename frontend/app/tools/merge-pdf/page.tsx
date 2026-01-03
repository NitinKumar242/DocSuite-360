"use client";
import { useState } from 'react';
import Layout from '@/components/Layout';
import FileUploader from '@/components/FileUploader';
import { Layers, ArrowRight, Download, RefreshCw, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function MergePDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleMerge = async () => {
    if (files.length < 2) {
        setError("Please select at least 2 files to merge.");
        return;
    }
    setIsProcessing(true);
    setError(null);
    setDownloadUrl(null);

    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    try {
      const response = await axios.post('http://localhost:8000/tools/merge', formData, {
        responseType: 'blob',
        headers: {
            'Content-Type': 'multipart/form-data',
        },
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      setDownloadUrl(url);
    } catch (err) {
      setError("An error occurred while merging your files. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Layers size={32} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Merge PDF Files</h1>
            <p className="text-slate-500 mt-2">Combine multiple PDFs into one unified document in seconds.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="mb-8">
                <FileUploader
                    multiple={true}
                    onFilesSelected={(selectedFiles) => {
                        setFiles(selectedFiles);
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
                        onClick={handleMerge}
                        disabled={files.length < 2 || isProcessing}
                        className={`
                            flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-bold transition-all
                            ${files.length >= 2 && !isProcessing
                                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-1'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'}
                        `}
                    >
                        {isProcessing ? (
                            <>
                                <RefreshCw className="animate-spin" /> Processing...
                            </>
                        ) : (
                            <>
                                Merge PDFs <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                ) : (
                    <motion.a
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        href={downloadUrl}
                        download="merged_document.pdf"
                        className="flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-bold bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-200 hover:shadow-green-300 transform hover:-translate-y-1 transition-all"
                    >
                        <Download size={20} /> Download Merged PDF
                    </motion.a>
                )}
            </div>
        </div>

        {/* SEO Content / Instructions */}
        <div className="mt-12 prose prose-slate max-w-none">
            <h3>How to merge PDF files online:</h3>
            <ol>
                <li>Select the PDF files you want to combine.</li>
                <li>Drag and drop them into the upload area.</li>
                <li>Reorder the files if needed (Feature coming soon).</li>
                <li>Click 'Merge PDFs' to start processing.</li>
                <li>Download your merged document instantly.</li>
            </ol>
        </div>
      </div>
    </Layout>
  );
}

import { useState } from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { Uploader } from '@/components/Uploader';
import { AnalysisLoader } from '@/components/AnalysisLoader';
import { ResultSection } from '@/components/ResultSection';
import { analyzeImage, PlagiarismResult } from '@/services/plagiarismService';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PlagiarismResult | null>(null);

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setResult(null);

    // Frontend logging as per requirements
    console.log('%c[Frontend] Initiating analysis...', 'color: #10b981; font-weight: bold');
    console.log('%c[Frontend] Uploading image...', 'color: #10b981');
    
    try {
      // simulate the analysis process with built-in delays
      const analysisResult = await analyzeImage(file);
      
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('An error occurred during image analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900 uppercase">
                Image Plagiarism <span className="text-blue-600">Detection System</span>
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        {/* Intro Section */}
        {!result && !isAnalyzing && (
          <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
              Protect Your Visual <br /> 
              <span className="text-blue-600">Creative Rights.</span>
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-slate-500 font-medium">
              Our advanced signature-based detection system scans millions of digital records to ensure your visual content remains original and authentic.
            </p>
          </div>
        )}

        {/* Action Area */}
        <div className="flex flex-col items-center gap-12">
          {!isAnalyzing && !result && (
            <>
              <Uploader onFileSelect={setFile} selectedFile={file} />
              
              {file && (
                <button
                  onClick={handleAnalyze}
                  className="group relative px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-200"
                >
                  <span className="flex items-center gap-2">
                    Start Detection Scan
                  </span>
                </button>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-8">
                {[
                  { title: "Signature Matching", desc: "Compare unique pixel signatures against our massive internal database." },
                  { title: "Metadata Audit", desc: "Deep extraction and verification of hidden image metadata and EXIF data." },
                  { title: "Fast Processing", desc: "Get comprehensive results within seconds using our optimized scan engine." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {isAnalyzing && (
            <div className="w-full flex justify-center py-12">
              <AnalysisLoader />
            </div>
          )}

          {result && (
            <ResultSection result={result} onReset={reset} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50 grayscale">
             <ShieldCheck className="w-6 h-6 text-slate-900" />
             <span className="font-black text-lg">Image Plagiarism Detection System</span>
          </div>
          <p className="text-sm text-slate-400 font-medium">
            © 2026 Image Plagiarism Detection System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
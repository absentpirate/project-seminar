import React from 'react';
import { AlertCircle, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import { PlagiarismResult } from '@/services/plagiarismService';

interface ResultSectionProps {
  result: PlagiarismResult;
  onReset: () => void;
}

export const ResultSection: React.FC<ResultSectionProps> = ({ result, onReset }) => {
  const isHighRisk = result.score > 50;
  
  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className={`p-8 ${isHighRisk ? "bg-red-50" : "bg-green-50"} flex flex-col items-center border-b border-gray-100`}>
          <div className="mb-4">
            {isHighRisk ? (
              <AlertCircle className="w-16 h-16 text-red-500" />
            ) : (
              <CheckCircle2 className="w-16 h-16 text-green-500" />
            )}
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-1">Analysis Complete</h2>
          <p className="text-gray-500 font-medium">Internal database scan finished</p>
        </div>

        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <span className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Similarity Score</span>
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 - (364.4 * result.score) / 100}
                    className={`transition-all duration-1000 ease-out ${
                      isHighRisk ? "text-red-500" : "text-green-500"
                    }`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-3xl font-black ${isHighRisk ? "text-red-600" : "text-green-600"}`}>
                    {result.score}%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Detection Status</span>
              <div className={`text-2xl font-bold mb-4 ${isHighRisk ? "text-red-600" : "text-green-600"}`}>
                {result.status}
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-700 leading-relaxed">
                    {isHighRisk 
                      ? "Multiple visual patterns were found that closely resemble existing entries in our database. We recommend further review."
                      : "No significant visual matches were found in our signature database. The image appears to be relatively unique."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {result.matchingImages.length > 0 && (
            <div className="mb-12">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                Matching Images Found
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">{result.matchingImages.length} Matches</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {result.matchingImages.map((img, idx) => (
                  <div key={idx} className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200">
                    <img 
                      src={img} 
                      alt={`Match ${idx + 1}`} 
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="p-2 bg-white rounded-full text-gray-900 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-center">
            <button
              onClick={onReset}
              className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              Analyze Another Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

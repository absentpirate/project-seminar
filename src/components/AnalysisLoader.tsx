import React, { useEffect, useState } from 'react';
import { Loader2, Search, Database, Fingerprint, BarChart3, CheckCircle2, ShieldCheck, Globe, Cpu } from 'lucide-react';

const LOG_MESSAGES = [
  { text: "Uploading image...", icon: Loader2 },
  { text: "Extracting file metadata...", icon: Search },
  { text: "Scanning internal database...", icon: Globe },
  { text: "Comparing image signatures...", icon: Fingerprint },
  { text: "Running similarity evaluation...", icon: Cpu },
  { text: "Generating plagiarism score...", icon: BarChart3 },
  { text: "Analysis complete.", icon: CheckCircle2 },
];

export const AnalysisLoader: React.FC = () => {
  const [activeLogIndex, setActiveLogIndex] = useState(0);

  useEffect(() => {
    const totalDuration = 9000; // Match the total delay in plagiarismService (~9s)
    const intervalTime = totalDuration / LOG_MESSAGES.length;

    const interval = setInterval(() => {
      setActiveLogIndex((prev) => (prev < LOG_MESSAGES.length - 1 ? prev + 1 : prev));
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-2xl border border-gray-100 shadow-xl p-8 flex flex-col items-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-25" />
        <div className="relative bg-blue-50 p-6 rounded-full">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-6">Analyzing Image</h3>
      
      <div className="w-full space-y-3">
        {LOG_MESSAGES.map((log, index) => {
          const Icon = log.icon;
          const isActive = index === activeLogIndex;
          const isCompleted = index < activeLogIndex;
          
          return (
            <div 
              key={index}
              className={`flex items-center gap-3 transition-all duration-300 ${
                isActive ? "text-blue-600 opacity-100 translate-x-1" : 
                isCompleted ? "text-green-600 opacity-70" : "text-gray-300 opacity-50"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "animate-pulse" : ""}`} />
              <span className="text-sm font-medium">{log.text}</span>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-600 transition-all duration-500 ease-out"
          style={{ width: `${((activeLogIndex + 1) / LOG_MESSAGES.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

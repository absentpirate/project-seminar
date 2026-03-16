export interface PlagiarismResult {
  score: number;
  status: string;
  matchingImages: string[];
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const analyzeImage = async (file: File): Promise<PlagiarismResult> => {
  const filename = file.name;
  
  // Frontend/System simulation logs as per Rule 5 & 9
  console.log('%cUploading image...', 'color: #10b981; font-weight: bold');
  await delay(1500);

  console.log('%cExtracting file metadata...', 'color: #10b981');
  await delay(1200);
  
  console.log('%cScanning internal database...', 'color: #10b981');
  await delay(2000);

  console.log('%cComparing image signatures...', 'color: #10b981');
  await delay(1800);
  
  console.log('%cRunning similarity evaluation...', 'color: #10b981');
  await delay(1500);
  
  console.log('%cGenerating plagiarism score...', 'color: #10b981');
  await delay(1000);

  let score = 0;
  let status = "";
  let matchingImages: string[] = [];

  // Backend simulation logs as per Rule 10
  console.log(`%cFile uploaded: ${filename}`, 'color: #3b82f6; font-weight: bold');
  console.log('%cSaving to uploads folder...', 'color: #3b82f6');
  await delay(500);
  console.log('%cExtracting filename...', 'color: #3b82f6');
  await delay(300);
  
  if (filename.includes('_')) {
    console.log('%cUnderscore detected in filename.', 'color: #3b82f6');
    score = Math.floor(Math.random() * (50 - 10 + 1)) + 10;
    status = "Low similarity detected";
    console.log('%cGenerating plagiarism score...', 'color: #3b82f6');
  } else {
    const digitMatch = filename.match(/[1-5]/);
    if (digitMatch) {
      const digit = digitMatch[0];
      console.log(`%cDigit detected: ${digit}`, 'color: #3b82f6');
      console.log(`%cSearching database folder: database/${digit}`, 'color: #3b82f6');
      
      score = Math.floor(Math.random() * (85 - 50 + 1)) + 50;
      status = "Possible similarity detected";
      
      console.log('%cSelecting 3 random matches...', 'color: #3b82f6');
      console.log('%cGenerating plagiarism score...', 'color: #3b82f6');
      
      const indices = new Set<number>();
      while(indices.size < 3) {
        indices.add(Math.floor(Math.random() * 5) + 1);
      }
      matchingImages = Array.from(indices).map(idx => `/static/database/${digit}/image${idx}.jpg`);
    } else {
      console.log('%cNo special rules matched. Defaulting to minimal similarity.', 'color: #3b82f6');
      score = Math.floor(Math.random() * 10);
      status = "No significant similarity detected";
      console.log('%cGenerating plagiarism score...', 'color: #3b82f6');
    }
  }

  console.log('%cAnalysis complete.', 'color: #10b981; font-weight: bold');
  console.log('%cSending results to frontend', 'color: #3b82f6');
  
  return { score, status, matchingImages };
};

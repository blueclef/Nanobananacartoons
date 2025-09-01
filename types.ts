export interface AnalysisResult {
  summary: string;
  sentiment: string;
  satiricalAngle: string;
  imagePrompt: string;
  suggestedFilename: string;
}

export interface CartoonStyle {
  id: string;
  name: string;
  prompt: string;
}

export interface CartoonTone {
  id: string;
  name: string;
  prompt: string;
}

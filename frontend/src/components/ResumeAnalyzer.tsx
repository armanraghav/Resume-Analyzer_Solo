import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { SkillsSelector } from './SkillsSelector';
import { ResultsDisplay, AnalysisResult } from './ResultsDisplay';
import { 
  Upload, 
  FileText, 
  Briefcase, 
  Zap, 
  AlertCircle, 
  RefreshCw,
  Sparkles,
  Brain,
  Target,
  Rocket,
  Star,
  Crown,
  Bolt,
  CheckCircle2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FormData {
  resumeText: string;
  jobDescriptionText: string;
  skillsList: string[];
}

interface LoadingState {
  isLoading: boolean;
  stage: string;
}

export const ResumeAnalyzer: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    resumeText: '',
    jobDescriptionText: '',
    skillsList: []
  });
  
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: false,
    stage: ''
  });
  const [error, setError] = useState<string>('');
  const [particleCount, setParticleCount] = useState(0);
  
  const { toast } = useToast();

  // Animated background particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticleCount(prev => (prev + 1) % 20);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalyze = async () => {
    if (!formData.resumeText.trim()) {
      toast({
        title: "Missing Resume",
        description: "Please paste your resume text to continue.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.jobDescriptionText.trim()) {
      toast({
        title: "Missing Job Description",
        description: "Please paste the job description to analyze.",
        variant: "destructive"
      });
      return;
    }

    setError('');
    setLoadingState({ isLoading: true, stage: 'Initializing analysis...' });

    try {
      // Simulate different loading stages
      const stages = [
        'Parsing resume content...',
        'Analyzing job requirements...',
        'Matching skills and experience...',
        'Generating insights and recommendations...',
        'Finalizing analysis...'
      ];

      for (let i = 0; i < stages.length; i++) {
        setLoadingState({ isLoading: true, stage: stages[i] });
        await new Promise(resolve => setTimeout(resolve, 800));
      }

      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume_text: formData.resumeText,
          job_description_text: formData.jobDescriptionText,
          skills_list: formData.skillsList
        })
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.status} ${response.statusText}`);
      }

      const analysisResults: AnalysisResult = await response.json();
      setResults(analysisResults);
      
      toast({
        title: "Analysis Complete! 🎉",
        description: `Your resume scored ${Math.round(analysisResults.resume_score * 100)}% match with this position.`,
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      toast({
        title: "Analysis Failed",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setLoadingState({ isLoading: false, stage: '' });
    }
  };

  const handleReset = () => {
    setFormData({
      resumeText: '',
      jobDescriptionText: '',
      skillsList: []
    });
    setResults(null);
    setError('');
    setLoadingState({ isLoading: false, stage: '' });
    
    toast({
      title: "Reset Complete",
      description: "All fields have been cleared. Ready for new analysis!",
    });
  };

  const isFormValid = formData.resumeText.trim() && formData.jobDescriptionText.trim();

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200"></div>
      
      {/* Professional Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl shadow-lg">
              <Brain className="h-10 w-10" />
            </div>
            <div className="text-center">
              <h1 className="text-4xl font-bold text-slate-800">
                CareerAssist
              </h1>
              <p className="text-sm font-medium text-slate-600 uppercase tracking-wider mt-1">
                AI-Powered Resume Analysis
              </p>
            </div>
          </div>
          <p className="text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Transform your resume with intelligent analysis and actionable insights. 
            Get professional recommendations to enhance your career prospects.
          </p>
        </div>

        {!results ? (
          /* Input Form */
          <div className="space-y-6">
            <Card className="shadow-lg bg-white border border-slate-200">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-800">
                  <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg">
                    <Rocket className="h-5 w-5 text-white" />
                  </div>
                  Resume Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Resume Text Input */}
                <div className="space-y-3">
                  <Label htmlFor="resume-text" className="text-base font-semibold text-slate-700 flex items-center gap-2">
                    <div className="p-1 bg-blue-600 rounded">
                      <Upload className="h-4 w-4 text-white" />
                    </div>
                    Resume Content
                  </Label>
                  <Textarea
                    id="resume-text"
                    placeholder="Paste your complete resume text here. Include your experience, skills, education, and achievements..."
                    value={formData.resumeText}
                    onChange={(e) =>
                      setFormData(prev => ({ ...prev, resumeText: e.target.value }))
                    }
                    className="min-h-[200px] text-sm leading-relaxed bg-white border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500/20"
                    disabled={loadingState.isLoading}
                  />
                  <div className="text-xs text-slate-600">
                    {formData.resumeText.length} characters
                  </div>
                </div>

                <Separator className="bg-slate-200" />

                {/* Job Description Input */}
                <div className="space-y-3">
                  <Label htmlFor="job-text" className="text-base font-semibold text-slate-700 flex items-center gap-2">
                    <div className="p-1 bg-blue-600 rounded">
                      <Briefcase className="h-4 w-4 text-white" />
                    </div>
                    Job Description
                  </Label>
                  <Textarea
                    id="job-text"
                    placeholder="Paste the complete job description here. Include requirements, responsibilities, and qualifications..."
                    value={formData.jobDescriptionText}
                    onChange={(e) =>
                      setFormData(prev => ({ ...prev, jobDescriptionText: e.target.value }))
                    }
                    className="min-h-[200px] text-sm leading-relaxed bg-white border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500/20"
                    disabled={loadingState.isLoading}
                  />
                  <div className="text-xs text-slate-600">
                    {formData.jobDescriptionText.length} characters
                  </div>
                </div>

                <Separator className="bg-slate-200" />

                {/* Skills Selector */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold text-slate-700 flex items-center gap-2">
                    <div className="p-1 bg-blue-600 rounded">
                      <Target className="h-4 w-4 text-white" />
                    </div>
                    Additional Skills
                  </Label>
                  <SkillsSelector
                    skills={formData.skillsList}
                    onSkillsChange={(skills) =>
                      setFormData(prev => ({ ...prev, skillsList: skills }))
                    }
                    placeholder="Add relevant skills (e.g., Python, React, AWS, etc.)"
                  />
                </div>

                {/* Error Display */}
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Button
                    onClick={handleAnalyze}
                    disabled={!isFormValid || loadingState.isLoading}
                    className="flex-1 h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    {loadingState.isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        <span>{loadingState.stage}</span>
                      </>
                    ) : (
                      <>
                        <Bolt className="h-5 w-5 mr-2" />
                        Analyze Resume
                      </>
                    )}
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    disabled={loadingState.isLoading}
                    className="sm:w-auto h-12 border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all duration-300"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Results Display */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Analysis Complete
                </h2>
              </div>
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex items-center gap-2 border border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                <Rocket className="h-4 w-4" />
                New Analysis
              </Button>
            </div>
            
            <ResultsDisplay results={results} />
          </div>
        )}
      </div>
    </div>
  );
};
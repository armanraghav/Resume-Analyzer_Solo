import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Target,
  MessageCircle,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Zap
} from 'lucide-react';

export interface AnalysisResult {
  parsed_resume: {
    skills: string[];
    experience: Array<{
      title: string;
      company: string;
      duration: string;
      description?: string;
    }>;
    education: Array<{
      degree: string;
      institution: string;
      year?: string;
    }>;
    contact?: {
      name?: string;
      email?: string;
      phone?: string;
    };
  };
  parsed_job_description: {
    skills: string[];
    requirements: string[];
    responsibilities: string[];
    title?: string;
    company?: string;
  };
  resume_score: number;
  detailed_scoring?: {
    total_score: number;
    skills_score: number;
    experience_score: number;
    education_score: number;
    skill_match_percentage: number;
    experience_alignment: string;
    education_fit: string;
    overall_assessment: string;
  };
  llm_insights: {
    strengths: string[];
    gaps: string[];
    recommendations: string[];
    interview_questions: string[];
    detailed_analysis?: {
      skill_match_percentage: number;
      experience_alignment: string;
      education_fit: string;
      overall_assessment: string;
    };
  };
}

interface ResultsDisplayProps {
  results: AnalysisResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  // Safely access nested properties with fallbacks
  const resumeData = results.parsed_resume || {} as AnalysisResult['parsed_resume'];
  const jobData = results.parsed_job_description || {} as AnalysisResult['parsed_job_description'];
  const insights = results.llm_insights || {} as AnalysisResult['llm_insights'];
  
  const resumeSkills = resumeData.skills || [];
  const resumeExperience = resumeData.experience || [];
  const resumeEducation = resumeData.education || [];
  const resumeContact = resumeData.contact || {};
  
  const jobSkills = jobData.skills || [];
  const jobRequirements = jobData.requirements || [];
  const jobResponsibilities = jobData.responsibilities || [];
  
  const strengths = insights.strengths || [];
  const gaps = insights.gaps || [];
  const recommendations = insights.recommendations || [];
  const interviewQuestions = insights.interview_questions || [];
  
  const scoreColor = results.resume_score >= 0.8 ? 'success' : 
                    results.resume_score >= 0.6 ? 'warning' : 'destructive';
                    
  const scorePercentage = Math.round(results.resume_score * 100);
  
  // Get detailed scoring data
  const detailedScoring = results.detailed_scoring;
  const detailedAnalysis = insights.detailed_analysis;

  return (
    <div className="space-y-6">
      {/* Score Overview */}
      <Card className="shadow-lg bg-white border border-slate-200">
        <CardHeader className="text-center border-b border-slate-200">
          <CardTitle className="flex items-center justify-center gap-3 text-xl font-semibold text-slate-800">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            Resume Match Score
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6 py-8">
          <div className="space-y-4">
            <div className="text-5xl font-bold text-slate-800">
              {scorePercentage}%
            </div>
            <Progress 
              value={scorePercentage} 
              className="h-3 max-w-md mx-auto bg-slate-200"
            />
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
            ${scoreColor === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
              scoreColor === 'warning' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
              'bg-red-100 text-red-800 border border-red-200'}`}>
            {scoreColor === 'success' ? <CheckCircle2 className="h-4 w-4" /> :
             <AlertCircle className="h-4 w-4" />}
            {scoreColor === 'success' ? 'Excellent Match' :
             scoreColor === 'warning' ? 'Good Match' : 'Needs Improvement'}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Scoring Breakdown */}
      {detailedScoring && (
        <Card className="shadow-lg bg-white border border-slate-200">
          <CardHeader className="border-b border-slate-200">
            <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-800">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg">
                <Target className="h-5 w-5 text-white" />
              </div>
              Detailed Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="py-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Skills Analysis */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-slate-600 uppercase tracking-wide">Skills Match</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700 text-sm">Match Percentage</span>
                    <span className="font-semibold text-lg text-blue-600">{Math.round(detailedScoring.skill_match_percentage)}%</span>
                  </div>
                  <Progress value={detailedScoring.skill_match_percentage} className="h-2 bg-slate-200" />
                </div>
              </div>

              {/* Experience Analysis */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-slate-600 uppercase tracking-wide">Experience Alignment</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700 text-sm">Alignment</span>
                    <span className="font-semibold text-lg text-blue-600">{detailedScoring.experience_alignment}</span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Based on experience relevance to job requirements
                  </div>
                </div>
              </div>

              {/* Education Analysis */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-slate-600 uppercase tracking-wide">Education Fit</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700 text-sm">Fit Level</span>
                    <span className="font-semibold text-lg text-blue-600">{detailedScoring.education_fit}</span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Educational background relevance
                  </div>
                </div>
              </div>

              {/* Overall Assessment */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-slate-600 uppercase tracking-wide">Overall Assessment</h4>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-slate-700 leading-relaxed text-sm">{detailedScoring.overall_assessment}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabbed Content */}
      <Card className="shadow-lg bg-white border border-slate-200">
        <CardHeader className="border-b border-slate-200">
          <CardTitle className="flex items-center gap-3 text-xl font-semibold text-slate-800">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg">
              <Zap className="h-5 w-5 text-white" />
            </div>
            AI-Powered Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="py-6">
          <Tabs defaultValue="insights" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-slate-100 border border-slate-200">
              <TabsTrigger value="insights" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm">
                <Target className="h-4 w-4" />
                Insights
              </TabsTrigger>
              <TabsTrigger value="resume" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm">
                <User className="h-4 w-4" />
                Resume Data
              </TabsTrigger>
              <TabsTrigger value="job" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm">
                <Briefcase className="h-4 w-4" />
                Job Requirements
              </TabsTrigger>
            </TabsList>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Strengths */}
            <Card className="shadow-md bg-white border border-slate-200">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="flex items-center gap-3 text-slate-800 font-semibold">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  </div>
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="py-4">
                <ul className="space-y-3">
                  {strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                      <span className="text-slate-700 text-sm leading-relaxed">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Gaps */}
            <Card className="shadow-md bg-white border border-slate-200">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="flex items-center gap-3 text-slate-800 font-semibold">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-orange-600" />
                  </div>
                  Areas for Improvement
                </CardTitle>
              </CardHeader>
              <CardContent className="py-4">
                <ul className="space-y-3">
                  {gaps.map((gap, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                      <span className="text-slate-700 text-sm leading-relaxed">{gap}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card className="shadow-md bg-white border border-slate-200">
            <CardHeader className="border-b border-slate-200">
              <CardTitle className="flex items-center gap-3 text-slate-800 font-semibold">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Award className="h-5 w-5 text-blue-600" />
                </div>
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="py-4">
              <ul className="space-y-3">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100 hover:bg-blue-100 transition-all duration-200">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-slate-700 text-sm leading-relaxed">{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Interview Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Potential Interview Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-60">
                <div className="space-y-3">
                  {interviewQuestions.map((question, index) => (
                    <div key={index} className="p-3 border rounded-lg bg-gradient-hero">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">
                          Q{index + 1}
                        </div>
                        <p className="text-sm font-medium">{question}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resume" className="space-y-4">
          {/* Contact Info */}
          {resumeContact && Object.keys(resumeContact).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {resumeContact.name && (
                  <p><span className="font-medium">Name:</span> {resumeContact.name}</p>
                )}
                {resumeContact.email && (
                  <p><span className="font-medium">Email:</span> {resumeContact.email}</p>
                )}
                {resumeContact.phone && (
                  <p><span className="font-medium">Phone:</span> {resumeContact.phone}</p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resumeExperience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4 pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h4 className="font-semibold">{exp.title}</h4>
                      <Badge variant="outline">{exp.duration}</Badge>
                    </div>
                    <p className="text-muted-foreground font-medium">{exp.company}</p>
                    {exp.description && (
                      <p className="text-sm mt-2">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {resumeEducation.map((edu, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 bg-accent/30 rounded-lg">
                    <div>
                      <p className="font-semibold">{edu.degree}</p>
                      <p className="text-muted-foreground">{edu.institution}</p>
                    </div>
                    {edu.year && <Badge variant="secondary">{edu.year}</Badge>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills Found</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {resumeSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="job" className="space-y-4">
          {/* Job Title & Company */}
          {(jobData.title || jobData.company) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Position Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {jobData.title && (
                  <p><span className="font-medium">Title:</span> {jobData.title}</p>
                )}
                {jobData.company && (
                  <p><span className="font-medium">Company:</span> {jobData.company}</p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Required Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {jobSkills.map((skill, index) => (
                  <Badge key={index} 
                    variant={resumeSkills.includes(skill) ? "default" : "outline"}
                    className={resumeSkills.includes(skill) ? 
                      "bg-success text-success-foreground" : ""}
                  >
                    {skill}
                    {resumeSkills.includes(skill) && (
                      <CheckCircle2 className="ml-1 h-3 w-3" />
                    )}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {jobRequirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>Key Responsibilities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {jobResponsibilities.map((resp, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-foreground mt-2 flex-shrink-0" />
                    {resp}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
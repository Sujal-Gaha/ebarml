'use client';

import { useState } from 'react';
import { Upload, BookOpen, Sparkles, FileText, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadZone } from '@/components/upload-zone';
import { SummaryDisplay } from '@/components/summary-display';

export function BookSummarizer() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState<any>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setSummary(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsProcessing(true);
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock summary data
    setSummary({
      title: file.name.replace(/\.(pdf|epub)$/, ''),
      chapters: [
        {
          number: 1,
          title: 'Introduction to Core Concepts',
          summary:
            'This chapter introduces the fundamental principles and sets the stage for deeper exploration. It establishes the context and provides readers with essential background knowledge.',
          philosophy:
            'The author emphasizes starting with first principles - understanding the "why" before the "how". This approach helps readers build a solid foundation rather than memorizing facts.',
        },
        {
          number: 2,
          title: 'Building Blocks',
          summary:
            'Explores the essential components and how they interconnect. Provides practical examples and real-world applications to illustrate key concepts.',
          philosophy:
            'Learning is iterative. Each concept builds upon the previous one, creating a web of interconnected knowledge that becomes stronger with practice and application.',
        },
        {
          number: 3,
          title: 'Advanced Applications',
          summary:
            'Delves into complex scenarios and edge cases. Demonstrates how to apply foundational knowledge to solve challenging problems.',
          philosophy:
            'Mastery comes from understanding patterns and principles, not memorizing solutions. The goal is to develop intuition that guides decision-making.',
        },
      ],
    });

    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">BookWise AI</h1>
              <p className="text-xs text-muted-foreground">Intelligent Book Summarization</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <FileText className="w-4 h-4 mr-2" />
            History
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      {!summary && (
        <section className="container mx-auto px-4 py-16 max-w-4xl">
          <div className="text-center mb-12 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              AI-Powered Analysis
            </div>
            <h2 className="text-5xl font-bold text-balance leading-tight">
              Transform Books into
              <span className="text-primary"> Clear Insights</span>
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Upload your PDF or EPUB files and let our AI agent analyze the content, providing detailed chapter
              summaries and philosophical insights in simple, understandable language.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Chapter Summaries</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  Get concise summaries of each chapter, capturing key points and main ideas.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                  <Brain className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Philosophy Explained</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  Understand the underlying philosophy and core concepts in simple terms.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-3">
                  <Sparkles className="w-6 h-6 text-chart-2" />
                </div>
                <CardTitle className="text-lg">AI-Powered</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  Advanced AI analyzes context and extracts meaningful insights automatically.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Upload Section */}
          <Card className="border-2 border-dashed border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                Upload Your Book
              </CardTitle>
              <CardDescription>Supports PDF and EPUB formats. Maximum file size: 50MB</CardDescription>
            </CardHeader>
            <CardContent>
              <UploadZone onFileSelect={handleFileSelect} />

              {file && (
                <div className="mt-6 flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{file.name}</p>
                      <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <Button onClick={handleAnalyze} disabled={isProcessing} size="lg" className="gap-2">
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Analyze Book
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      )}

      {/* Summary Display */}
      {summary && (
        <SummaryDisplay
          summary={summary}
          onNewAnalysis={() => {
            setFile(null);
            setSummary(null);
          }}
        />
      )}
    </div>
  );
}

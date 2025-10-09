'use client';

import { BookOpen, Brain, ChevronDown, ChevronUp, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useState } from 'react';

interface Chapter {
  number: number;
  title: string;
  summary: string;
  philosophy: string;
}

interface SummaryDisplayProps {
  summary: {
    title: string;
    chapters: Chapter[];
  };
  onNewAnalysis: () => void;
}

export function SummaryDisplay({ summary, onNewAnalysis }: SummaryDisplayProps) {
  const [expandedAll, setExpandedAll] = useState(false);

  return (
    <section className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header Actions */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">{summary.title}</h2>
          <p className="text-muted-foreground">{summary.chapters.length} chapters analyzed</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={onNewAnalysis} size="sm">
            <BookOpen className="w-4 h-4 mr-2" />
            New Book
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-3">
            <CardDescription className="text-primary font-medium">Total Chapters</CardDescription>
            <CardTitle className="text-3xl text-primary">{summary.chapters.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-accent/5 border-accent/20">
          <CardHeader className="pb-3">
            <CardDescription className="text-accent font-medium">Key Insights</CardDescription>
            <CardTitle className="text-3xl text-accent">{summary.chapters.length * 2}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-chart-3/5 border-chart-3/20">
          <CardHeader className="pb-3">
            <CardDescription className="text-chart-3 font-medium">Reading Time</CardDescription>
            <CardTitle className="text-3xl text-chart-3">~15 min</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Chapters Accordion */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Chapter Summaries</CardTitle>
              <CardDescription className="mt-2">
                Detailed analysis of each chapter with philosophical insights
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setExpandedAll(!expandedAll)}>
              {expandedAll ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-2" />
                  Collapse All
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 mr-2" />
                  Expand All
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="space-y-4">
            {summary.chapters.map((chapter) => (
              <AccordionItem
                key={chapter.number}
                value={`chapter-${chapter.number}`}
                className="border border-border/50 rounded-lg px-6 bg-background/50"
              >
                <AccordionTrigger className="hover:no-underline py-5">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-primary">{chapter.number}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">{chapter.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">Chapter {chapter.number}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 pb-6 space-y-6">
                  {/* Summary Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground">Summary</h4>
                    </div>
                    <p className="text-muted-foreground leading-relaxed pl-10">{chapter.summary}</p>
                  </div>

                  {/* Philosophy Section */}
                  <div className="space-y-3 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Brain className="w-4 h-4 text-accent" />
                      </div>
                      <h4 className="font-semibold text-foreground">Key Philosophy</h4>
                    </div>
                    <p className="text-muted-foreground leading-relaxed pl-10 italic">{chapter.philosophy}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}

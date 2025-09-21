import React from 'react';
import { BookOpen, Video, Headphones, FileText, ExternalLink } from 'lucide-react';
import { QuickActionButton } from '@/components/QuickActionButton';

const resources = [
  {
    title: 'Understanding Anxiety',
    type: 'Article',
    icon: FileText,
    description: 'Comprehensive guide to recognizing and managing anxiety symptoms.',
    duration: '8 min read',
    color: 'wellness-blue'
  },
  {
    title: 'Mindfulness Meditation',
    type: 'Audio',
    icon: Headphones,
    description: 'Guided meditation sessions for stress relief and mental clarity.',
    duration: '15 min',
    color: 'wellness-teal'
  },
  {
    title: 'Coping with Depression',
    type: 'Video',
    icon: Video,
    description: 'Expert advice on recognizing signs and seeking appropriate help.',
    duration: '22 min',
    color: 'wellness-green'
  },
  {
    title: 'Sleep Hygiene Guide',
    type: 'Article',
    icon: FileText,
    description: 'Evidence-based strategies for improving sleep quality.',
    duration: '6 min read',
    color: 'wellness-green'
  }
];

const categories = [
  'Anxiety & Stress',
  'Depression',
  'Sleep Disorders',
  'Relationships',
  'Trauma & PTSD',
  'Self-Care'
];

export function ResourceHub() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="text-center mb-8">
        <div className="mb-4 flex justify-center">
          <div className="w-16 h-16 bg-wellness-teal/20 rounded-full flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-wellness-teal" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Psychoeducational Resource Hub
        </h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Access evidence-based educational materials, self-help resources, and expert guidance 
          to support your mental health journey.
        </p>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h3 className="text-lg font-heading font-semibold mb-4">Browse by Category</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((category, index) => (
            <QuickActionButton
              key={index}
              onClick={() => {}}
              variant="secondary"
            >
              {category}
            </QuickActionButton>
          ))}
        </div>
      </div>

      {/* Featured Resources */}
      <div className="mb-8">
        <h3 className="text-lg font-heading font-semibold mb-6">Featured Resources</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div 
                key={index}
                className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg hover-lift cursor-pointer group"
              >
                <div className="mb-4">
                  <div className={`w-12 h-12 bg-${resource.color}/20 rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className={`w-6 h-6 text-${resource.color}`} />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 bg-${resource.color}/10 text-${resource.color} rounded-full`}>
                    {resource.type}
                  </span>
                </div>
                
                <h4 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {resource.title}
                </h4>
                <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-foreground/50">{resource.duration}</span>
                  <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Access */}
      <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
        <div className="text-center">
          <h3 className="text-xl font-heading font-semibold mb-4">Need Immediate Resources?</h3>
          <p className="text-foreground/70 mb-6">
            Access our crisis support resources and emergency mental health information.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <QuickActionButton variant="primary" onClick={() => {}}>
              Crisis Resources
            </QuickActionButton>
            <QuickActionButton variant="wellness" onClick={() => {}}>
              Self-Help Tools
            </QuickActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { Users, MessageSquare, Heart, Star, Shield } from 'lucide-react';
import { QuickActionButton } from '@/components/QuickActionButton';

const supportGroups = [
  {
    name: 'Anxiety Support Circle',
    members: 127,
    description: 'A safe space to share experiences and coping strategies for anxiety.',
    activity: 'Active now',
    category: 'anxiety'
  },
  {
    name: 'Depression Recovery',
    members: 89,
    description: 'Peer support for those on their journey with depression.',
    activity: '12 new messages',
    category: 'depression'
  },
  {
    name: 'Mindfulness Together',
    members: 156,
    description: 'Practice mindfulness and meditation with a supportive community.',
    activity: 'Live session in 30 min',
    category: 'wellness'
  },
  {
    name: 'Student Mental Health',
    members: 203,
    description: 'Support specifically for students dealing with academic stress.',
    activity: 'New member joined',
    category: 'student'
  }
];

const features = [
  {
    icon: Shield,
    title: 'Moderated Environment',
    description: 'All groups are monitored by licensed professionals to ensure safety.'
  },
  {
    icon: Heart,
    title: 'Peer Connection',
    description: 'Connect with others who understand your experiences and challenges.'
  },
  {
    icon: MessageSquare,
    title: 'Anonymous Options',
    description: 'Choose to participate anonymously to protect your privacy.'
  }
];

export function PeerSupport() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="text-center mb-8">
        <div className="mb-4 flex justify-center">
          <div className="w-16 h-16 bg-wellness-green/20 rounded-full flex items-center justify-center">
            <Users className="w-8 h-8 text-wellness-green" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Peer Support Platform
        </h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Connect with others who understand your journey. Join moderated support groups 
          and build meaningful connections in a safe, supportive environment.
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg text-center">
              <div className="w-12 h-12 bg-wellness-green/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-wellness-green" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Support Groups */}
      <div className="mb-8">
        <h3 className="text-xl font-heading font-semibold mb-6">Active Support Groups</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {supportGroups.map((group, index) => (
            <div 
              key={index}
              className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg hover-lift cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-wellness-green/20 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-wellness-green" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                      {group.name}
                    </h4>
                    <span className="text-sm text-foreground/60">
                      {group.members} members
                    </span>
                  </div>
                </div>
                <Star className="w-4 h-4 text-foreground/40" />
              </div>
              
              <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                {group.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-wellness-green font-medium">
                  {group.activity}
                </span>
                <QuickActionButton 
                  variant="wellness" 
                  onClick={() => {}}
                  className="text-xs px-4 py-2"
                >
                  Join Group
                </QuickActionButton>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="gradient-card rounded-2xl p-8 border border-card-border shadow-lg text-center">
        <h3 className="text-xl font-heading font-semibold mb-4">Ready to Connect?</h3>
        <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
          Join our community of individuals supporting each other through mental health challenges. 
          Your journey doesn't have to be alone.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <QuickActionButton variant="primary" onClick={() => {}}>
            Browse All Groups
          </QuickActionButton>
          <QuickActionButton variant="secondary" onClick={() => {}}>
            Create New Group
          </QuickActionButton>
        </div>
      </div>
    </div>
  );
}
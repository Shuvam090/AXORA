import React from 'react';
import { Settings, Users, Activity, AlertTriangle, Shield, Database } from 'lucide-react';
import { QuickActionButton } from '@/components/QuickActionButton';

const adminStats = [
  {
    title: 'Active Users',
    value: '1,247',
    change: '+12% this month',
    icon: Users,
    color: 'wellness-blue'
  },
  {
    title: 'Sessions Today',
    value: '89',
    change: '+5 from yesterday',
    icon: Activity,
    color: 'wellness-green'
  },
  {
    title: 'Crisis Alerts',
    value: '3',
    change: 'Requires attention',
    icon: AlertTriangle,
    color: 'error'
  },
  {
    title: 'System Health',
    value: '99.9%',
    change: 'All systems operational',
    icon: Shield,
    color: 'wellness-green'
  }
];

const adminTools = [
  {
    title: 'User Management',
    description: 'Manage user accounts, permissions, and access levels',
    icon: Users,
    color: 'wellness-blue'
  },
  {
    title: 'Content Moderation',
    description: 'Review and moderate community content and support groups',
    icon: Shield,
    color: 'wellness-green'
  },
  {
    title: 'Analytics Dashboard',
    description: 'View detailed analytics and usage reports',
    icon: Activity,
    color: 'wellness-teal'
  },
  {
    title: 'Database Management',
    description: 'Manage system data and backup configurations',
    icon: Database,
    color: 'wellness-blue'
  }
];

const recentActivity = [
  { action: 'New user registration', user: 'sarah.j@email.com', time: '2 minutes ago', type: 'info' },
  { action: 'Crisis alert triggered', user: 'Anonymous User', time: '15 minutes ago', type: 'warning' },
  { action: 'Group session completed', user: 'Anxiety Support Circle', time: '1 hour ago', type: 'success' },
  { action: 'Therapist account verified', user: 'Dr. Michael Chen', time: '3 hours ago', type: 'info' },
];

export function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="text-center mb-8">
        <div className="mb-4 flex justify-center">
          <div className="w-16 h-16 bg-wellness-teal/20 rounded-full flex items-center justify-center">
            <Settings className="w-8 h-8 text-wellness-teal" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Admin Dashboard
        </h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Monitor platform activity, manage users, and ensure the smooth operation of EazeMind.
        </p>
      </div>

      {/* Admin Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {adminStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}/20 rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
                {stat.title === 'Crisis Alerts' && (
                  <div className="w-3 h-3 bg-error rounded-full animate-pulse-glow"></div>
                )}
              </div>
              
              <div className="mb-2">
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground/60">
                  {stat.title}
                </div>
              </div>
              
              <div className={`text-xs font-medium ${
                stat.title === 'Crisis Alerts' ? 'text-error' : 'text-wellness-green'
              }`}>
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Admin Tools */}
        <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
          <h3 className="text-lg font-heading font-semibold mb-6">Administrative Tools</h3>
          
          <div className="space-y-4">
            {adminTools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-sidebar-hover transition-all duration-300 cursor-pointer group"
                >
                  <div className={`w-10 h-10 bg-${tool.color}/20 rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 text-${tool.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {tool.title}
                    </div>
                    <div className="text-xs text-foreground/60">
                      {tool.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
          <h3 className="text-lg font-heading font-semibold mb-6">Recent Activity</h3>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-xl">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'warning' ? 'bg-warning' :
                  activity.type === 'success' ? 'bg-wellness-green' :
                  'bg-wellness-blue'
                }`}></div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground">
                    {activity.action}
                  </div>
                  <div className="text-xs text-foreground/60">
                    {activity.user} • {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t border-card-border">
            <QuickActionButton variant="secondary" onClick={() => {}} className="w-full">
              View All Activity
            </QuickActionButton>
          </div>
        </div>
      </div>

      {/* Crisis Management */}
      <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-heading font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-error" />
            Crisis Management
          </h3>
          <div className="flex gap-3">
            <QuickActionButton variant="primary" onClick={() => {}}>
              View Alerts
            </QuickActionButton>
            <QuickActionButton variant="wellness" onClick={() => {}}>
              Emergency Protocols
            </QuickActionButton>
          </div>
        </div>
        
        <p className="text-foreground/70 text-sm">
          Monitor and respond to crisis situations. All alerts are automatically escalated to licensed professionals 
          for immediate intervention and support.
        </p>
      </div>
    </div>
  );
}
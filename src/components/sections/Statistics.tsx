import React from 'react';
import { BarChart3, TrendingUp, Calendar, Clock, Target, Award, Coins, Star } from 'lucide-react';
import { DailyMoodCheck } from '../DailyMoodCheck';

const stats = [
  {
    title: 'Sessions Completed',
    value: '24',
    change: '+3 this week',
    trend: 'up',
    icon: Calendar,
    color: 'wellness-blue'
  },
  {
    title: 'Wellness Score',
    value: '85%',
    change: '+12% improvement',
    trend: 'up',
    icon: TrendingUp,
    color: 'wellness-green'
  },
  {
    title: 'Mindfulness Minutes',
    value: '1,240',
    change: '+180 this week',
    trend: 'up',
    icon: Clock,
    color: 'wellness-teal'
  },
  {
    title: 'MindPoints Earned',
    value: '2,350',
    change: '+150 this week',
    trend: 'up',
    icon: Coins,
    color: 'wellness-green'
  }
];

const rewardStats = [
  { label: 'Total Points', value: '2,350', icon: Coins, color: 'text-wellness-blue' },
  { label: 'This Week', value: '+150', icon: Star, color: 'text-wellness-green' },
  { label: 'Current Streak', value: '7 days', icon: TrendingUp, color: 'text-wellness-teal' },
];

const achievements = [
  { title: '7-Day Streak', description: 'Completed daily mood checks', earned: true, points: 100 },
  { title: 'First Session', description: 'Completed first AI session', earned: true, points: 50 },
  { title: 'Mindful Beginner', description: 'Completed 10 mindfulness exercises', earned: true, points: 200 },
  { title: 'Consistency Champion', description: '30 days of daily check-ins', earned: false, points: 500 },
  { title: 'Wellness Warrior', description: 'Maintained streak for 2 weeks', earned: true, points: 300 },
];

const moodData = [
  { day: 'Mon', score: 6 },
  { day: 'Tue', score: 7 },
  { day: 'Wed', score: 5 },
  { day: 'Thu', score: 8 },
  { day: 'Fri', score: 7 },
  { day: 'Sat', score: 9 },
  { day: 'Sun', score: 8 },
];

export function Statistics() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="text-center mb-8">
        <div className="mb-4 flex justify-center">
          <div className="w-16 h-16 bg-wellness-blue/20 rounded-full flex items-center justify-center">
            <BarChart3 className="w-8 h-8 text-wellness-blue" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Your Progress & Insights
        </h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Track your mental health journey with detailed insights, earn MindPoints, and celebrate your achievements.
        </p>
      </div>

      {/* Daily Mood Check */}
      <div className="mb-8">
        <DailyMoodCheck />
      </div>

      {/* Professional MindPoints Wallet Section */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2 gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
              <div className="w-8 h-8 bg-wellness-blue/20 rounded-lg flex items-center justify-center">
                <Coins className="w-5 h-5 text-wellness-blue" />
              </div>
              MindPoints Wallet
            </h3>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-wellness-green/10 to-wellness-blue/10 rounded-full border border-wellness-green/20">
              <Coins className="w-4 h-4 text-wellness-green" />
              <span className="text-sm font-bold text-wellness-green">2,350 Points</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {rewardStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center p-4 rounded-xl bg-card/50 border border-card-border/30 hover-lift transition-all duration-200">
                  <div className="flex justify-center mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-wellness-teal/10 rounded-full flex items-center justify-center">
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                  <div className="text-lg font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-foreground/60">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Coin Animation Hint */}
          <div className="mt-6 p-4 bg-gradient-to-r from-wellness-green/10 to-wellness-teal/10 rounded-xl text-center border border-wellness-green/20">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Coins className="w-5 h-5 text-wellness-green animate-bounce" />
              <span className="text-sm text-wellness-green font-medium">Keep it up!</span>
            </div>
            <div className="text-xs text-foreground/60">Complete daily mood check to earn 25 points</div>
          </div>
        </div>

        {/* Weekly Progress Ring */}
        <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg text-center">
          <div className="mb-4">
            <div className="relative w-20 h-20 mx-auto">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-wellness-blue/20 to-wellness-teal/20 border-4 border-wellness-blue/30 flex items-center justify-center">
                <span className="text-2xl font-bold text-wellness-blue">85%</span>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-wellness-green rounded-full flex items-center justify-center">
                <Star className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
          <h3 className="text-sm font-semibold text-foreground mb-1">Weekly Goal</h3>
          <p className="text-xs text-foreground/60">6 of 7 days completed</p>
          <div className="mt-3 text-xs text-wellness-green font-medium">Almost there! 🎯</div>
        </div>
      </div>

      {/* Professional Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg hover-lift">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}/20 rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
                <TrendingUp className="w-4 h-4 text-wellness-green" />
              </div>
              
              <div className="mb-2">
                <div className="text-2xl font-heading font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground/60">
                  {stat.title}
                </div>
              </div>
              
              <div className="text-xs text-wellness-green font-medium">
                {stat.change}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Mood Tracking */}
        <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
          <h3 className="text-lg font-heading font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-wellness-blue" />
            Weekly Mood Tracking
          </h3>
          
          <div className="space-y-4">
            {moodData.map((data, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground w-8">
                  {data.day}
                </span>
                <div className="flex-1 bg-card rounded-full h-3 overflow-hidden border border-card-border/30">
                  <div 
                    className="h-full bg-gradient-to-r from-wellness-blue to-wellness-green rounded-full transition-all duration-500"
                    style={{ width: `${(data.score / 10) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-foreground w-6">
                  {data.score}
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-wellness-blue/10 rounded-xl">
            <div className="text-sm text-wellness-blue font-medium">Average this week: 7.1/10</div>
            <div className="text-xs text-foreground/60 mt-1">+0.8 improvement from last week 📈</div>
          </div>
        </div>

        {/* Achievements */}
        <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg lg:col-span-2">
          <h3 className="text-lg font-heading font-semibold mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-wellness-teal" />
            Achievements & Rewards
          </h3>
          
          <div className="grid md:grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className={`flex items-center gap-3 p-4 rounded-xl transition-all hover-lift ${
                  achievement.earned 
                    ? 'bg-gradient-to-r from-wellness-green/10 to-wellness-teal/10 border border-wellness-green/20' 
                    : 'bg-card-border/20 border border-card-border/40'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  achievement.earned 
                    ? 'bg-gradient-to-br from-wellness-green to-wellness-teal text-white' 
                    : 'bg-card-border/40 text-foreground/40'
                }`}>
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className={`font-medium text-sm ${
                    achievement.earned ? 'text-foreground' : 'text-foreground/60'
                  }`}>
                    {achievement.title}
                  </div>
                  <div className="text-xs text-foreground/60">
                    {achievement.description}
                  </div>
                  <div className="mt-1">
                    {achievement.earned ? (
                      <div className="flex items-center gap-1">
                        <Coins className="w-3 h-3 text-wellness-green" />
                        <span className="text-wellness-green text-xs font-medium">
                          +{achievement.points} pts
                        </span>
                      </div>
                    ) : (
                      <div className="text-foreground/40 text-xs">
                        Earn {achievement.points} pts
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="gradient-card rounded-2xl p-8 border border-card-border shadow-lg text-center">
        <h3 className="text-xl font-heading font-semibold mb-4">Your Mental Health Journey</h3>
        <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
          You're making wonderful progress on your mental health journey. Every step forward matters, and we're proud of your commitment to your wellbeing.
        </p>
        <div className="flex flex-wrap gap-8 justify-center text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-wellness-blue">28</div>
            <div className="text-foreground/60">Days Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-wellness-green">94%</div>
            <div className="text-foreground/60">Consistency</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-wellness-teal">12</div>
            <div className="text-foreground/60">Milestones</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-wellness-green">2,350</div>
            <div className="text-foreground/60">Total MindPoints</div>
          </div>
        </div>
      </div>
    </div>
  );
}
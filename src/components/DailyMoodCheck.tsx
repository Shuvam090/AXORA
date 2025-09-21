import React, { useState } from 'react';
import { Heart, MessageCircle, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const moodEmojis = [
  { emoji: '😊', label: 'Great', value: 5, color: 'text-wellness-green' },
  { emoji: '🙂', label: 'Good', value: 4, color: 'text-wellness-blue' },
  { emoji: '😐', label: 'Okay', value: 3, color: 'text-wellness-teal' },
  { emoji: '😔', label: 'Low', value: 2, color: 'text-orange-500' },
  { emoji: '😢', label: 'Struggling', value: 1, color: 'text-red-500' },
];

export function DailyMoodCheck() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodNote, setMoodNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedMood !== null) {
      // Here you would save the mood data
      console.log('Mood saved:', { mood: selectedMood, note: moodNote, date: new Date() });
      setIsSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setSelectedMood(null);
        setMoodNote('');
      }, 3000);
    }
  };

  if (isSubmitted) {
    return (
      <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg text-center">
        <div className="w-16 h-16 bg-wellness-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-wellness-green" />
        </div>
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
          Thank you for checking in!
        </h3>
        <p className="text-foreground/70 text-sm">
          Your mood has been recorded. Remember, every day is a new opportunity.
        </p>
      </div>
    );
  }

  return (
    <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg">
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-wellness-blue/20 rounded-full flex items-center justify-center mx-auto mb-3">
          <Heart className="w-6 h-6 text-wellness-blue" />
        </div>
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
          Daily Mood Check
        </h3>
        <p className="text-foreground/70 text-sm">
          How are you feeling today? This only takes 30 seconds.
        </p>
      </div>

      {/* Mood Selection */}
      <div className="flex justify-center gap-3 mb-6">
        {moodEmojis.map((mood) => (
          <button
            key={mood.value}
            onClick={() => setSelectedMood(mood.value)}
            className={cn(
              "flex flex-col items-center p-3 rounded-xl transition-all duration-200 hover:bg-primary/5",
              selectedMood === mood.value && "bg-primary/10 border-2 border-primary/30"
            )}
          >
            <span className="text-2xl mb-1">{mood.emoji}</span>
            <span className={cn("text-xs font-medium", mood.color)}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>

      {/* Optional Note */}
      {selectedMood !== null && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="w-4 h-4 text-foreground/60" />
            <label className="text-sm font-medium text-foreground">
              What's on your mind? (optional)
            </label>
          </div>
          <textarea
            value={moodNote}
            onChange={(e) => setMoodNote(e.target.value)}
            placeholder="Share how you're feeling in one sentence..."
            className="w-full p-3 border border-card-border rounded-lg bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
            rows={2}
            maxLength={100}
          />
          <div className="text-xs text-foreground/50 mt-1">
            {moodNote.length}/100 characters
          </div>
        </div>
      )}

      {/* Submit Button */}
      {selectedMood !== null && (
        <Button
          onClick={handleSubmit}
          className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Mood Check
        </Button>
      )}
    </div>
  );
}
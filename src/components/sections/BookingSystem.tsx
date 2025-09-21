import React from 'react';
import { Shield, CheckCircle, Star, User, Globe, Clock } from 'lucide-react';
import { QuickActionButton } from '@/components/QuickActionButton';
import { useLanguage } from '@/contexts/LanguageContext';

const doctors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    languages: ["English", "Hindi", "Odia"],
    experience: "8+ years",
    rating: 4.5,
    specialization: "Clinical Psychology"
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    languages: ["English", "Hindi", "Bengali"],
    experience: "12+ years", 
    rating: 4.8,
    specialization: "Psychiatry"
  },
  {
    id: 3,
    name: "Dr. Anita Patel",
    languages: ["English", "Gujarati", "Hindi"],
    experience: "6+ years",
    rating: 4.6,
    specialization: "Family Therapy"
  },
  {
    id: 4,
    name: "Dr. Michael Chen",
    languages: ["English", "Mandarin"],
    experience: "10+ years",
    rating: 4.7,
    specialization: "Cognitive Behavioral Therapy"
  },
  {
    id: 5,
    name: "Dr. Sarah Johnson",
    languages: ["English", "Spanish"],
    experience: "15+ years",
    rating: 4.9,
    specialization: "Trauma Counseling"
  },
  {
    id: 6,
    name: "Dr. Amara Singh",
    languages: ["English", "Punjabi", "Hindi"],
    experience: "7+ years",
    rating: 4.4,
    specialization: "Adolescent Psychology"
  }
];

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {Array(fullStars).fill(0).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-wellness-light text-wellness-light" />
      ))}
      {hasHalfStar && <Star className="w-4 h-4 fill-wellness-light/50 text-wellness-light" />}
      {Array(emptyStars).fill(0).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-muted-foreground/30" />
      ))}
      <span className="text-sm font-medium text-foreground ml-1">{rating}/5</span>
    </div>
  );
};

export function BookingSystem() {
  const { t } = useLanguage();
  
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="text-center mb-8">
        <div className="mb-4 flex justify-center">
          <div className="w-16 h-16 bg-wellness-green/20 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-wellness-green" />
          </div>
        </div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          {t('available_doctors')}
        </h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          {t('find_right_professional')}
        </p>
      </div>

      {/* Privacy Assurance */}
      <div className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg mb-8">
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {[
            'End-to-end encrypted',
            'HIPAA compliant',
            'Anonymous options',
            '24/7 crisis support'
          ].map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-wellness-green flex-shrink-0" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="gradient-card rounded-2xl p-6 border border-card-border shadow-lg hover-lift">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  {doctor.name}
                </h3>
                <p className="text-sm text-foreground/70">{doctor.specialization}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-wellness-teal" />
                <span className="text-sm text-foreground">
                  {doctor.languages.join(", ")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-wellness-blue" />
                <span className="text-sm text-foreground">{doctor.experience} {t('years_experience')}</span>
              </div>

              <div className="flex items-center gap-2">
                {renderStars(doctor.rating)}
              </div>
            </div>

            <QuickActionButton 
              variant="primary" 
              onClick={() => {}} 
              className="w-full"
            >
              {t('book_appointment')}
            </QuickActionButton>
          </div>
        ))}
      </div>
    </div>
  );
}
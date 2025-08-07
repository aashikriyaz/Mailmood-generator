import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export type MoodType = 'happy' | 'formal' | 'apologetic' | 'excited' | 'friendly' | 'romantic';

interface MoodSelectorProps {
  selectedMood: MoodType;
  onMoodChange: (mood: MoodType) => void;
}

const moods = [
  { 
    id: 'happy' as MoodType, 
    label: 'Happy', 
    emoji: '😊', 
    description: 'Cheerful and positive',
    gradient: 'var(--gradient-happy)'
  },
  { 
    id: 'formal' as MoodType, 
    label: 'Formal', 
    emoji: '💼', 
    description: 'Professional and polished',
    gradient: 'var(--gradient-formal)'
  },
  { 
    id: 'apologetic' as MoodType, 
    label: 'Apologetic', 
    emoji: '🙏', 
    description: 'Sincere and understanding',
    gradient: 'var(--gradient-apologetic)'
  },
  { 
    id: 'excited' as MoodType, 
    label: 'Excited', 
    emoji: '🎉', 
    description: 'Energetic and enthusiastic',
    gradient: 'var(--gradient-excited)'
  },
  { 
    id: 'friendly' as MoodType, 
    label: 'Friendly', 
    emoji: '🤝', 
    description: 'Warm and welcoming',
    gradient: 'var(--gradient-friendly)'
  },
  { 
    id: 'romantic' as MoodType, 
    label: 'Romantic', 
    emoji: '💕', 
    description: 'Sweet and affectionate',
    gradient: 'var(--gradient-romantic)'
  }
];

export const MoodSelector = ({ selectedMood, onMoodChange }: MoodSelectorProps) => {
  const [hoveredMood, setHoveredMood] = useState<MoodType | null>(null);

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Choose Your Mood</h2>
        <p className="text-muted-foreground">Select how you're feeling to generate the perfect email tone</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {moods.map((mood) => (
          <Card
            key={mood.id}
            className={`p-4 cursor-pointer transition-all duration-300 border-2 hover:scale-105 ${
              selectedMood === mood.id 
                ? 'border-primary shadow-lg' 
                : 'border-border hover:border-primary/50'
            }`}
            style={{
              background: selectedMood === mood.id || hoveredMood === mood.id 
                ? mood.gradient 
                : undefined
            }}
            onClick={() => onMoodChange(mood.id)}
            onMouseEnter={() => setHoveredMood(mood.id)}
            onMouseLeave={() => setHoveredMood(null)}
          >
            <div className="text-center space-y-2">
              <div className="text-3xl animate-mood-float">
                {mood.emoji}
              </div>
              <h3 className={`font-semibold transition-colors ${
                selectedMood === mood.id || hoveredMood === mood.id 
                  ? 'text-white' 
                  : 'text-foreground'
              }`}>
                {mood.label}
              </h3>
              <p className={`text-sm transition-colors ${
                selectedMood === mood.id || hoveredMood === mood.id 
                  ? 'text-white/80' 
                  : 'text-muted-foreground'
              }`}>
                {mood.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
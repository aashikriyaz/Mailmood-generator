import { useState } from 'react';
import { MoodSelector, MoodType } from '@/components/MoodSelector';
import { EmailDisplay } from '@/components/EmailDisplay';
import heroImage from '@/assets/hero-image.jpg';

const Index = () => {
  const [selectedMood, setSelectedMood] = useState<MoodType>('happy');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 container mx-auto px-4 py-12 text-center">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent mb-6 animate-fade-in-up">
            MailMood Generator
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up">
            Transform your email writing with mood-based templates that perfectly capture your emotions
          </p>
          <div className="inline-block px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium animate-scale-in">
            ✨ No AI needed - Pure frontend magic ✨
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 space-y-12">
        <div className="max-w-4xl mx-auto">
          <MoodSelector 
            selectedMood={selectedMood} 
            onMoodChange={setSelectedMood} 
          />
        </div>
        
        <div className="max-w-4xl mx-auto">
          <EmailDisplay mood={selectedMood} />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Made with ❤️ for better email communication
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

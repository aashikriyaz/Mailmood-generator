import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, Check, RefreshCw } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { MoodType } from './MoodSelector';

interface EmailTemplate {
  subject: string;
  body: string;
}

interface EmailDisplayProps {
  mood: MoodType;
}

const emailTemplates: Record<MoodType, EmailTemplate[]> = {
  happy: [
    {
      subject: "Great news to share! 🌟",
      body: "Hi there!\n\nI hope this email finds you having an absolutely wonderful day! I'm thrilled to reach out and share some exciting updates with you.\n\n[Your message here]\n\nI can't wait to hear your thoughts and hope you're as excited as I am!\n\nWith lots of positive energy,\n[Your name]"
    },
    {
      subject: "Exciting update! ✨",
      body: "Hello wonderful human!\n\nI'm practically bouncing with excitement as I write this email! There's something amazing I just had to share with you.\n\n[Your message here]\n\nThis just made my day so much brighter, and I hope it does the same for you!\n\nSending sunshine your way,\n[Your name]"
    }
  ],
  formal: [
    {
      subject: "Professional correspondence",
      body: "Dear [Recipient],\n\nI hope this message finds you well. I am writing to [purpose of email].\n\n[Your message here]\n\nI would appreciate your consideration of this matter and look forward to your response at your earliest convenience.\n\nThank you for your time and attention.\n\nSincerely,\n[Your name]\n[Your title]\n[Your organization]"
    },
    {
      subject: "Follow-up on our discussion",
      body: "Dear [Recipient],\n\nThank you for taking the time to meet with me [when]. I wanted to follow up on our conversation regarding [topic].\n\n[Your message here]\n\nPlease let me know if you require any additional information or clarification.\n\nI look forward to hearing from you.\n\nBest regards,\n[Your name]"
    }
  ],
  apologetic: [
    {
      subject: "My sincere apologies",
      body: "Dear [Recipient],\n\nI hope you can forgive me for reaching out like this, but I felt it was important to address what happened.\n\nI want to sincerely apologize for [situation]. I take full responsibility for my part in this, and I understand how it may have affected you.\n\n[Your message here]\n\nI'm committed to making this right and ensuring it doesn't happen again. Please let me know how I can best move forward.\n\nWith heartfelt apologies,\n[Your name]"
    },
    {
      subject: "I owe you an apology",
      body: "Hi [Recipient],\n\nI've been thinking about our recent [interaction/situation], and I realize I need to apologize.\n\n[Your message here]\n\nI truly didn't mean for things to go this way, and I'm sorry for any inconvenience or hurt feelings I may have caused.\n\nI hope we can move past this together.\n\nSincerely sorry,\n[Your name]"
    }
  ],
  excited: [
    {
      subject: "OMG! You have to hear this! 🎉",
      body: "HEY THERE!!!\n\nI literally cannot contain my excitement right now!!! Something AMAZING just happened and you're the first person I wanted to tell!\n\n[Your message here]\n\nI'm seriously over the moon about this! Can you believe it?! I'm still pinching myself!\n\nI need to share this energy with someone - call me when you get this!\n\nBursting with excitement,\n[Your name]\n\nP.S. - I might have used too many exclamation points, but I DON'T CARE!!!"
    },
    {
      subject: "HUGE news incoming! 🚀",
      body: "My fantastic friend!\n\nBrace yourself because what I'm about to tell you is going to blow your mind! Are you sitting down? Good!\n\n[Your message here]\n\nI can hardly believe this is real! The universe is seriously amazing sometimes!\n\nI HAD to share this with you immediately!\n\nPractically vibrating with excitement,\n[Your name]"
    }
  ],
  friendly: [
    {
      subject: "Hey friend! 👋",
      body: "Hey there!\n\nHow have you been? I was just thinking about you and thought I'd drop a quick line to say hello and catch up!\n\n[Your message here]\n\nI hope everything is going wonderfully in your world. It feels like it's been ages since we last connected!\n\nWould love to hear what you've been up to lately. Maybe we can grab coffee soon?\n\nTalk soon!\n[Your name]\n\nP.S. - Hope your day is as awesome as you are! 😊"
    },
    {
      subject: "Just wanted to say hi! 🌸",
      body: "Hi lovely!\n\nI know we're both probably super busy, but I wanted to reach out and see how you're doing.\n\n[Your message here]\n\nI always enjoy our conversations and thought you might like to know that you've been on my mind.\n\nHope you're taking care of yourself and finding time for the things that make you smile.\n\nSending good vibes your way,\n[Your name]"
    }
  ],
  romantic: [
    {
      subject: "Thinking of you 💕",
      body: "My dearest [Name],\n\nAs I sit here writing this, I can't help but smile thinking about you. You have this incredible way of making even ordinary moments feel magical.\n\n[Your message here]\n\nI find myself counting down the moments until I can see you again. You bring such joy and warmth into my life.\n\nI hope you know how much you mean to me.\n\nWith all my love,\n[Your name]\n\nP.S. - Can't wait to hold you close again 💖"
    },
    {
      subject: "You make my heart skip 💝",
      body: "Sweet [Name],\n\nI woke up this morning with you on my mind and the biggest smile on my face. There's something so beautiful about starting the day thinking of someone you love.\n\n[Your message here]\n\nYou have this amazing ability to make everything better just by being you. I feel so lucky to have you in my life.\n\nMissing you more than words can say.\n\nForever yours,\n[Your name]"
    }
  ]
};

export const EmailDisplay = ({ mood }: EmailDisplayProps) => {
  const [currentTemplate, setCurrentTemplate] = useState(0);
  const [copied, setCopied] = useState(false);
  
  const templates = emailTemplates[mood];
  const template = templates[currentTemplate];

  const handleCopy = async () => {
    const emailText = `Subject: ${template.subject}\n\n${template.body}`;
    await navigator.clipboard.writeText(emailText);
    setCopied(true);
    toast({
      title: "Email copied!",
      description: "The email template has been copied to your clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRefresh = () => {
    const nextIndex = (currentTemplate + 1) % templates.length;
    setCurrentTemplate(nextIndex);
  };

  const getMoodGradient = () => {
    const gradients: Record<MoodType, string> = {
      happy: 'var(--gradient-happy)',
      formal: 'var(--gradient-formal)',
      apologetic: 'var(--gradient-apologetic)',
      excited: 'var(--gradient-excited)',
      friendly: 'var(--gradient-friendly)',
      romantic: 'var(--gradient-romantic)'
    };
    return gradients[mood];
  };

  return (
    <Card className="w-full animate-fade-in-up">
      <CardHeader 
        className="text-white relative overflow-hidden"
        style={{ background: getMoodGradient() }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <CardTitle className="flex items-center justify-between text-white">
            <span className="capitalize">{mood} Email Template</span>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRefresh}
                className="text-white hover:bg-white/20"
                title="Get another template"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="text-white hover:bg-white/20"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Subject:</label>
          <div className="p-3 bg-muted rounded-lg font-medium">
            {template.subject}
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Email Body:</label>
          <div className="p-4 bg-muted rounded-lg min-h-[300px] whitespace-pre-line font-mono text-sm leading-relaxed">
            {template.body}
          </div>
        </div>
        
        <Button 
          onClick={handleCopy} 
          className="w-full"
          style={{ background: getMoodGradient() }}
        >
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copy Email Template
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};
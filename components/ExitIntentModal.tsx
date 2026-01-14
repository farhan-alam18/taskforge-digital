import React, { useEffect, useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import Button from './Button';

const ExitIntentModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown && !sessionStorage.getItem('exitIntentShown')) {
        setIsVisible(true);
        setHasShown(true);
        sessionStorage.setItem('exitIntentShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative overflow-hidden transform transition-all scale-100">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-100 rounded-bl-full -mr-16 -mt-16 z-0"></div>
        
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-10 p-1 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative z-10 text-center">
          <div className="mx-auto w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mb-6">
            <Sparkles className="h-8 w-8 text-brand-600" />
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Wait! Don't Miss Out</h3>
          <p className="text-slate-600 mb-8">
            Get exclusive early access to our Enterprise suite. Sign up for a demo today and receive <strong>100 free MarkAssist credits</strong>.
          </p>

          <div className="space-y-4">
            <Button variant="primary" className="w-full" onClick={() => setIsVisible(false)}>
              Claim My 100 Free Credits
            </Button>
            <button 
              onClick={() => setIsVisible(false)}
              className="text-sm text-slate-400 hover:text-slate-600 font-medium"
            >
              No thanks, I'll explore on my own
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentModal;
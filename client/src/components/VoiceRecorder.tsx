import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, MicOff, Square, Play, Pause } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

// TypeScript interface for Speech Recognition
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface VoiceRecorderProps {
  onTranscriptionUpdate: (text: string) => void;
  isRecording: boolean;
  onRecordingStateChange: (isRecording: boolean) => void;
}

export default function VoiceRecorder({ 
  onTranscriptionUpdate, 
  isRecording, 
  onRecordingStateChange 
}: VoiceRecorderProps) {
  const [recognition, setRecognition] = useState<any>(null);
  const [isSupported, setIsSupported] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing'>('idle');
  const intervalRef = useRef<number>();

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'bn-BD'; // Bengali Bangladesh
      
      recognition.onstart = () => {
        setStatus('listening');
        // Simulate audio level animation
        intervalRef.current = window.setInterval(() => {
          setAudioLevel(Math.random() * 100);
        }, 100);
      };
      
      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }
        
        onTranscriptionUpdate(finalTranscript || interimTranscript);
      };
      
      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error:', event.error);
        setStatus('idle');
        onRecordingStateChange(false);
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
        }
      };
      
      recognition.onend = () => {
        setStatus('idle');
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
        }
        setAudioLevel(0);
      };
      
      setRecognition(recognition);
    }

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [onTranscriptionUpdate, onRecordingStateChange]);

  const startRecording = () => {
    if (recognition && !isRecording) {
      recognition.start();
      onRecordingStateChange(true);
    }
  };

  const stopRecording = () => {
    if (recognition && isRecording) {
      recognition.stop();
      onRecordingStateChange(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  if (!isSupported) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <div className="text-muted-foreground mb-4">
            দুঃখিত, আপনার ব্রাউজার ভয়েস রিকগনিশন সাপোর্ট করে না।
          </div>
          <Badge variant="destructive">
            Not Supported
          </Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <div className="flex flex-col items-center gap-6">
          {/* Status Badge */}
          <Badge 
            variant={status === 'listening' ? 'default' : 'secondary'} 
            className={status === 'listening' ? 'bg-success' : ''}
            data-testid="status-badge"
          >
            {status === 'idle' && 'প্রস্তুত'}
            {status === 'listening' && 'শুনছি...'}
            {status === 'processing' && 'প্রক্রিয়াকরণ...'}
          </Badge>

          {/* Audio Level Visualization */}
          {status === 'listening' && (
            <div className="flex items-center gap-1 h-8" data-testid="audio-level-display">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 bg-success transition-all duration-100 ${
                    audioLevel > i * 10 ? 'h-8' : 'h-2'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Record Button */}
          <Button
            onClick={toggleRecording}
            size="icon"
            variant={isRecording ? "destructive" : "default"}
            className={`w-20 h-20 rounded-full ${
              isRecording ? 'animate-pulse bg-destructive' : 'bg-primary hover:bg-primary/90'
            }`}
            data-testid={isRecording ? "button-stop-recording" : "button-start-recording"}
          >
            {isRecording ? (
              <Square className="w-8 h-8" />
            ) : (
              <Mic className="w-8 h-8" />
            )}
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            {isRecording 
              ? 'রেকর্ডিং থামাতে ক্লিক করুন' 
              : 'বাংলায় কথা বলার জন্য ক্লিক করুন'
            }
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
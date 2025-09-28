import { useState } from 'react';
import Header from '@/components/Header';
import VoiceRecorder from '@/components/VoiceRecorder';
import TextEditor from '@/components/TextEditor';
import { ThemeProvider, useTheme } from '@/components/ThemeProvider';

function HomeContent() {
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const { theme, toggleTheme } = useTheme();

  const handleTranscriptionUpdate = (text: string) => {
    setTranscript(text);
  };

  const handleRecordingStateChange = (recording: boolean) => {
    setIsRecording(recording);
  };

  const handleTextChange = (text: string) => {
    setCurrentText(text);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 space-y-6">
        <Header 
          isDarkMode={theme === 'dark'} 
          onThemeToggle={toggleTheme} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <VoiceRecorder
              onTranscriptionUpdate={handleTranscriptionUpdate}
              isRecording={isRecording}
              onRecordingStateChange={handleRecordingStateChange}
            />
          </div>
          
          <div className="space-y-4">
            <TextEditor
              transcript={transcript}
              onTextChange={handleTextChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="voice-typing-theme">
      <HomeContent />
    </ThemeProvider>
  );
}
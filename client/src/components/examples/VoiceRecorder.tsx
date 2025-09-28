import VoiceRecorder from '../VoiceRecorder';
import { useState } from 'react';

export default function VoiceRecorderExample() {
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleTranscriptionUpdate = (text: string) => {
    console.log('Transcription updated:', text);
    setTranscript(text);
  };

  const handleRecordingStateChange = (recording: boolean) => {
    console.log('Recording state changed:', recording);
    setIsRecording(recording);
  };

  return (
    <div className="p-6">
      <VoiceRecorder
        onTranscriptionUpdate={handleTranscriptionUpdate}
        isRecording={isRecording}
        onRecordingStateChange={handleRecordingStateChange}
      />
      {transcript && (
        <div className="mt-4 p-4 bg-muted rounded-md">
          <p className="text-sm text-muted-foreground">Current transcript:</p>
          <p>{transcript}</p>
        </div>
      )}
    </div>
  );
}
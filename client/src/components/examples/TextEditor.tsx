import TextEditor from '../TextEditor';
import { useState } from 'react';

export default function TextEditorExample() {
  const [currentText, setCurrentText] = useState('');
  
  // Mock transcript for demonstration
  const mockTranscript = 'এটি একটি নমুনা বাংলা টেক্সট ';

  const handleTextChange = (text: string) => {
    console.log('Text changed:', text);
    setCurrentText(text);
  };

  return (
    <div className="p-6 max-w-4xl">
      <TextEditor
        transcript={mockTranscript}
        onTextChange={handleTextChange}
      />
    </div>
  );
}
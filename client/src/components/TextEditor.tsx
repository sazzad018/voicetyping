import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Copy, Download, Trash2, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface TextEditorProps {
  transcript: string;
  onTextChange: (text: string) => void;
}

export default function TextEditor({ transcript, onTextChange }: TextEditorProps) {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (transcript) {
      setText(prev => prev + transcript);
    }
  }, [transcript]);

  useEffect(() => {
    onTextChange(text);
    
    // Update counts
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setWordCount(words);
    setCharCount(text.length);
  }, [text, onTextChange]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "কপি সম্পন্ন",
        description: "টেক্সট ক্লিপবোর্ডে কপি হয়েছে।",
      });
    } catch (error) {
      console.error('Copy failed:', error);
      toast({
        title: "কপি ব্যর্থ",
        description: "টেক্সট কপি করতে সমস্যা হয়েছে।",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `voice-typing-${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast({
      title: "ডাউনলোড সম্পন্ন",
      description: "ফাইল ডাউনলোড হয়েছে।",
    });
  };

  const handleClear = () => {
    setText('');
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
    
    toast({
      title: "সাফ করা হয়েছে",
      description: "সব টেক্সট মুছে ফেলা হয়েছে।",
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            টেক্সট এডিটর
          </CardTitle>
          <div className="flex gap-2">
            <Badge variant="outline" data-testid="text-word-count">
              {wordCount} শব্দ
            </Badge>
            <Badge variant="outline" data-testid="text-char-count">
              {charCount} অক্ষর
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="এখানে আপনার বাংলা টেক্সট দেখা যাবে। আপনি চাইলে সরাসরি টাইপ করতে পারেন..."
          className="min-h-[300px] text-base leading-relaxed resize-none"
          data-testid="textarea-content"
        />
        
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={handleCopy}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
            disabled={!text.trim()}
            data-testid="button-copy"
          >
            <Copy className="w-4 h-4" />
            কপি
          </Button>
          
          <Button
            onClick={handleDownload}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
            disabled={!text.trim()}
            data-testid="button-download"
          >
            <Download className="w-4 h-4" />
            ডাউনলোড
          </Button>
          
          <Button
            onClick={handleClear}
            variant="destructive"
            size="sm"
            className="flex items-center gap-2"
            disabled={!text.trim()}
            data-testid="button-clear"
          >
            <Trash2 className="w-4 h-4" />
            সাফ করুন
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
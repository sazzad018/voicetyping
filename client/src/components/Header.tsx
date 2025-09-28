import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic2, Sun, Moon, Settings } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  isDarkMode: boolean;
  onThemeToggle: () => void;
}

export default function Header({ isDarkMode, onThemeToggle }: HeaderProps) {
  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Mic2 className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-semibold">
                ভয়েস টাইপিং
              </h1>
            </div>
            <Badge variant="secondary" className="text-xs">
              বাংলা
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              onClick={onThemeToggle}
              variant="ghost"
              size="icon"
              className="w-9 h-9"
              data-testid="button-theme-toggle"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9"
              data-testid="button-settings"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mt-2">
          বাংলায় কথা বলুন এবং তাৎক্ষণিক টেক্সটে রূপান্তরিত হোক
        </p>
      </CardContent>
    </Card>
  );
}
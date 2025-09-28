import { ThemeProvider, useTheme } from '../ThemeProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

function ThemeToggleDemo() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <Card className="w-full max-w-md">
      <CardContent className="p-6">
        <div className="text-center space-y-4">
          <p>Current theme: <strong>{theme}</strong></p>
          <Button onClick={toggleTheme}>
            Toggle to {theme === 'light' ? 'dark' : 'light'} mode
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="demo-theme">
      <div className="p-6 bg-background text-foreground">
        <ThemeToggleDemo />
      </div>
    </ThemeProvider>
  );
}
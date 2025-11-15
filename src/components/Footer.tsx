import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Arpana B. All rights reserved.
          </p>
          
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            Made with <Heart className="h-4 w-4 text-primary fill-primary animate-float" /> in Nepal
          </p>
        </div>
      </div>
    </footer>
  );
}

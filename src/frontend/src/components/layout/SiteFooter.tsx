import { Heart } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-display font-semibold mb-3">Our Mission</h3>
            <p className="text-sm text-muted-foreground">
              Raising awareness about India's endangered species and inspiring action to protect our incredible wildlife heritage for future generations.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-display font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/species" className="hover:text-primary transition-colors">
                  Species Directory
                </a>
              </li>
              <li>
                <a href="/how-to-help" className="hover:text-primary transition-colors">
                  How to Help
                </a>
              </li>
              <li>
                <a href="/resources" className="hover:text-primary transition-colors">
                  Resources
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-display font-semibold mb-3">Get Involved</h3>
            <p className="text-sm text-muted-foreground">
              Every action counts. Learn how you can contribute to wildlife conservation efforts across India.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            © 2026. Built with <Heart className="inline h-4 w-4 text-destructive fill-destructive" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

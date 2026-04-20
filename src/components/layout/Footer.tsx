import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-sm leading-none">M</span>
              </div>
              <span className="font-bold text-lg tracking-tight">MindMitra</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Talk Freely. No Judgment. Completely Anonymous. A safe space for your thoughts.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#how-it-works" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link href="/#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/book" className="hover:text-primary transition-colors">Book a Session</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MindMitra. All rights reserved.
          </p>
          <div className="text-xs text-muted-foreground/80 bg-muted px-4 py-2 rounded-lg max-w-2xl text-center md:text-right">
            <strong>Disclaimer:</strong> We are not licensed therapists or medical professionals. This platform is for emotional support, active listening, and companionship only. If you are in a crisis, please contact your local emergency services.
          </div>
        </div>
      </div>
    </footer>
  );
}

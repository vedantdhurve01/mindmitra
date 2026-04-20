import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-bold text-xl leading-none">M</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">MindMitra</span>
        </Link>
        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How it works</Link>
          <Link href="/#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          <Link href="/#reviews" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Reviews</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="hidden sm:inline-flex" asChild>
            <Link href="/admin">Admin</Link>
          </Button>
          <Button asChild className="rounded-full shadow-md hover:shadow-lg transition-all duration-300">
            <Link href="/book">Talk Now</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

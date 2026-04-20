import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-md dark:bg-black/70">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-black tracking-tighter text-black dark:text-white">
            ORQESTRA
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/privacy-policy" className="hover:text-black/70 dark:hover:text-white/70 transition-colors">Privacy</Link>
          <Link href="/terms-of-service" className="hover:text-black/70 dark:hover:text-white/70 transition-colors">Terms</Link>
          <Link href="mailto:main.orqestra@gmail.com" className="rounded-full bg-black px-5 py-2 text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90 transition-all">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}

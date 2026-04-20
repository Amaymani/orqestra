import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-gray-200 bg-white py-12 dark:border-white/10 dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="mb-6 block text-2xl font-black tracking-tighter">
              ORQESTRA
            </Link>
            <p className="max-w-xs text-sm text-gray-600 dark:text-gray-400">
              India's first integrated OS for the Creative Economy. Building the future of workflow and collaboration.
            </p>
          </div>
          
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-black dark:text-white">Legal</h3>
            <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/privacy-policy" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</Link>
              </li>
              <li>
                <Link href="/data-deletion" className="hover:text-black dark:hover:text-white transition-colors">Data Deletion</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-black dark:text-white">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="mailto:main.orqestra@gmail.com" className="hover:text-black dark:hover:text-white transition-colors">
                  main.orqestra@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-gray-100 pt-8 dark:border-white/5">
          <p className="text-center text-xs text-gray-500 dark:text-gray-500">
            Copyright © {currentYear} Orqestra - All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

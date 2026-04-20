import Link from "next/link";

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 sm:pt-32 sm:pb-48">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h1 className="text-5xl font-black tracking-tight text-black sm:text-7xl dark:text-white">
              Building India's first <br />
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Integrated OS
              </span> <br />
              for the Creative Economy
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
              Orqestra is the backbone for the creative industry. Manage campaigns, 
              streamline workflows, and scale your creative business with powerful 
              tools built for the modern age.
            </p>
            <div className="mt-12 flex items-center justify-center gap-x-6">
              <Link
                href="mailto:main.orqestra@gmail.com"
                className="rounded-full bg-black px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 active:scale-95 dark:bg-white dark:text-black"
              >
                Get Started
              </Link>
              <Link
                href="#features"
                className="text-sm font-bold leading-6 text-black dark:text-white"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background Decorative Element */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 sm:py-32 bg-gray-50 dark:bg-zinc-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl dark:text-white">
              Everything you need to run your creative business
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              A unified platform that connects brands, agencies, and creators in a single ecosystem.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-5xl sm:mt-20 lg:mt-24">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {[
                {
                  name: "Workflow Management",
                  description: "Streamline your creative processes from ideation to delivery with automated workflows.",
                  icon: "⚡",
                },
                {
                  name: "Unified Collaboration",
                  description: "A single space for brands, creators, and agencies to collaborate seamlessly.",
                  icon: "🤝",
                },
                {
                  name: "Deep Analytics",
                  description: "Insightful data to help you understand your performance and scale effectively.",
                  icon: "📊",
                },
              ].map((feature) => (
                <div key={feature.name} className="flex flex-col bg-white p-8 rounded-3xl shadow-sm ring-1 ring-gray-200 dark:bg-zinc-900 dark:ring-white/10 transition-transform hover:-translate-y-1">
                  <dt className="text-xl font-bold leading-7 text-black dark:text-white">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 dark:bg-zinc-800 text-2xl">
                      {feature.icon}
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative isolate overflow-hidden bg-black px-6 py-24 text-center shadow-2xl rounded-3xl sm:px-16 dark:bg-zinc-900">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to revolutionize your creative workflow?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Join the first integrated operating system for India's creative economy.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="mailto:main.orqestra@gmail.com"
                className="rounded-full bg-white px-8 py-4 text-sm font-bold text-black shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </Link>
            </div>
            {/* Background pattern */}
            <svg
              viewBox="0 0 1024 1024"
              className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
              aria-hidden="true"
            >
              <circle cx={512} cy={512} r={512} fill="url(#pattern)" fillOpacity="0.7" />
              <defs>
                <radialGradient id="pattern">
                  <stop stopColor="#7775D6" />
                  <stop offset={1} stopColor="#E935C1" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}

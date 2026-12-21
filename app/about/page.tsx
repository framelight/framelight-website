import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Nav } from '../components/Nav';

const description =
  'Meet Yifan Luo and Suhaan Khan, the co-founders of Framelight, and learn why they built a camera that helps you frame photos in real time.';

export const metadata: Metadata = {
  title: 'About us',
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About us · Framelight',
    description,
    url: '/about',
    siteName: 'Framelight',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About us · Framelight',
    description,
    creator: '@framelightapp',
  },
};

const founders = [
  {
    name: 'Yifan Luo',
    portrait: '/images/team/yifan-luo.avif',
    framing: 'object-cover',
    sizes: '(max-width: 768px) 60vw, 420px',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luo-yifan/' },
      { label: 'Website', href: 'https://yifanluo.dev/' },
    ],
  },
  {
    name: 'Suhaan Khan',
    portrait: '/images/team/suhaan-khan.jpg',
    // Match the eye line of the square portrait with this wider photograph.
    framing: 'object-cover origin-[48%_68%] scale-[1.35]',
    sizes: '(max-width: 768px) 125vw, 840px',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/suhaankhan/' },
      { label: 'Website', href: 'https://www.suhaankhan.com/' },
    ],
  },
];

const labelClass = 'text-[11px] font-medium uppercase tracking-[0.18em] text-black/60';

export default function About() {
  return (
    <>
      <Nav />
      <main className="px-4 pt-28 min-[360px]:px-5 sm:px-8 md:pt-[clamp(7rem,14svh,9rem)]">
        <header className="text-center">
          <p className={labelClass}>About us</p>
          <h1 className="mt-3 mb-5 font-serif text-[clamp(2rem,9.2vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.035em] md:text-[clamp(3rem,7.2svh,4.5rem)]">
            Behind <em>Framelight.</em>
          </h1>
          <p className="mx-auto max-w-[34rem] text-[16px] leading-[1.55] text-pretty text-black/65 md:text-[18px]">
            We built Framelight to help you frame a photo while the moment is
            still happening.
          </p>
        </header>

        <section
          aria-label="Co-founders"
          className="mx-auto mt-8 grid max-w-[clamp(33rem,72svh,44rem)] grid-cols-2 gap-3.5 sm:gap-10"
        >
          {founders.map((founder) => (
            <article key={founder.name}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_16px_36px_-23px_rgba(80,55,32,0.28)] sm:rounded-3xl">
                <Image
                  src={founder.portrait}
                  alt={founder.name}
                  fill
                  sizes={founder.sizes}
                  className={founder.framing}
                  loading="eager"
                />
              </div>
              <h2 className="mt-4 font-serif text-[clamp(1.25rem,5.6vw,2.125rem)] leading-tight font-normal tracking-[-0.025em]">
                {founder.name}
              </h2>
              <p className="mt-1 text-[13px] text-black/60 sm:text-[14px]">Co-founder</p>
              <div className="mt-1 flex flex-wrap gap-x-3 text-[12px] sm:gap-x-5 sm:text-[14px]">
                {founder.links.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    aria-label={`${founder.name}’s ${label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 py-2.5 font-medium text-black/75 underline-offset-4 hover:text-black hover:underline"
                  >
                    {label}
                    <ArrowUpRight aria-hidden="true" className="hidden size-3.5 min-[360px]:block" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="mx-auto mt-8 max-w-2xl text-center md:mt-12">
          <h2 className="font-serif text-2xl font-normal tracking-[-0.025em] md:text-3xl">
            Our Team Members
          </h2>
          <p className="mt-3 text-base leading-relaxed text-balance text-black/70 md:text-lg">
            Ryan, Nihar&nbsp;J, James, Ronald, Kiane, Cobbi, Titiksha, Andrew,
            Arnav, Sadman, Syafino, Nihar&nbsp;K, Sairaj, Dev, and many others.
          </p>
        </section>

        <section className="mx-auto mt-10 grid max-w-5xl items-center gap-7 border-t border-black/10 pt-10 pb-16 md:mt-20 md:grid-cols-[1.12fr_1fr] md:gap-12 md:py-20 lg:gap-16">
          <Image
            src="/images/wheel/wheel-03.jpg"
            alt="Cyclists riding beneath a bridge at sunset, photographed with Framelight"
            width={960}
            height={720}
            sizes="(max-width: 767px) 100vw, (max-width: 1088px) 50vw, 508px"
            className="w-full rounded-2xl sm:rounded-3xl"
          />
          <div>
            <p className={labelClass}>Why we built it</p>
            <h2 className="mt-3 mb-5 font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.06] font-normal tracking-[-0.025em]">
              A little to the <em>left.</em>
            </h2>
            <div className="space-y-4 leading-relaxed text-black/65">
              <p>
                You can go back to the same bridge tomorrow. You probably won’t
                catch the same cyclists riding through the last light of the day.
              </p>
              <p>
                We wanted to give you a little help in those few seconds.
                Framelight checks the framing on your phone and uses a single
                arrow to show you which way to move.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

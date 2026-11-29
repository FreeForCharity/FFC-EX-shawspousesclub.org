import { pageMetadata } from '@/lib/page-metadata'
import ClubProgramPage from '@/components/site-pages/ClubProgramPage'
import SocialPhotoReels from '@/components/site-pages/SocialPhotoReels'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'

export const metadata = pageMetadata({
  title: 'Monthly Socials',
  description: 'Find upcoming Shaw Spouses’ Club socials and browse photos from past events.',
  canonical: '/socials',
})

export default function SocialsPage() {
  return (
    <ClubProgramPage title="Monthly Socials">
      <section
        aria-labelledby="december-social-heading"
        className="mt-10 rounded-2xl border border-[#D9E5FA] bg-[#F4F7FF] p-5 sm:p-8"
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#2F5FB8]">
          December social · RSVP by December 7
        </p>
        <h2 id="december-social-heading" className="mb-3 text-2xl font-semibold text-[#234F93]">
          Margaritas and Must-Haves
        </h2>
        <p className="mb-5 font-semibold text-[#26394D]">
          <time dateTime="2026-12-10T18:00:00-05:00">Thursday, December 10, 2026 at 6 PM</time>
        </p>
        <div className="mb-6 space-y-3 leading-7 text-[#26394D]">
          <p>Join us for a holiday favorite things party!</p>
          <p>
            <strong>Location:</strong> On-base housing, 7615 B Cedar Street, Shaw AFB, SC 29152.
          </p>
          <p>
            Bring five of the same favorite thing and leave with five new amazing things. Mexican
            food and margaritas will be provided.
          </p>
        </div>
        <a
          href="https://www.zeffy.com/en-US/ticketing/margaritas-and-must-haves"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#2F5FB8] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#376BCD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F93]"
        >
          RSVP on Zeffy (opens in a new tab)
        </a>
        <a
          href={assetPath('/Images/margaritas-must-haves-december-2026.webp')}
          aria-label="Open the full-size Margaritas and Must-Haves flyer"
        >
          <Image
            src={assetPath('/Images/margaritas-must-haves-december-2026.webp')}
            alt="Margaritas & Must Haves holiday favorite things party flyer, December 10 at 6 PM. RSVP by December 7."
            width={859}
            height={606}
            sizes="(max-width: 896px) 90vw, 750px"
            className="h-auto w-full rounded-xl"
          />
        </a>
      </section>
      <SocialPhotoReels>
        <section aria-labelledby="movie-night-heading" className="mb-8">
          <h3 id="movie-night-heading" className="mb-4 text-2xl font-semibold text-[#234F93]">
            Movie Night on the Lawn
          </h3>
          <p className="mb-4 text-[#26394D]">November 12, 2026</p>
          <a
            href={assetPath('/Images/movie-on-the-lawn.webp')}
            aria-label="Open the full-size Movie Night on the Lawn flyer"
          >
            <Image
              src={assetPath('/Images/movie-on-the-lawn.webp')}
              alt="Shaw Spouses’ Club Movie Night on the Lawn flyer. November 12, 6 PM, free entry at The Cabin at Alice Drive Baptist Church, 1305 Loring Mill Road."
              width={1545}
              height={2000}
              sizes="(max-width: 896px) 90vw, 800px"
              className="h-auto w-full max-w-sm rounded-xl"
            />
          </a>
        </section>
      </SocialPhotoReels>
    </ClubProgramPage>
  )
}

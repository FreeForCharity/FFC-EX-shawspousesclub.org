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
        aria-labelledby="january-social-heading"
        className="mt-10 rounded-2xl border border-[#D9E5FA] bg-[#F4F7FF] p-5 sm:p-8"
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#2F5FB8]">
          January social · RSVP by January 11
        </p>
        <h2 id="january-social-heading" className="mb-3 text-2xl font-semibold text-[#234F93]">
          Pajamas and Prosecco Vision Board Party
        </h2>
        <p className="mb-5 font-semibold text-[#26394D]">
          <time dateTime="2027-01-14T18:00:00-05:00">Thursday, January 14, 2027 at 6 PM</time>
        </p>
        <div className="mb-6 space-y-3 leading-7 text-[#26394D]">
          <p>Join us for a Pajamas and Prosecco vision board party!</p>
          <p>
            <strong>Location:</strong> Under the Cover Bookstore &amp; Wine Bar, 9 S Main Street,
            Sumter, SC 29150.
          </p>
          <p>
            <strong>Event cost:</strong> $15, including food and supplies.
          </p>
        </div>
        <a
          href="https://www.zeffy.com/en-US/ticketing/pajamas-and-prosecco"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#2F5FB8] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#376BCD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F93]"
        >
          RSVP on Zeffy (opens in a new tab)
        </a>
        <a
          href={assetPath('/Images/pajamas-and-prosecco-january-2027.webp')}
          aria-label="Open the full-size Pajamas and Prosecco flyer"
        >
          <Image
            src={assetPath('/Images/pajamas-and-prosecco-january-2027.webp')}
            alt="Pajamas and Prosecco Vision Board Party flyer, January 14 at 6 PM at Under the Cover Bookstore & Wine Bar. $15. RSVP by January 11."
            width={904}
            height={1271}
            sizes="(max-width: 896px) 90vw, 750px"
            className="h-auto w-full rounded-xl"
          />
        </a>
      </section>
      <SocialPhotoReels />
    </ClubProgramPage>
  )
}

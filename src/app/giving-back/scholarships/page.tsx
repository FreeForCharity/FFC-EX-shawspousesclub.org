import { pageMetadata } from '@/lib/page-metadata'
import ClubProgramPage from '@/components/site-pages/ClubProgramPage'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'

export const metadata = pageMetadata({
  title: 'Scholarships',
  description: 'Learn about the Shaw Spouses’ Club scholarship program.',
  canonical: '/giving-back/scholarships',
})

export default function ScholarshipsPage() {
  return (
    <ClubProgramPage title="Scholarships">
      <section
        aria-labelledby="scholarship-cycle-heading"
        className="mt-8 rounded-2xl border border-[#D9E5FA] bg-[#F4F7FF] p-6"
      >
        <h2 id="scholarship-cycle-heading" className="mb-3 text-2xl font-semibold text-[#234F93]">
          2027–2028 Scholarship Applications
        </h2>
        <p className="leading-7 text-[#26394D]">
          Information about scholarships for the 2027–2028 school year is coming soon! Check back
          for application opening dates, eligibility details, and deadlines.
        </p>
      </section>

      <section
        aria-labelledby="scholarship-challenge-heading"
        className="mt-8 rounded-2xl border border-[#D9E5FA] bg-[#F4F7FF] p-6 sm:p-8"
      >
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-[#376BCD]">
          Investing in local students
        </p>
        <h2
          id="scholarship-challenge-heading"
          className="mb-4 text-2xl font-semibold text-[#234F93]"
        >
          Sumter Board of REALTORS® Scholarship Challenge
        </h2>
        <p className="mb-4 leading-7 text-[#26394D]">
          Local real estate brokerages are invited to accept the challenge with a contribution of
          $500 or more. Each gift helps fund scholarships for students in our community, including
          military families. Participating brokerages will be recognized on our website and social
          media as Scholarship Challenge Donors.
        </p>
        <p className="mb-5 leading-7 text-[#26394D]">
          Donate securely through Zeffy, or scan the QR code to open the campaign.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="https://www.zeffy.com/en-US/donation-form/sumter-board-of-realtors-scholarship-challenge"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#2F5FB8] px-6 py-3 text-center font-semibold text-white hover:bg-[#376BCD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F93]"
          >
            Donate to the Scholarship Challenge
          </a>
          <a
            href="https://www.zeffy.com/en-US/donation-form/sumter-board-of-realtors-scholarship-challenge"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the Sumter Board of REALTORS® Scholarship Challenge campaign through Zeffy"
            className="block w-fit rounded-lg bg-white p-2"
          >
            <Image
              src={assetPath('/Images/scholarship/sumter-board-realtors-challenge-qr.png')}
              alt="QR code to donate to the Sumter Board of REALTORS® Scholarship Challenge through Zeffy"
              width={202}
              height={202}
              className="h-auto w-40"
            />
          </a>
        </div>
      </section>
    </ClubProgramPage>
  )
}

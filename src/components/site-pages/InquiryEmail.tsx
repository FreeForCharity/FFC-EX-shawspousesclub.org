import { siteConfig, mailtoHref } from '@/lib/site.config'
import { clubContacts } from '@/data/contacts'

/**
 * An email call to action for the Contact Us, Special Activities and Auction
 * pages. Each opens the visitor's own mail app addressed to the matching club
 * mailbox, so no form service sits between the visitor and the club.
 */
export default function InquiryEmail({
  general = false,
  clubs = false,
}: {
  general?: boolean
  clubs?: boolean
}) {
  const id = clubs ? 'sub-club-contact' : general ? 'general-contact' : 'auction-sponsorship'
  const email = general
    ? siteConfig.contactEmail
    : clubs
      ? clubContacts.specialactivities.email
      : clubContacts.auction.email
  const subject = clubs
    ? 'Sub-club inquiry'
    : general
      ? 'Website inquiry'
      : 'Auction sponsorship inquiry'
  const team = general
    ? 'the club'
    : clubs
      ? 'our Special Activities Coordinator'
      : 'our Auction Chair'
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-28 rounded-2xl border border-[#D9E5FA] bg-[#F4F7FF] p-5 sm:p-8 ${general ? '' : 'mt-10'}`}
    >
      <h2 id={`${id}-heading`} className="mb-3 text-2xl font-semibold text-[#234F93]">
        {clubs
          ? 'Have a club question or a new idea?'
          : general
            ? 'Questions, concerns, or comments?'
            : 'Interested in sponsoring the auction?'}
      </h2>
      <p className="mb-6 leading-7 text-[#26394D]">
        {clubs
          ? 'Interested in one of our sub-clubs, or have an idea for a new one? Tell us which club you’re curious about, or share the activity you’d like to see added.'
          : general
            ? 'We’d love to hear from you.'
            : 'Email our Auction Chair about sponsorship or donating an auction item.'}
      </p>
      <a
        href={mailtoHref(subject, email)}
        className="inline-flex min-h-11 items-center rounded-full bg-[#2F5FB8] px-7 py-3 font-semibold text-white hover:bg-[#376BCD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234F93]"
      >
        Email {team}
      </a>
      <p className="mt-4 text-sm leading-6 text-[#26394D]">
        Or write to{' '}
        <a
          href={mailtoHref(undefined, email)}
          className="break-all font-semibold text-[#234F93] underline"
        >
          {email}
        </a>
        .
      </p>
    </section>
  )
}

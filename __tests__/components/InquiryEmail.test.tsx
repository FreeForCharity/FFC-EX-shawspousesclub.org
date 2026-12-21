import React from 'react'
import { render, screen } from '@testing-library/react'
import InquiryEmail from '../../src/components/site-pages/InquiryEmail'
import { siteConfig } from '../../src/lib/site.config'
import { clubContacts } from '../../src/data/contacts'

// The Contact Us, Special Activities and Auction calls to action are plain
// email links to the club mailboxes, with no form service in between.
describe('InquiryEmail', () => {
  it.each([
    [{ general: true }, siteConfig.contactEmail, 'Website inquiry'],
    [{ clubs: true }, clubContacts.specialactivities.email, 'Sub-club inquiry'],
    [{}, clubContacts.auction.email, 'Auction sponsorship inquiry'],
  ])('links %p to its club mailbox', (props, email, subject) => {
    const { container } = render(<InquiryEmail {...props} />)
    const button = screen.getByRole('link', { name: /^Email / })
    expect(button).toHaveAttribute('href', `mailto:${email}?subject=${encodeURIComponent(subject)}`)
    expect(screen.getByRole('link', { name: email })).toHaveAttribute('href', `mailto:${email}`)
    expect(container.querySelector('form')).toBeNull()
  })
})

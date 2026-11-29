import calendar from '@/data/activities-calendar.json'

export default function ActivitiesCalendar() {
  if (!calendar.calendarId) return null

  const params = new URLSearchParams({
    src: calendar.calendarId,
    ctz: 'America/New_York',
    title: 'SSC Special Activities',
    showPrint: '0',
    showCalendars: '0',
    mode: 'MONTH',
  })
  const managerUrl = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(
    calendar.managerUrl
  )
    ? calendar.managerUrl
    : ''

  return (
    <section aria-labelledby="activities-calendar-heading" className="mt-10">
      <h2 id="activities-calendar-heading" className="mb-3 text-3xl font-semibold text-[#234F93]">
        Activities calendar
      </h2>
      <p className="mb-5 leading-7 text-[#26394D]">
        Explore upcoming sub-club gatherings. Select an event for details. All times are Eastern
        Time.
      </p>
      <iframe
        title="Shaw Spouses’ Club Special Activities calendar"
        src={`https://calendar.google.com/calendar/embed?${params}`}
        className="h-[640px] w-full rounded-2xl border border-[#D9E5FA] bg-white"
        loading="lazy"
      />
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a
          href={`https://calendar.google.com/calendar/embed?${params.toString().replace('mode=MONTH', 'mode=AGENDA')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#234F93] underline"
        >
          Open the activities list (new tab)
        </a>
        {managerUrl && (
          <a
            href={managerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-[#2F5FB8] px-6 py-3 font-semibold text-white hover:bg-[#376BCD]"
          >
            Leaders · manage events (new tab)
          </a>
        )}
      </div>
    </section>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MeetSync — Find Optimal Meeting Times Across Timezones',
  description: 'Integrates with Slack and calendars to analyze team availability across timezones and suggest meeting times that minimize disruption for remote teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2b38a17f-d97a-4d9f-ada1-6536b2971fc8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

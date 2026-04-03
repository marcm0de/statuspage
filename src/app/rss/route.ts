import { NextResponse } from 'next/server';

export async function GET() {
  // RSS feed placeholder — in production, this would read from a database
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>StatusPage - Service Status</title>
    <link>https://status.example.com</link>
    <description>Service status updates and incident reports</description>
    <atom:link href="https://status.example.com/rss" rel="self" type="application/rss+xml"/>
    <item>
      <title>Email Service Outage</title>
      <description>We are investigating reports of email delivery failures.</description>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <guid>incident-1</guid>
    </item>
    <item>
      <title>Database Latency Spike</title>
      <description>Elevated query latency detected on primary database cluster.</description>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <guid>incident-2</guid>
    </item>
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml',
    },
  });
}

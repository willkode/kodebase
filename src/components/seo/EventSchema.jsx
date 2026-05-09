import React from "react";
import SchemaMarkup from "@/components/SchemaMarkup";
import { SITE_URL, SITE_NAME } from "./seoConfig";

/**
 * EventSchema — supports a single event or an array of events on a list page.
 * Pass either { event: {...} } or { events: [...] }.
 */
export default function EventSchema({ event, events }) {
  const list = events || (event ? [event] : []);
  if (!list.length) return null;

  const buildSchema = (e) => {
    const url = e.url
      ? (e.url.startsWith("http") ? e.url : `${SITE_URL}${e.url}`)
      : `${SITE_URL}/events`;
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: e.name,
      startDate: e.startDate,
      endDate: e.endDate,
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      eventStatus: e.status || "https://schema.org/EventScheduled",
      location: {
        "@type": "VirtualLocation",
        url: e.locationUrl || url,
        name: e.locationName || "YouTube Live",
      },
      description: e.description || e.name,
      url,
      image: e.image,
      organizer: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    };
  };

  return (
    <>
      {list.map((e, i) => (
        <SchemaMarkup key={i} schema={buildSchema(e)} />
      ))}
    </>
  );
}
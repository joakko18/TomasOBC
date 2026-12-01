import {Page} from "../../components/Site";

export const metadata = {
  title: "Coverage & Operational Capabilities",
  description: "Destinations, travel readiness, supported shipment types and availability for OBC and hand-carry assignments departing from Barcelona.",
  alternates: { canonical: "/coverage" },
};

export default function Coverage() {
  return (
    <Page
      title="Coverage & operational capabilities"
      lead="International On-Board Courier services, with worldwide mission experience, flexible travel capabilities and operational support from Barcelona–El Prat Airport."
    >
      <h2>Destinations</h2>
      <p>
        With experience completing hundreds of missions across all continents,
        I offer international On-Board Courier services departing from
        Barcelona–El Prat Airport. I can support shipments to destinations
        worldwide, subject to flight availability, entry requirements and
        operational feasibility. Local first- and last-mile transportation
        is also available across Barcelona and surrounding areas.
      </p>

      <h2>Travel readiness</h2>
      <p>
        Holding both a European passport and a Mercosur passport, together
        with valid visas for destinations including the United States and
        the United Kingdom, I offer flexibility when coordinating international
        assignments. Based near Barcelona–El Prat Airport, I am positioned
        to respond to international mission requests, subject to travel
        requirements and availability.
      </p>

      <h2>Supported shipment types</h2>
      <p>
        I can support a wide range of time-critical shipments, including
        documents, spare parts, commercial goods and other items suitable
        for personal hand-carry transportation. Every shipment is assessed
        according to airline regulations, customs requirements and applicable
        transportation restrictions. Dangerous goods and prohibited or
        restricted items are subject to applicable regulations and cannot
        be accepted unless their transportation is legally permitted and
        properly authorised.
      </p>

      <h2>Availability</h2>
      <p>
        Available to work with OBC brokers, logistics partners and direct
        customers for urgent international assignments. I aim to remain
        flexible and responsive to short-notice requests, with each mission
        assessed individually according to departure requirements, flight
        availability and operational feasibility. My commitment is to provide
        clear communication and reliable coordination from initial contact
        through final handover.
      </p>
    </Page>
  );
}
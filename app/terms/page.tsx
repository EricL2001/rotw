import Link from "next/link";

export default function TermsPage() {
    return (
        <div className="container mx-auto px-6 py-12 max-w-4xl">
            <div className="space-y-8"> {/* Add vertical spacing between paragraphs */}
                <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl text-white">Terms of Service</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    <span className="font-semibold">Effective Date: September 3, 2026</span>
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    These Terms of Service (“Terms”) govern your access to and use of the Records On The Wall website and ticketing services.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The website and services are operated by ARDEN ENTERPRISE LLC, doing business as Records On The Wall (“ROTW,” “we,” “us,” or “our”).
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    By using our website or purchasing a ticket through our website, you agree to these Terms. If you do not agree, do not use the website or purchase tickets through it.
                </p>
                 <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">1. About Records On The Wall</h2>
                 <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW provides live music event booking, promotion, and ticketing services in connection with independent venues, breweries, promoters, and other event partners.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Depending on the event, ROTW may act as the event organizer or may provide ticketing and promotional services on behalf of a venue, promoter, or other event partner.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The event listing and applicable event information will identify the event, venue, date, time, admission requirements, and other material details.
                </p>
                 <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">2. Ticket Purchases and Payment</h2>
                 <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">2.1 Ticket Purchases </h3>
                 <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Tickets are purchased through the ROTW website. Customers may complete purchases as guests; a customer account is not required.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    You agree to provide accurate and complete information when purchasing tickets, including a valid email address. You are responsible for ensuring that you can receive ticket confirmations and other communications at the email address provided.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">2.2 Ticket Prices and Fees</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The ticket price displayed on an event listing is the base ticket price. A $3.50 ticketing fee per ticket, together with any applicable taxes, will be added during checkout.  During some promotional periods listed in the event description, the ticket fee can be waived at the discretion of the event promoter for a specified period.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The total amount due, including applicable fees and taxes, will be displayed before you complete your purchase.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">2.3 Payment Processing</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW accepts credit cards, debit cards, Apple Pay, Google Pay or Link (a digital wallet built by Stripe that enables customers to save their preferred payment methods to their account) subject to availability at checkout.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Payments are processed through Stripe, a third-party payment service provider. Your payment transaction may also be subject to Stripe&#39;s applicable <a href="https://stripe.com/legal/ssa" className="text-orange-500 font-light" target="_blank" rel="noopener noreferrer">terms and privacy</a> practices.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    You authorize ROTW and its payment processor to charge the payment method you provide for the full purchase amount.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">2.4 Order Confirmation and Ticket Delivery</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    After a successful purchase, ROTW will send a confirmation email and applicable ticket information (event name, date, venue information and number of tickets purchased) to the email address provided during checkout.  Stripe will also send confirmation of the transaction to the email provided.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    You are responsible for checking your email, including spam or junk folders, and retaining your ticket information. If you do not receive your confirmation, contact ROTW at <Link href="mailto:info@recsonthewall.com" target="_blank" className="text-orange-500 font-light">info@recsonthewall.com</Link>.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    A purchase is not complete until payment has been successfully processed and the order has been accepted by ROTW.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">3. Event Information and Admission</h2>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">3.1 Event Details</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Event dates, times, venues, performers, admission requirements, and other details are subject to change.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW will make reasonable efforts to communicate material event updates through the website or customer contact information provided with the purchase.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">3.2 Age Restrictions</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Events are generally all-ages unless an event listing indicates otherwise. Certain events or venues may have age restrictions, including 18+ or 21+ requirements.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Customers are responsible for reviewing and complying with the age restrictions and identification requirements stated in the applicable event listing. Admission may be denied if a customer does not satisfy those requirements.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">3.3 Venue Rules and Conduct</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    All attendees must comply with the rules, policies, and reasonable instructions of the venue, event organizers, and event staff.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The venue or event organizer may refuse admission to, or remove, any attendee who violates venue rules, behaves in a disruptive or unsafe manner, or otherwise interferes with the event or the safety of others.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    No refund is given when admission is denied or an attendee is removed because of that attendee&#39;s conduct or failure to comply with applicable rules.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">3.4 Alcohol</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Where alcohol is available, the venue is solely responsible for alcohol service and related decisions, including age verification, service restrictions, and compliance with applicable laws.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW does not control alcohol service and does not authorize or guarantee the service of alcohol at any event.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">4. Cancellations, Postponements, and Event Changes</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Live music events can be affected by circumstances outside ROTW&#39;s control. The following policies apply, subject to applicable law.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">4.1 General Refund Policy</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Except as expressly provided in these Terms or required by applicable law, all ticket sales are final. Refunds are not provided because a customer changes their mind, is unable to attend, or chooses not to attend an event.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">4.2 Cancelled Events</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If an event is cancelled and will not be rescheduled, ROTW will offer customers either:
                </p>
                    <ul className="list-disc pl-6 max-w-[42rem] space-y-0 leading-snug text-muted-foreground text-[18px] md:text-lg lg:text-2xl font-light">
                        <li>A full refund of the ticket purchase price.</li>
                        <li>Credit for a future event, if available and applicable.</li>
                    </ul>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The $3.50 ticketing fee is intended to be non-refundable, to the extent permitted by applicable law.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">4.3 Postponed or Rescheduled Events</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If an event is postponed or rescheduled, previously issued tickets will generally remain valid for the new date.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If a customer cannot attend the rescheduled date, the customer may request a refund. The $3.50 ticketing fee is intended to be non-refundable, to the extent permitted by applicable law.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If you cannot attend a rescheduled date, you must inform ROTW no later than 24 hours before the ticket time of the rescheduled show date.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">4.4 Peformer Changes</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Performers and event lineups may change.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If the advertised headlining performer is replaced or withdraws, customers may request a refund, subject to the refund process and deadline communicated by ROTW.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If you choose not to attend the show with the updated headliner, you must inform ROTW no later than 24 hours before the ticket time of the scheduled show date.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The $3.50 ticketing fee is intended to be non-refundable, to the extent permitted by applicable law.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">4.5 Venue Changes</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If an event is moved to a different venue, existing tickets will remain valid for the replacement venue.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If a customer cannot attend because of the venue change, the customer may request a refund, subject to the refund process and deadline communicated by ROTW.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If you cannot attend the show at the new venue, you must inform ROTW no later than 24 hours before the ticket time of the rescheduled show date.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The $3.50 ticketing fee is intended to be non-refundable, to the extent permitted by applicable law.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">4.6 How to Request a Refund</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Refund requests must be submitted to <Link href="mailto:info@recsonthewall.com" target="_blank" className="text-orange-500 font-light">info@recsonthewall.com</Link> and include the purchaser&#39;s name, order information, and the event involved.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW will review refund requests in accordance with these Terms and any event-specific instructions. Approved refunds will generally be returned to the original payment method, subject to payment processor procedures.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Nothing in this section limits any refund right that cannot legally be waived.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">5. Ticket Transfers and Resale</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Customers may transfer a ticket to another person.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    To update the name associated with a ticket, the original purchaser must contact ROTW at <Link href="mailto:info@recsonthewall.com" target="_blank" className="text-orange-500 font-light">info@recsonthewall.com</Link> and provide the relevant ticket or order information and the new attendee&#39;s name.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The customer is responsible for arranging any transfer directly with the recipient. ROTW is not responsible for payments, disputes, or other transactions between customers and third parties in connection with ticket transfers or resales.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW does not guarantee the validity of tickets purchased through unauthorized resale channels. A ticket may be denied entry if it is invalid, duplicated, altered, previously redeemed, or otherwise not recognized as valid by the ticketing system.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">6. Event Operations and Responsibilities</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The party responsible for event operations may vary depending on the event.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">6.1 ROTW Organized Events</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    For events booked and organized by ROTW, ROTW is responsible for coordinating event promotion and day-of-show operations, including security and crowd management arrangements.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The venue remains responsible for the physical premises, venue facilities, and alcohol service.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW is responsible for its agreement with the artist or the artist&#39;s agent.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">6.2 Venue or Promoter Organized Events</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    For events booked or organized by a venue or other promoter, ROTW's role is generally limited to the ticketing and promotional services agreed upon with that partner.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The venue and/or promoter is responsible for event operations, including security, crowd management, the physical event space, and alcohol service
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The venue and/or promoter is generally responsible for its agreement with the artist or the artist&#39;s agent.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">6.3 No Guarantee of Venue or Artist Services</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW does not control all aspects of events organized by third-party venues or promoters. Customers should direct venue-specific questions, including accessibility, parking, facility policies, and alcohol service, to the applicable venue.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Nothing in these Terms is intended to waive a customer&#39;s rights or excuse any party from responsibilities imposed by applicable law.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">7. Photography, Video, and Recording</h2>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">7.1 Attendee Photography and Recording</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Attendees may take photographs and record video during performances unless the artist, band, venue, or event organizer indicates otherwise.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Attendees must follow all event-specific photography, recording, and device restrictions. An artist or event organizer may prohibit recording or restrict the use of cameras or other recording equipment.
                </p>
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-white">7.2 ROTW Event Photography and Recording</h3>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW may photograph, film, or otherwise record events, including images or recordings in which attendees may appear.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW may use event photographs and recordings for promotional, marketing, social media, website, and other business-related purposes, subject to applicable law and any necessary permissions or restrictions.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">8. Website Content and Intellectual Property</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Unless otherwise indicated, content on the ROTW website, including text, graphics, logos, designs, photographs, and other materials, is owned by ROTW or used with permission.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    You may access and use website content for personal, non-commercial purposes. You may not reproduce, distribute, modify, publish, sell, or commercially exploit website content without prior written permission from the applicable rights holder.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Artist names, band logos, venue names, photographs, and other third-party materials remain the property of their respective owners and may be subject to separate rights and restrictions.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">9. Website Use and Prohibited Conduct</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    You agree not to:
                </p>
                <ul className="list-disc pl-6 max-w-[42rem] space-y-0 leading-snug text-muted-foreground text-[18px] md:text-lg lg:text-2xl font-light">
                    <li>Use the website for unlawful, fraudulent, or misleading purposes.</li>
                    <li>Attempt to interfere with the website, ticketing system, or payment processing.</li>
                    <li>Circumvent purchase limits or other event-specific ticket restrictions.</li>
                    <li>Use automated systems or bots to make unauthorized ticket purchases.</li>
                    <li>Submit false, inaccurate, or misleading purchase information.</li>
                    <li>Copy, scrape, or misuse website content without authorization</li>
                </ul>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW may suspend or restrict access to the website or cancel transactions reasonably believed to involve fraud, abuse, unauthorized activity, or violations of these Terms, subject to applicable law.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">10. Third-Party Services and Links</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The website may rely on third-party services, including payment processing and website technology providers, and may contain links to third-party websites.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW does not control third-party websites or services and is not responsible for their content, policies, availability, or practices. Your use of those services may be governed by separate terms and privacy policies.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">11. Disclaimers and Limitation of Liability</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    The website and its content are provided on an “as available” basis. ROTW does not guarantee that the website will be uninterrupted, error-free, or available at all times.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    To the fullest extent permitted by applicable law, ROTW disclaims warranties that may lawfully be disclaimed, whether express or implied.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    To the fullest extent permitted by applicable law, ROTW will not be liable for indirect, incidental, special, exemplary, or consequential damages arising from or related to website use, ticket purchases, or event attendance.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited, including liability arising from a party&#39;s own conduct where such limitation is prohibited by law.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">12. Indemnification</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    To the extent permitted by applicable law, you agree to be responsible for claims, losses, liabilities, and expenses arising from your unlawful conduct, violation of these Terms, or infringement of another party&#39;s rights.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">13. Privacy and Communications</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Your use of the website and ticketing services is also subject to the ROTW Privacy Policy, which describes how personal information is collected, used, disclosed, and protected.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW may send transactional communications related to your ticket purchase, event updates, refunds, or customer service.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If you separately opt in to marketing communications, ROTW may also send promotional messages, newsletters, and information about future events. You may unsubscribe from marketing emails using the unsubscribe instructions included in those messages.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">14. Disputes and Governing Law</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW and customers agree to make a good-faith effort to resolve disputes informally before pursuing formal legal action.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Customers may contact ROTW at <Link href="mailto:info@recsonthewall.com" target="_blank" className="text-orange-500 font-light">info@recsonthewall.com</Link> to explain a concern and provide relevant order or event information.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    These Terms are governed by the laws of the State of North Carolina, without regard to its conflict-of-law principles.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">15. Changes to These Terms</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW may update these Terms from time to time. The updated version will be posted on the website with a revised effective date.
                </p>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Changes will apply prospectively unless otherwise required by law. Your continued use of the website after updated Terms are posted constitutes acceptance of the updated Terms to the extent permitted by applicable law.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">16. Severability</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will remain in effect to the fullest extent permitted by law.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">17. Contact Information</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    For questions about these Terms, ticket purchases, or event policies, contact:
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    <span className="font-semibold">ARDEN ENTERPRISE LLC d/b/a Records On The Wall</span><br />
                    Email: <Link href="mailto:info@recsonthewall.com" target="_blank" className="text-orange-500 font-light">info@recsonthewall.com</Link><br />
                    Website: <Link href="https://www.recordsonthewall.co" target="_blank" className="text-orange-500 font-light" rel="noopener noreferrer">https://www.recsonthewall.co</Link>
                </p>
            </div>
        </div>
    );
}
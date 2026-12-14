import Link from "next/link";

export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-6 py-12 max-w-4xl">
            <div className="space-y-8"> {/* Add vertical spacing between paragraphs */}
                <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl text-white">Privacy Policy</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    <span className="font-semibold">Effective Date: September 3, 2026</span>
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">1. Introduction</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ARDEN ENTERPRISE LLC, doing business as Records On The Wall (“ROTW,” “we,” “us,” or “our”), respects your privacy. This Privacy Policy explains how we collect, use, disclose, and protect personal information when you visit <a href="https://www.recordsonthewall.co" className="text-orange-500 font-light" target="_blank" rel="noopener noreferrer">https://www.recordsonthewall.co</a> or purchase tickets through our website.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">2. Information We Collect</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    Depending on how you use our website, we may collect:
                </p>
                <ul className="list-disc pl-6 max-w-[42rem] space-y-0 leading-snug text-muted-foreground text-[18px] md:text-lg lg:text-2xl font-light">
                    <li><span className="font-semibold">Contact information:</span> Name and email address.</li>
                    <li><span className="font-semibold">Purchase information:</span> Event, ticket quantity, order details, purchase amount, and transaction status.</li>
                    <li><span className="font-semibold">Payment information:</span> Payment details submitted during checkout. Payment processing is handled through Stripe; the Stripe terms of service can be found <a href="https://stripe.com/legal/ssa-service-terms#stripe-payments" className="text-orange-500 font-light" target="_blank" rel="noopener noreferrer">here</a>.</li>
                    <li><span className="font-semibold">Communications:</span> Information you provide when contacting ROTW for customer support, ticket transfers, or refund requests.</li>
                    <li><span className="font-semibold">Technical information:</span> Information such as IP address, browser type, device information, and website usage data, if collected through hosting, analytics, security, or cookie technologies.</li>
                </ul>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">3. How We Use Information</h2>
                <p
                    className="
            max-w-[42rem] leading-relaxed text-muted-foreground
            text-[18px] md:text-lg lg:text-2xl font-light
          "
                >
                    ROTW may use personal information to:
                </p>
                <ul className="list-disc pl-6 max-w-[42rem] space-y-0 leading-snug text-muted-foreground text-[18px] md:text-lg lg:text-2xl font-light">
                    <li>Process ticket purchases and payments.</li>
                    <li>Deliver tickets and purchase confirmations.</li>
                    <li>Communicate event updates, cancellations, postponements, and venue changes.</li>
                    <li>Respond to customer service requests and refund inquiries.</li>
                    <li>Process ticket transfers and update attendee information.</li>
                    <li>Send newsletters and promotional messages where permitted and, when required, with your consent.</li>
                    <li>Maintain website security, prevent fraud, and troubleshoot technical issues.</li>
                    <li>Meet legal, accounting, tax, and other business obligations.</li>
                </ul>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">4. Marketing Communications</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW may use customer email addresses to send information about future events, promotions, and occasional newsletters, subject to applicable consent and marketing laws.  Customers are not automatically enrolled at time of purchase.  To sign up for our email list, please visit our page <a href="https://www.recordsonthewall.co/subscribe" className="text-orange-500 font-light" target="_blank" rel="noopener noreferrer">here</a>.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    Transactional messages, such as ticket confirmations and important event updates, are separate from promotional messages.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    Marketing emails will include an unsubscribe mechanism. Unsubscribing from marketing messages will not prevent ROTW from sending necessary transactional or service-related communications.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">5. Payment Processing</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    Ticket payments are processed through Stripe. ROTW does not intend to store full payment card numbers or security codes on its own systems.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    Stripe may collect and process payment information under its own terms and privacy policy. Customers should review Stripe's <a href="https://stripe.com/privacy" className="text-orange-500 font-light" target="_blank" rel="noopener noreferrer">privacy</a> information for additional details about its handling of payment data.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">6. How We Share Information</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW may share information with service providers that help operate the business, including:
                </p>
                <ul className="list-disc pl-6 max-w-[42rem] space-y-0 leading-snug text-muted-foreground text-[18px] md:text-lg lg:text-2xl font-light">
                    <li>Stripe and payment-related service providers.</li>
                    <li>Website hosting, database, and technology providers.</li>
                    <li>Email delivery and customer communication providers.</li>
                    <li>Event venues, promoters, or event partners when needed to administer an event, verify tickets, manage attendance, or respond to customer inquiries.</li>
                    <li>Government authorities or other parties when required by law or reasonably necessary to protect legal rights, safety, or security.</li>
                </ul>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW does not sell customer personal information for money.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">7. Cookies and Analytics</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    The website may use cookies or similar technologies to support functionality, security, analytics, or performance.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    As of the date of this policy, we do not use cookies to track user traffic.  We do however use web analytics to provide comprehensive insights into our website's visitors, allowing us to track the top visited pages, referrers for a specific page, and demographics like location, operating systems, and browser information.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">8. Data Retention and Security</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW retains personal information for as long as reasonably necessary for ticketing, customer service, business operations, legal compliance, accounting, and dispute resolution.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW uses reasonable administrative, technical, and organizational measures designed to protect personal information. However, no method of electronic transmission or storage is guaranteed to be completely secure.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">9. Children's Privacy</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW's events may be all-ages, but the website's ticket purchasing process is intended for use by individuals who are legally able to make purchases or by a parent or legal guardian acting on behalf of a minor.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW does not knowingly seek to collect personal information directly from children in violation of applicable privacy laws.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">10. Your Privacy Choices and Rights</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    Depending on applicable law, you may have rights to request access to, correction of, or deletion of certain personal information, or to exercise other privacy choices.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    You may also unsubscribe from marketing communications using the link included in those emails.
                </p>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    To submit a privacy-related request, contact <Link href="mailto:info@recsonthewall.com" target="_blank" className="text-orange-500 font-light">info@recsonthewall.com</Link>
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">11. Third-Party Websites and Services</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    The ROTW website may link to third-party websites or use third-party services. ROTW is not responsible for the privacy practices of those third parties. Their own privacy policies and terms govern their services.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">12. Changes To This Policy</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    ROTW may update this Privacy Policy from time to time. Changes will be posted on the website with an updated effective date.
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl text-white">13. Contact Information</h2>
                <p
                    className="max-w-[42rem] leading-relaxed text-muted-foreground
                               text-[18px] md:text-lg lg:text-2xl font-light"
                >
                    For questions or requests relating to this Privacy Policy, contact:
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
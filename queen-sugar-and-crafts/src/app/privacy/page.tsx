import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { formspreeEndpoint } from "@/lib/env";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${siteConfig.name} uses your personal information.`,
};

const { legal } = siteConfig;

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 font-serif text-2xl">{children}</h2>;
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 md:px-8">
      <p className="font-script text-4xl text-accent-strong">your privacy</p>
      <h1 className="mt-2 text-3xl font-semibold uppercase tracking-[0.14em] md:text-4xl">Privacy Notice</h1>
      <p className="mt-4 text-sm text-foreground/70">Last updated: {legal.lastUpdated}</p>

      <div className="mt-8 space-y-4 leading-relaxed text-foreground/85 [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
        <p>
          This notice explains how {legal.controllerName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and uses
          your personal information when you use this website, send an order inquiry, or contact us. We follow the
          UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
        </p>

        <H>1. Who we are</H>
        <p>
          We are the &ldquo;controller&rdquo; of your information. You can contact us at{" "}
          <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a> or by post at {legal.postalAddress}.
        </p>

        <H>2. What information we collect</H>
        <ul>
          <li>
            <strong>Order inquiry details:</strong> occasion, event date, cake size, flavors and finish, message on
            the cake, budget, reference design, inspiration links, notes, and whether you want delivery or pickup
            (with your delivery address if you choose delivery).
          </li>
          <li>
            <strong>Allergy and dietary information:</strong> allergies, dietary needs and related details you tell
            us. This is health information, which the law treats as special category data.
          </li>
          <li>
            <strong>Contact details:</strong> your name, email address, phone number and preferred way to be
            contacted.
          </li>
          <li>
            <strong>Messages:</strong> what you write in the Contact Us form.
          </li>
          <li>
            <strong>Technical data:</strong> our hosting provider keeps standard server logs (such as IP address
            and browser type) for security and to keep the site running.
          </li>
        </ul>
        <p>
          We do not use advertising or analytics cookies. While you fill in the order form, your answers are
          saved in your browser&rsquo;s session storage on your own device so you do not lose them. They are not
          sent to us until you submit, and they are cleared when you close the browser tab or finish an order.
        </p>

        <H>3. Why we use your information and our legal basis</H>
        <ul>
          <li>
            <strong>To reply to your inquiry or message and prepare your order.</strong> Legal basis: taking steps
            at your request before entering into a contract, and your consent.
          </li>
          <li>
            <strong>To handle allergy and dietary information safely.</strong> Legal basis: your explicit consent,
            given by ticking the box when you submit the order form. You can withdraw it at any time.
          </li>
          <li>
            <strong>To keep records, for example for tax and accounting if you place an order.</strong> Legal
            basis: legal obligation.
          </li>
          <li>
            <strong>To keep the website secure and prevent spam.</strong> Legal basis: our legitimate interests.
          </li>
        </ul>
        <p>
          We do not sell your information, we do not build a customer database, and we do not use your details for
          marketing.
        </p>

        <H>4. Who we share your information with</H>
        <ul>
          {formspreeEndpoint ? (
            <li>
              <strong>Formspree</strong>, the service that delivers the email form to us. If you use &ldquo;Submit
              via Email Form&rdquo; or the Contact Us form, your details pass through Formspree, which acts as our
              processor.
            </li>
          ) : null}
          <li>
            <strong>WhatsApp (Meta)</strong>, if you choose &ldquo;Send via WhatsApp&rdquo;. The message opens in
            your WhatsApp and is sent by you. WhatsApp&rsquo;s own privacy policy applies to that conversation.
          </li>
          <li>
            <strong>Vercel</strong>, our website hosting provider.
          </li>
          <li>Professional advisers or authorities, only where the law requires it.</li>
        </ul>

        <H>5. Transfers outside the UK</H>
        <p>
          Some of these providers are based in, or process data in, the United States or other countries outside
          the UK. Where this happens, we rely on the safeguards the law requires for international transfers, such
          as approved contract terms or an adequacy arrangement.
        </p>

        <H>6. How long we keep your information</H>
        <p>
          This website does not store your details in a database or build a customer list. When you send an
          inquiry or message, it reaches us {formspreeEndpoint ? "as an email (through Formspree) or " : ""}as a
          WhatsApp message. We use it only to deal with your inquiry or order, and we delete it from{" "}
          {formspreeEndpoint ? "our email, our Formspree account and " : ""}our WhatsApp chats within{" "}
          {legal.retention} after we have finished dealing with it.
        </p>
        <p>
          The exceptions are records we must keep by law, such as invoices and payment records for an order you
          place, which we keep for the period the law requires. Copies held by {formspreeEndpoint ? "Formspree or " : ""}WhatsApp may remain
          for a short time under their own policies until deleted.
        </p>

        <H>7. Your rights</H>
        <p>You have the right to:</p>
        <ul>
          <li>ask for a copy of the information we hold about you;</li>
          <li>ask us to correct information that is wrong or incomplete;</li>
          <li>ask us to delete your information;</li>
          <li>ask us to restrict how we use it, or object to our use of it;</li>
          <li>ask for your information in a portable format;</li>
          <li>withdraw your consent at any time. This does not affect how we used your information before you withdrew.</li>
        </ul>
        <p>
          To use any of these rights, email <a href={`mailto:${legal.contactEmail}`}>{legal.contactEmail}</a>. We
          will reply within one month.
        </p>

        <H>8. Complaints</H>
        <p>
          If you are unhappy with how we use your information, please tell us first so we can put it right. You
          also have the right to complain to the Information Commissioner&rsquo;s Office (ICO) at{" "}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint
          </a>{" "}
          or on 0303 123 1113.
        </p>

        <H>9. Children</H>
        <p>
          This website is for adults. Please ask a parent or guardian to place an order or send a message if you are
          under 16.
        </p>

        <H>10. Copyright</H>
        <p>
          All photographs, videos, cake designs, text and branding on this website belong to {siteConfig.name}.
          You may not copy, reproduce, share or use them without our written permission.
        </p>

        <H>11. Changes to this notice</H>
        <p>We may update this notice from time to time. The date at the top shows when it was last changed.</p>
      </div>
    </article>
  );
}

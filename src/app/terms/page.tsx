"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, FileText } from "lucide-react";

const lastUpdated = "1 June 2025";

const sections = [
  {
    title: "1. About These Terms",
    content: `These Terms of Service ("Terms") govern your use of the Nocsha Studio website at nocsha.studio and any services we provide to you as a client.

By accessing our website or engaging us for a project, you agree to be bound by these Terms. If you do not agree, please do not use our website or services.

Nocsha Studio is a digital design and web development studio based in London, United Kingdom. References to "we", "us", or "our" mean Nocsha Studio. References to "you" or "your" mean the individual or business using our site or services.`,
  },
  {
    title: "2. Our Services",
    content: `Nocsha Studio provides digital design and development services including but not limited to:

— Website design and UI/UX design
— Web development (Next.js, React, and related technologies)
— Brand identity and visual design
— Landing pages and conversion optimisation
— Online booking system integration
— SEO foundations and copywriting support
— Ongoing website maintenance and support

The specific scope of services for any project is agreed in a separate Client Agreement or project proposal before work begins.`,
  },
  {
    title: "3. Website Use",
    content: `You may use our website for lawful purposes only. You agree not to:

— Use our website in any way that breaches applicable local, national, or international law
— Use our website to transmit unsolicited commercial communications (spam)
— Attempt to gain unauthorised access to any part of our website or its underlying systems
— Transmit any harmful, offensive, or disruptive content
— Reproduce, copy, or re-sell any part of our website without our express written permission

We reserve the right to restrict or terminate access to our website at any time without notice.`,
  },
  {
    title: "4. Intellectual Property",
    content: `All content on this website — including text, graphics, logos, images, code, and design — is the intellectual property of Nocsha Studio or its licensors and is protected by UK and international copyright laws.

You may not reproduce, distribute, modify, or create derivative works from any content on this website without our prior written consent.

Client project work: On full payment of all agreed fees, intellectual property rights for bespoke deliverables created for a client project (such as custom design files and code) transfer to the client, as specified in the Client Agreement. Third-party assets (fonts, stock imagery, plugins) are subject to their respective licences and do not transfer.`,
  },
  {
    title: "5. Client Engagements",
    content: `When you engage Nocsha Studio for a project, the following applies:

Project scope — all deliverables, timelines, and pricing are set out in a written proposal or Client Agreement. Work outside the agreed scope may incur additional charges.

Payment — payment terms are specified in your Client Agreement. We typically require a deposit before work begins. We reserve the right to pause or suspend work if payments are overdue.

Revisions — a reasonable number of revision rounds are included as agreed in your proposal. Excessive revisions or scope changes may be billed at our standard hourly rate.

Client responsibilities — you are responsible for providing accurate content, approvals, and feedback in a timely manner. Delays caused by the client may affect delivery timelines.

Cancellation — if you wish to cancel a project after work has begun, we will invoice for all work completed to date. The deposit is non-refundable.`,
  },
  {
    title: "6. Pricing & Payment",
    content: `All prices quoted are in GBP (£) unless otherwise stated and are exclusive of VAT where applicable.

Quotes and proposals are valid for 30 days from the date of issue. We reserve the right to revise pricing after this period.

Payment must be made by the due date specified on invoices. Overdue invoices may incur a late payment fee of 2% per month on the outstanding balance, in accordance with the Late Payment of Commercial Debts (Interest) Act 1998.

We accept payment via bank transfer (BACS) or such other methods as agreed in writing.`,
  },
  {
    title: "7. Confidentiality",
    content: `Both parties agree to keep confidential any proprietary or sensitive information shared during a project engagement. This includes but is not limited to business strategy, unreleased products, financial information, and client data.

This obligation survives the termination of any project engagement.

We will not publicly reference your project or use your brand assets in our portfolio without your prior written consent (though we typically request this as part of our standard Client Agreement).`,
  },
  {
    title: "8. Disclaimers & Limitation of Liability",
    content: `Our website is provided on an "as is" basis without warranties of any kind, express or implied. We do not guarantee that the website will be uninterrupted, error-free, or free of viruses.

Results disclaimer — we share project results and case studies in good faith. Past results do not guarantee future performance. The outcomes of any web design or digital marketing project depend on many factors outside our control.

Limitation of liability — to the fullest extent permitted by law, Nocsha Studio's total liability to you in connection with any claim arising out of or related to our services shall not exceed the total fees paid by you to us in the 3 months preceding the claim.

We are not liable for indirect, incidental, special, or consequential damages including loss of profit, revenue, data, or business opportunity.`,
  },
  {
    title: "9. Third-Party Tools & Services",
    content: `Our projects may involve integrating third-party tools, platforms, or services (such as booking systems, payment processors, analytics tools, or CMS platforms). We are not responsible for the availability, performance, pricing changes, or terms of service of third-party products.

Any links on our website to third-party sites are provided for convenience only. We do not endorse or take responsibility for the content of those sites.`,
  },
  {
    title: "10. Termination",
    content: `Either party may terminate a project engagement by providing written notice as specified in the Client Agreement.

We reserve the right to terminate or suspend our services immediately if:

— You breach any material term of these Terms or the Client Agreement
— You behave in a manner that is abusive, threatening, or otherwise unacceptable toward our team
— Payment obligations are not met despite reasonable notice

On termination, you must pay for all work completed to the date of termination. We will provide deliverables for all fully-paid milestones.`,
  },
  {
    title: "11. Governing Law & Disputes",
    content: `These Terms are governed by and construed in accordance with the laws of England and Wales.

In the event of a dispute, both parties agree to first attempt to resolve the matter informally by contacting us at hello@nocsha.studio. If the dispute cannot be resolved informally within 30 days, either party may refer the matter to the courts of England and Wales, which shall have exclusive jurisdiction.`,
  },
  {
    title: "12. Changes to These Terms",
    content: `We may update these Terms from time to time. When we do, we will update the "Last updated" date at the top of this page. Your continued use of our website or services after any changes constitutes your acceptance of the revised Terms.

We recommend reviewing this page periodically, particularly before engaging us for a new project.`,
  },
  {
    title: "13. Contact",
    content: `If you have any questions about these Terms, please get in touch:

Nocsha Studio
Email: hello@nocsha.studio
Location: London, United Kingdom
Website: nocsha.studio`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* ── Top nav bar ─────────────────────────────────────── */}
      <div className="border-b border-zinc-100 bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900">
              <span className="text-[12px] font-black text-white">N</span>
            </div>
            <span className="text-[0.9375rem] font-bold tracking-[-0.02em] text-zinc-900">
              nocsha<span className="text-zinc-400">.studio</span>
            </span>
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900"
          >
            <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back to home
          </Link>
        </div>
      </div>

      {/* ── Hero ────────────────────────────────────────────── */}
      <div className="border-b border-zinc-100 bg-zinc-50">
        <div className="mx-auto max-w-[800px] px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-violet-100 bg-violet-50 px-4 py-2">
              <FileText size={14} className="text-violet-500" />
              <span className="text-xs font-semibold text-violet-600">Terms of Service</span>
            </div>

            <h1 className="mb-4 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-zinc-900">
              Terms of Service
            </h1>
            <p className="mb-6 text-[1.0625rem] leading-relaxed text-zinc-500">
              Please read these terms carefully before using our website or engaging Nocsha Studio for a project. They set out your rights and responsibilities as a visitor or client.
            </p>
            <p className="text-sm text-zinc-400">
              Last updated: <span className="font-medium text-zinc-600">{lastUpdated}</span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Quick-nav index ─────────────────────────────────── */}
      <div className="border-b border-zinc-100 bg-white">
        <div className="mx-auto max-w-[800px] px-6 py-8">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
            Contents
          </p>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {sections.map((s, i) => (
              <a
                key={i}
                href={`#section-${i}`}
                className="text-sm text-zinc-500 transition-colors hover:text-zinc-900"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="mx-auto max-w-[800px] px-6 py-16">
        <div className="flex flex-col gap-12">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              id={`section-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i < 3 ? i * 0.07 : 0 }}
            >
              {i > 0 && <div className="mb-10 h-px bg-zinc-100" />}

              <h2 className="mb-4 text-lg font-bold text-zinc-900">{section.title}</h2>
              <div className="space-y-3">
                {section.content.split("\n\n").map((para, j) => (
                  <p key={j} className="text-[0.9375rem] leading-[1.85] text-zinc-600 whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 rounded-2xl border border-zinc-200 bg-zinc-50 p-8"
        >
          <h3 className="mb-2 text-base font-bold text-zinc-900">Questions about our terms?</h3>
          <p className="mb-5 text-sm text-zinc-500">
            We believe in being straightforward. If anything is unclear, just ask.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:hello@nocsha.studio"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
            >
              hello@nocsha.studio
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900"
            >
              Contact form
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ── Footer ──────────────────────────────────────────── */}
      <div className="border-t border-zinc-100 bg-zinc-50">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row">
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} Nocsha Studio. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-sm text-zinc-400 hover:text-zinc-700 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm font-medium text-zinc-700">Terms of Service</Link>
          </div>
        </div>
      </div>

    </main>
  );
}
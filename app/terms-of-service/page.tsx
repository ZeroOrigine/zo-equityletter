// /terms-of-service for EquityLetter. Written by tools/legal-pages.js (ecosystem review item 4, 2026-12-06).
// Plain words. Every sentence here must stay true of the product.
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Terms of Service - EquityLetter",
  description: "The terms for using EquityLetter.",
}

const SECTIONS: { title: string; paragraphs: string[] }[] = [
  { title: "The agreement", paragraphs: [
    "These terms apply when you use EquityLetter. If you do not agree with them, please do not use it.",
  ] },
  { title: "The service", paragraphs: [
    "EquityLetter explains stock options, RSUs and other equity pay in plain words, with a glossary, an offer comparison tool and a newsletter.",
    "EquityLetter is educational. It is not financial, tax, legal or investment advice. Results from the comparison tool are estimates based on the numbers you enter. Talk to a licensed adviser before you make a decision about a job offer or your equity.",
  ] },
  { title: "Your account", paragraphs: [
    "Keep your sign-in details to yourself. You are responsible for what happens in your account. Tell us at hello@zeroorigine.com if you think someone else has used it.",
  ] },
  { title: "Plans and payment", paragraphs: [
    "Prices are shown on the pricing page. Payments are processed by Stripe. To cancel a paid plan or to ask for a refund, write to hello@zeroorigine.com.",
  ] },
  { title: "Your data", paragraphs: [
    "What you enter stays yours. You give us permission to store and process it only to run EquityLetter for you. The privacy policy says what we collect and how to have it deleted.",
  ] },
  { title: "Fair use", paragraphs: [
    "Do not use EquityLetter to break the law, to harm others, or to try to break or overload the service.",
  ] },
  { title: "No warranty, limited liability", paragraphs: [
    "EquityLetter is provided as it is. We work to keep it correct and available, but we do not promise it will be free of errors or always online. To the extent the law allows, our total liability to you is limited to the amount you paid us in the 12 months before the claim.",
  ] },
  { title: "Ending", paragraphs: [
    "You can stop using EquityLetter at any time. We may suspend an account that breaks these terms.",
  ] },
  { title: "Who runs EquityLetter", paragraphs: [
    "EquityLetter is a product of ZeroOrigine, based in Ontario, Canada. ZeroOrigine products are built and operated largely by AI systems. A human founder is responsible for them.",
  ] },
  { title: "Changes and contact", paragraphs: [
    "If these terms change in a way that matters, we will say so on this page and change the date at the top. Questions: hello@zeroorigine.com.",
  ] },
]

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="text-lg font-bold text-gray-900">EquityLetter</Link>
          <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-gray-900">Back home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-extrabold tracking-tight">Terms of Service</h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: 6 December 2026</p>
        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-7 text-gray-700">{paragraph}</p>
            ))}
          </section>
        ))}
      </main>
      <footer className="border-t border-gray-200">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} EquityLetter, a ZeroOrigine product</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gray-900">Privacy Policy</Link>
            <a href="mailto:hello@zeroorigine.com" className="hover:text-gray-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

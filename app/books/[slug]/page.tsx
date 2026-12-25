import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BooksNav from "../BooksNav";
import BeneathEdenAmazonLink from "../BeneathEdenAmazonLink";
import openings from "../openings.json";
import { completedBooks } from "../saga";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return completedBooks.map(book => ({ slug: book.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = completedBooks.find(candidate => candidate.slug === slug);
  if (!book) return {};
  return {
    title: `${book.title} — Chapter One Preview | Elijah Blaze`,
    description: `Read a limited opening excerpt from Richard Allen Lee’s ${book.title}.`,
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: { title: `${book.title} | Elijah Blaze Reading Room`, url: `/books/${book.slug}` },
  };
}

export default async function OpeningPage({ params }: Props) {
  const { slug } = await params;
  const book = completedBooks.find(candidate => candidate.slug === slug);
  if (!book || !(slug in openings)) notFound();
  const opening = openings[slug as keyof typeof openings];
  return <main className="opening-page" id="main-content">
    <a className="skip-link" href="#opening">Skip to the opening excerpt</a>
    <BooksNav />
    <header className="opening-header">
      <Link className="opening-back" href="/books">← Back to the books</Link>
      <p className="kicker">BOOK {book.number} / MANUSCRIPT PREVIEW</p>
      <h1>{book.title}</h1>
      <p>By Richard Allen Lee</p>
      {book.number === "01" && <div className="opening-retail"><BeneathEdenAmazonLink /></div>}
      {book.number === "02" && <p className="opening-reading-order">Reading order: <Link href="/books/beneath-eden">start with Beneath Eden.</Link></p>}
    </header>
    <article className="opening-sheet" id="opening" aria-labelledby="chapter-heading">
      <header><p>{opening.chapter}</p><h2 id="chapter-heading">{opening.heading}</h2></header>
      <p className="opening-label">Opening excerpt from the manuscript. This is not the full chapter.</p>
      <div className="opening-text">{opening.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <p className="opening-end"><span aria-hidden="true">◈</span> End of opening preview</p>
      <p className="opening-copyright">Copyright © 2026 Richard Allen Lee. All rights reserved.</p>
    </article>
    <div className="opening-next"><Link className="button text-button" href="/books">← Return to the reading room</Link>{book.number === "01" ? <BeneathEdenAmazonLink className="button primary" /> : <Link className="button primary" href="/#signal">Follow release news ↗</Link>}</div>
  </main>;
}

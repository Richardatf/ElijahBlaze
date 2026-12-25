import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import BooksNav from "./BooksNav";
import BeneathEdenAmazonLink from "./BeneathEdenAmazonLink";
import { saga, completedBooks } from "./saga";

export const metadata: Metadata = {
  title: "Books & Reading Room | Elijah Blaze",
  description: "Discover the seven-book Elijah Blaze saga. Read genuine chapter openings of Beneath Eden and The Guardian’s Dream, and discover the story and coloring book.",
  alternates: { canonical: "/books" },
  openGraph: { title: "Books & Reading Room | Elijah Blaze", url: "/books" },
};

export default function BooksPage() {
  return <main id="main-content" className="reading-hub">
    <a className="skip-link" href="#reading-room">Skip to the reading room</a>
    <BooksNav />
    <section className="books-hero" id="reading-room">
      <div>
        <p className="kicker">THE ELIJAH BLAZE SAGA / READING ROOM</p>
        <h1>Some dreams<br/>are <i>not your own.</i></h1>
        <p className="books-hero-lead">Before Elijah Blaze, there was Elijah Blue. Follow a sixteen-year-old dreamer into an ancient mystery beneath the Arizona desert.</p>
        <p className="books-author">Seven novels by Richard Allen Lee. Two completed manuscripts, five planned volumes.</p>
        <div className="reading-actions">
          <Link className="button primary" href="/books/beneath-eden">Read the first opening <span aria-hidden="true">↗</span></Link>
          <BeneathEdenAmazonLink />
          <a className="button text-button" href="#coloring-book">Story &amp; coloring book <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="books-hero-seal" aria-hidden="true"><span>◈</span><span>01</span><small>THE FIRST DOOR</small></div>
    </section>
    <section className="reading-shelf" aria-labelledby="shelf-heading">
      <div className="reading-heading">
        <div><p className="kicker">START YOUR JOURNEY</p><h2 id="shelf-heading">The first two novels</h2></div>
        <p>Read the opening passages from the actual manuscripts, not adaptations. Book II is best read after Book I.</p>
      </div>
      <div className="reading-grid">
        {completedBooks.map(book => <article className="reading-card" key={book.slug}>
          <div className={`reading-tile reading-tile-${book.number}`} aria-hidden="true"><span>BOOK {book.number}</span><b>{book.number === "01" ? "◈" : "◎"}</b><span>{book.theme.toUpperCase()}</span></div>
          <div className="reading-card-copy">
            <p className="reading-status"><span aria-hidden="true">●</span> Manuscript complete</p>
            <h3>{book.title}</h3>
            <p>{book.copy}</p>
            <div className="card-reading-actions"><Link className="button primary" href={`/books/${book.slug}`}>Read opening <span aria-hidden="true">↗</span></Link>{book.number === "01" && <BeneathEdenAmazonLink />}</div>
          </div>
        </article>)}
      </div>
      <p className="reading-note">These are limited manuscript previews. Book I has an Amazon listing; see the retailer for current formats, availability and pricing. Release details for Book II have not yet been announced.</p>
    </section>
    <section className="reading-coloring" id="coloring-book" aria-labelledby="coloring-title">
      <Image src="/assets/beneath-eden-coloring-cover.webp" alt="The Beneath Eden Story and Coloring Book cover: Elijah and the blue-and-gold ancient Bearer with a Star of David chest emblem in a garden" width={560} height={724} sizes="(max-width: 700px) 72vw, 280px" />
      <div>
        <p className="kicker">A DIFFERENT WAY TO EXPLORE</p>
        <h2 id="coloring-title">Beneath Eden:<br/><i>The Story &amp; Coloring Book</i></h2>
        <p className="reading-status"><span aria-hidden="true">●</span> Illustrated manuscript prepared</p>
        <p>Meet Elijah, discover the hidden garden, and bring the story to life with your own colors. This companion edition pairs short story passages with 28 adventures to read and color.</p>
        <p className="reading-note">The story and coloring book introduces younger readers to the universe. Edition availability will be announced when confirmed.</p>
        <Link href="/#signal" className="button primary">Follow release news <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <section className="reading-roadmap" id="saga" aria-labelledby="saga-heading">
      <div className="reading-heading">
        <div><p className="kicker">READ IN ORDER</p><h2 id="saga-heading">The seven-book saga</h2></div>
        <p>A journey from curiosity to restoration. Planned volumes may evolve as the series develops.</p>
      </div>
      <ol className="reading-series">
        {saga.map(book => <li key={book.slug}>
          <span className="reading-number">{book.number}</span>
          <div><h3>{book.title}</h3><p>{book.copy}</p></div>
          <div className="reading-series-meta"><span>{book.theme}</span>{book.status === "complete" ? <Link href={`/books/${book.slug}`}>Read opening ↗</Link> : <small>Planned volume</small>}{book.number === "01" && <BeneathEdenAmazonLink className="series-amazon" />}</div>
        </li>)}
      </ol>
    </section>
    <section className="reading-footer-cta">
      <p className="kicker">MORE OF THE HIDDEN WORLD</p><h2>Every door reveals something different.</h2>
      <p>Explore the comics slate, the game development roadmap, or the living Blaze Codex.</p>
      <div className="reading-actions"><Link className="button text-button" href="/comics">Comics ↗</Link><Link className="button text-button" href="/game">Game ↗</Link><Link className="button text-button" href="/#codex">Codex ↗</Link></div>
    </section>
  </main>;
}

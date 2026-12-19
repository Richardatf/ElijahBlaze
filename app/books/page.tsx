import type { Metadata } from "next";
import Link from "next/link";
import { saga } from "./story";
import { StoryReader } from "./StoryReader";
import styles from "./books.module.css";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Beneath Eden | The Elijah Blaze Saga",
  description: "Explore the seven novels of Elijah Blaze and read illustrated draft chapters from Beneath Eden.",
  alternates: { canonical: "/books" },
};

export default function BooksPage() {
  return (
    <main id="main-content" className={styles.page}>
      <a className="skip-link" href="#reading">Skip to illustrated reading</a>
      <header className="nav-shell">
        <Link className="brand" href="/"><span className="brand-mark">EB</span><span>ELIJAH BLAZE</span></Link>
        <nav aria-label="Books navigation"><Link href="/">Home</Link><Link href="/game">Game</Link><Link href="/comics">Comics</Link><a href="#reading">Read</a><a href="#saga">Saga</a></nav>
        <Link className="nav-signal" href="/#signal"><span/>SIGNAL LIVE</Link>
      </header>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.kicker}>THE ELIJAH BLAZE SAGA · BOOK ONE</p>
          <h1>Beneath<br/><em>Eden</em></h1>
          <p className={styles.tag}>Some dreams are not your own.</p>
          <p className={styles.intro}>Sixteen-year-old Elijah Blue has always been curious about the empty places on maps. When his dreams begin showing him places that should not exist, he follows a faint signal toward the Arizona desert—and a mystery older than anyone remembers.</p>
          <div className={styles.heroActions}><a className={styles.primary} href="#reading">Read the illustrated preview <span aria-hidden="true">↓</span></a><a className={styles.secondary} href="#saga">Explore the seven novels</a></div>
          <p className={styles.note}>YA science fantasy · Novel in development</p>
        </div>
        <figure className={styles.heroArt}>
          <img src="/assets/beneath-eden/dream.webp" alt="An ancient stone chamber with a distant amber doorway and delicate blue light" fetchPriority="high" />
          <figcaption>Story illustration · The dream beneath the desert</figcaption>
        </figure>
      </section>
      <StoryReader />
      <section className={styles.saga} id="saga">
        <div className={styles.heading}><div><p className={styles.kicker}>THE SEVEN NOVELS</p><h2>One journey.<br/><em>Seven awakenings.</em></h2></div><p>Seven linked volumes, each marked by a distinct color and symbol. One visual language connects every stage of Elijah and AZEL’s journey.</p></div>
        <div className={styles.shelf}>
          {saga.map((book,i) => <article className={styles.volume} key={book.number} style={{"--volume-accent":book.color} as CSSProperties}>
            <div className={styles.cover} data-volume={book.number} aria-hidden="true"><div className={styles.coverSeries}>ELIJAH BLAZE</div><span className={styles.coverNumber}>BOOK {book.number}</span><span className={styles.coverSymbol}>{book.symbol}</span><div className={styles.coverTitle}>{book.title}</div><span className={styles.coverTheme}>{book.theme}</span><span className={styles.coverRule}/></div>
            <h3>{book.title}</h3><p className={styles.theme}>{book.theme}</p><p>{book.description}</p>
            {i===0 ? <a className={styles.textLink} href="#reading">Read draft preview <span aria-hidden="true">↗</span></a> : <span className={styles.planned}>Planned volume</span>}
          </article>)}
        </div>
      </section>
      <section className={styles.promise}><p className={styles.kicker}>THE BOOK ONE PROMISE</p><h2>Mystery before mech.</h2><p>Elijah is curious before he is chosen. AZEL is architecture before armor. Their bond begins with wonder, trust and discovery.</p><Link className={styles.secondary} href="/#signal">Receive future chapter updates</Link></section>
      <footer className={styles.footer}><Link href="/">Elijah Blaze Studios</Link><Link href="/game">The Hollow Court</Link><Link href="/comics">Comics</Link><Link href="/#codex">Blaze Codex</Link></footer>
    </main>
  );
}

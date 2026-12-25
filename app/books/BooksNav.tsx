import Link from "next/link";

export default function BooksNav() {
  return <header className="nav-shell reading-nav">
    <Link className="brand" href="/" aria-label="Elijah Blaze home"><span className="brand-mark">EB</span><span>ELIJAH BLAZE</span></Link>
    <nav aria-label="Primary navigation">
      <Link href="/">Home</Link>
      <Link href="/books" aria-current="page">Books</Link>
      <Link href="/game">Game</Link>
      <Link href="/comics">Comics</Link>
      <Link href="/#codex">Codex</Link>
      <Link href="/#studio">Studio</Link>
    </nav>
    <Link className="nav-signal" href="/#signal"><span/>SIGNAL LIVE</Link>
  </header>;
}

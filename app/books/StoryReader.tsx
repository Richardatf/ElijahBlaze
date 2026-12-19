"use client";
import { useEffect, useRef, useState } from "react";
import { chapters } from "./story";
import styles from "./books.module.css";

const key = "elijah-blaze-beneath-eden-reader-v1";
export function StoryReader() {
  const [chapter, setChapter] = useState(0);
  const [large, setLarge] = useState(false);
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      if (Number.isInteger(saved.chapter) && saved.chapter >= 0 && saved.chapter < chapters.length) setChapter(saved.chapter);
      setLarge(saved.large === true);
      setDark(saved.dark === true);
    } catch { /* reading works even with disabled storage */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(key, JSON.stringify({ chapter, large, dark })); } catch { /* optional persistence */ }
  }, [chapter, large, dark, ready]);
  const current = chapters[chapter];
  function navigate(index: number) {
    if (index < 0 || index >= chapters.length) return;
    setChapter(index);
    requestAnimationFrame(() => { title.current?.focus({preventScroll:true}); title.current?.scrollIntoView({block:"start",behavior:"instant"}); });
  }

  return (
    <section className={styles.readerSection} id="reading" aria-labelledby="preview-title">
      <div className={styles.heading}><div><p className={styles.kicker}>THE ILLUSTRATED READING ROOM</p><h2 id="preview-title">Enter the first dream.</h2></div><p>Read two newly written draft chapters from Beneath Eden. Preview text and illustrations may evolve before publication.</p></div>
      <div className={styles.reader} data-dark={dark}>
        <aside className={styles.contents} aria-label="Chapter selection">
          <p className={styles.readerLabel}>BENEATH EDEN</p>
          <h3>Contents</h3>
          <ol>{chapters.map((item,i) => <li key={item.title}><button type="button" aria-current={i===chapter?"step":undefined} onClick={()=>navigate(i)}><span>{item.subtitle}</span>{item.title}</button></li>)}</ol>
          <p className={styles.readProgress}>Chapter {chapter + 1} of {chapters.length}</p>
          <progress max={chapters.length} value={chapter+1} aria-label="Chapter position"/>
        </aside>
        <div className={styles.readerBody}>
          <div className={styles.readerTools} aria-label="Reading preferences"><span>Draft preview</span><div><button type="button" aria-pressed={large} onClick={()=>setLarge(!large)}>Large text</button><button type="button" aria-pressed={dark} onClick={()=>setDark(!dark)}>Night mode</button></div></div>
          <figure className={styles.illustration}><img src={current.image} alt={current.alt} loading="lazy"/><figcaption>{current.caption}</figcaption></figure>
          <article className={styles.prose} data-large={large}>
            <p className={styles.chapterNumber}>{current.subtitle}</p>
            <h3 ref={title} tabIndex={-1}>{current.title}</h3>
            {current.paragraphs.map((paragraph,i)=><p className={i===0?styles.firstParagraph:undefined} key={i}>{paragraph}</p>)}
          </article>
          <div className={styles.readerNav}>
            <button type="button" disabled={chapter===0} onClick={()=>navigate(chapter-1)}>← Previous chapter</button>
            {chapter < chapters.length-1 ? <button type="button" onClick={()=>navigate(chapter+1)}>Next chapter →</button> : <a href="/#signal">Get future chapters →</a>}
          </div>
        </div>
      </div>
    </section>
  );
}

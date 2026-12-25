import Link from "next/link";

const trailer = "/assets/elijah-blaze-saga-trailer.mp4";

/** Transcript from the finished trailer's saved narration and on-screen title. */
const transcript = [
  { time: "00:00", visual: "A boy walks through a desert at dusk toward glowing golden lines in a rock face.", narration: "Beneath the Arizona desert, something ancient is waking. A sixteen-year-old desert listener is the first to hear its call." },
  { time: "00:10", visual: "He stands in a luminous hall of towering arches across from a blue-and-gold guardian.", narration: "An impossible world of living architecture waits beneath the surface. Every choice brings him closer to the mystery." },
  { time: "00:21", visual: "Illustrated novels, open coloring pages and comic panels rest on a wooden table.", narration: "Explore the novels, illustrated coloring adventures, and comics still unfolding in the Elijah Blaze saga." },
  { time: "00:30", visual: "A wide, golden-lit chamber with an open book transitions to the persistent title, “The Elijah Blaze Saga” and “ElijahBlaze.com.”", narration: "Discover the Codex, follow the Hollow Court game project, and begin your journey at ElijahBlaze.com." },
] as const;

export default function SagaTrailer() {
  return <section id="trailer" className="saga-trailer" aria-labelledby="trailer-heading">
    <div className="trailer-copy">
      <p className="kicker">OFFICIAL SAGA TRAILER / 0:39</p>
      <h2 id="trailer-heading">The mystery <i>is waking.</i></h2>
      <p>A first glimpse into Elijah’s world: the desert, the architecture beneath it, and the stories waiting to be discovered.</p>
      <Link className="button primary" href="/books/beneath-eden">Begin with the novel <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="trailer-media">
      <video
        controls
        preload="none"
        playsInline
        poster="/assets/elijah-blaze-saga-trailer-poster.webp"
        aria-label="Official Elijah Blaze Saga trailer"
        aria-describedby="trailer-description"
        width={1920}
        height={1080}
      >
        <source src={trailer} type="video/mp4" />
        <p>Your browser cannot play this video. <a href={trailer}>Open the trailer MP4.</a></p>
      </video>
      <p id="trailer-description">Official narrated trailer. 39 seconds, with captions visible in the video. <a href={trailer}>Open MP4 (10.4 MB)</a> <span aria-hidden="true">·</span> <a href="https://youtu.be/ZOBcBA9isl4">Watch on YouTube</a></p>
      <details id="trailer-transcript" className="trailer-transcript">
        <summary>Read the trailer transcript</summary>
        <div className="transcript-body">
          <p className="transcript-intro">Narration and visual descriptions.</p>
          <ol>
            {transcript.map(scene => <li key={scene.time}>
              <span className="trailer-time">{scene.time}</span>
              <div>
                <p className="transcript-visual"><strong>Visual:</strong> {scene.visual}</p>
                <p><strong>Narration:</strong> {scene.narration}</p>
              </div>
            </li>)}
          </ol>
        </div>
      </details>
    </div>
  </section>;
}

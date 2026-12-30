"use client";
import { useState } from "react";
import { books } from "@/content";

export function Shelf() {
  const [i, setI] = useState(2);
  const book = books[i];
  return (
    <section className="chapter" id="shelf">
      <header className="head">
        <h2>Books that stayed</h2>
        <p>Pull one off the shelf.</p>
      </header>
      <ul className="shelf">
        {books.map((b, n) => (
          <li key={b.title}>
            <button
              className="spine"
              aria-pressed={n === i}
              aria-label={`${b.title} by ${b.author}`}
              onClick={() => setI(n)}
              style={{ background: b.color, height: b.h, width: b.w, color: b.color === "#e8dfcc" || b.color === "#d9b44a" ? "#231c10" : "#fff" }}
            >
              <span>{b.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="plank" />
      <div className="book-note" aria-live="polite">
        <h3>{book.title}</h3>
        <p>{book.author}. {book.note}</p>
      </div>
    </section>
  );
}

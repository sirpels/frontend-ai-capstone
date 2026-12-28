import { Fragment } from "react";

// Splits heading text into words for a word-by-word reveal.
// Screen readers get the text once, as plain words (visually hidden copy);
// the animated words are hidden from them, so nothing is read word by word.
// Each word sits in a clipping box (.split-word) and its inner span rises
// into view. --word numbers the words; `offset` continues the count across
// several lines of one heading. Without motion, the words are plain text.
export default function SplitText({ text, offset = 0 }) {
  const words = text.split(" ");

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className="split-word">
              <span className="split-word__inner" style={{ "--word": offset + index }}>
                {word}
              </span>
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}

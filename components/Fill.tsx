// Renders text, highlighting any "[FILL: ...]" placeholder so missing facts are obvious.
export default function Fill({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[FILL:[^\]]*\])/).map((part, i) =>
        part.startsWith("[FILL:") ? <mark key={i} className="fill">{part}</mark> : part,
      )}
    </>
  );
}

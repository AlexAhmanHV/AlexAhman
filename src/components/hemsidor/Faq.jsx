export default function Faq({ title, items }) {
  return (
    <section className="hwBlock hwFaq">
      <div className="hwInner hwFaqRow">
        <h2>{title}</h2>
        <div>
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

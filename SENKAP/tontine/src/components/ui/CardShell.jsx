function CardShell({ title, children }) {
  return (
    <section className="bb-cardShell" aria-label={title}>
      <div className="bb-cardShell__header">
        <div className="bb-cardShell__title">{title}</div>
      </div>
      <div className="bb-cardShell__body">{children}</div>
    </section>
  )
}

export default CardShell


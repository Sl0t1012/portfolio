export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>{t.footer.rights}</span>
        <span>{t.footer.place}</span>
      </div>
    </footer>
  )
}

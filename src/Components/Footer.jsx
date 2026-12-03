function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <span className="footer-left">
        © {year} Country Master &nbsp;·&nbsp; All rights reserved
      </span>
      <span className="footer-right">
        Data stored in &nbsp;<code>localStorage</code>&nbsp;
        <span className="footer-key">( key: <strong>country_master_data</strong> )</span>
      </span>
    </footer>
  );
}

export default Footer;

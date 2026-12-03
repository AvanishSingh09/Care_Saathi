import { Badge } from "@/components/ui/badge";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <span className="footer-left">
        © {year} Country Master &nbsp;·&nbsp; All rights reserved
      </span>
      <span className="footer-right">
        Data stored in
        <Badge variant="secondary" className="bg-slate-800 text-teal-300 border-slate-700 font-mono text-[11px] px-2 py-0.5">
          localStorage
        </Badge>
        <span className="footer-key">( key: <strong>country_master_data</strong> )</span>
      </span>
    </footer>
  );
}

export default Footer;

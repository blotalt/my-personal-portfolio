import { Link } from "react-router-dom";
import LanguageToggle from "../LanguageToggle";
import { UI, useLang } from "../i18n";

// Top bar for detail pages: back link on the left, language switch on the right.
export default function PageTop() {
  const { tr } = useLang();
  return (
    <div className="hp-page-top">
      <Link to="/" className="hp-btn hp-btn-ghost">
        {tr(UI.back)}
      </Link>
      <LanguageToggle />
    </div>
  );
}

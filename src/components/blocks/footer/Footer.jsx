import { footer } from "../../../content/site.js";
import CTA from "../CTA.jsx";
import Ticker from "../../ui/Ticker.jsx";
import SocialLinks from "./SocialLinks.jsx";
import FooterLinks from "./FooterLinks.jsx";
import Newsletter from "./Newsletter.jsx";
import Legal from "./Legal.jsx";

function Footer() {
  return (
    <footer className="mt-12 flex flex-col gap-gutter">
      <CTA {...footer.cta} />
      <Ticker texts={footer.ticker} />
      <SocialLinks items={footer.socials} />
      <FooterLinks columns={footer.links} />
      <Newsletter {...footer.newsletter} />
      <Legal {...footer.legal} />
    </footer>
  );
}

export default Footer;

import CTASection from "../CTASection.jsx";
import Ticker from "../../ui/Ticker.jsx";
import Card from "../../ui/Card.jsx";
import Socials from "./Socials.jsx";
import FooterLinks from "./FooterLinks.jsx";
import Newsletter from "./Newsletter.jsx";
import TermsAndPolicies from "./TermsAndPolicies.jsx";

const TICKER_TEXTS = [
  "Follow us on social media",
  "Follow us on social media",
  "Follow us on social media",
  "Follow us on social media",
  "Follow us on social media",
];

function Footer() {
  return (
    <footer className="mt-12 flex flex-col gap-1">
      <CTASection />
      <Ticker styles="bg-neutral-10 w-full" texts={TICKER_TEXTS} />
      <Socials />
      <FooterLinks />
      <Newsletter />
      <TermsAndPolicies />
    </footer>
  );
}

export default Footer;

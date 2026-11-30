import Card from "../ui/Card.jsx";
import Ticker from "../ui/Ticker.jsx";
import Text from "../ui/Text.jsx";
import ActionLink from "../ui/ActionLink.jsx";

function Hero({ title, text, action, ticker }) {
  return (
    <Card
      as="section"
      padding="none"
      gap="stack"
      className="relative px-card pt-card pb-24"
    >
      <Text variant="display">{title}</Text>
      <ActionLink tone="accent" icon={action.icon} label={action.label} />
      <Text tone="subtle">{text}</Text>
      <Ticker
        tone="inset"
        texts={ticker}
        className="absolute inset-x-card bottom-4"
      />
    </Card>
  );
}

export default Hero;

import Card from "../ui/Card.jsx";
import Section from "../ui/Section.jsx";
import Text from "../ui/Text.jsx";
import IconTile from "../ui/IconTile.jsx";
import Button from "../ui/Button.jsx";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function ServiceCard({
  title,
  bid,
  text,
  icon,
  actionLabel = "Book a call",
  ...buttonProps
}) {
  return (
    <Card gap="stack">
      <div className="flex items-center gap-3.5">
        <IconTile icon={icon} />
        <Text variant="title">{title}</Text>
      </div>
      <div className="flex flex-col gap-tight">
        <Text as="strong" variant="subtitle">
          Starts from {usd.format(bid)}
        </Text>
        <Text>{text}</Text>
      </div>
      <Button {...buttonProps}>{actionLabel}</Button>
    </Card>
  );
}

function Services({ title, items }) {
  return (
    <Section title={title}>
      {items.map((item) => (
        <ServiceCard key={item.title} {...item} />
      ))}
    </Section>
  );
}

export default Services;

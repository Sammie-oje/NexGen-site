import Card from "../ui/Card.jsx";
import Text from "../ui/Text.jsx";
import Button from "../ui/Button.jsx";

function CTA({ title, text, action, actionProps }) {
  return (
    <Card as="section" tone="accent" padding="lg" gap="md">
      <div className="flex flex-col gap-0.5">
        <Text variant="display" tone="on-accent">
          {title}
        </Text>
        <Text tone="on-accent-muted">{text}</Text>
      </div>
      <Button variant="dark" icon={action.icon} {...actionProps}>
        {action.label}
      </Button>
    </Card>
  );
}

export default CTA;

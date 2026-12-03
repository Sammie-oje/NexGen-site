import { ArrowUpRight } from "lucide-react";
import ActionLink from "../ui/ActionLink.jsx";
import Text from "../ui/Text.jsx";
import Card from "../ui/Card.jsx";
import Section from "../ui/Section.jsx";

function ReasonCard({ title, text, actionLabel = "Learn more" }) {
  return (
    <Card>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-tight">
          <Text variant="title">{title}</Text>
          <Text>{text}</Text>
        </div>
        <ActionLink icon={ArrowUpRight} label={actionLabel} />
      </div>
    </Card>
  );
}

function Reasons({ title, items }) {
  return (
    <Section title={title}>
      {items.map((item) => (
        <ReasonCard key={item.title} {...item} />
      ))}
    </Section>
  );
}

export default Reasons;

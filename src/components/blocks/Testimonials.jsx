import { ArrowRight } from "lucide-react";
import Card from "../ui/Card.jsx";
import Section from "../ui/Section.jsx";
import Text from "../ui/Text.jsx";
import Avatar from "../ui/Avatar.jsx";
import IconCircle from "../ui/IconCircle.jsx";

export function TestimonialCard({ title, text, name, occupation, image }) {
  return (
    <Card as="figure" padding="none" className="overflow-hidden">
      <div className="flex flex-col gap-4 p-card">
        <Text variant="subtitle">{title}</Text>
        <Text>{text}</Text>
      </div>

      <figcaption className="flex items-center justify-between bg-raised px-5 py-4">
        <div className="flex items-center justify-center gap-tight">
          <Avatar src={image} name={name} />
          <div className="flex flex-col">
            <Text as="span" variant="label" caps={false}>
              {name}
            </Text>
            <Text as="span" tone="muted">
              {occupation}
            </Text>
          </div>
        </div>
        <IconCircle icon={ArrowRight} />
      </figcaption>
    </Card>
  );
}

function Testimonials({ title, items }) {
  return (
    <Section title={title}>
      {items.map((item) => (
        <TestimonialCard key={item.name} {...item} />
      ))}
    </Section>
  );
}

export default Testimonials;

import { ArrowUpRight, ArrowDown } from "lucide-react";
import Card from "../ui/Card.jsx";
import CardGroup from "../ui/CardGroup.jsx";
import Text from "../ui/Text.jsx";
import IconTile from "../ui/IconTile.jsx";
import { Tag } from "../ui/Tag.jsx";
import Section from "../ui/Section.jsx";
import ActionLink from "../ui/ActionLink.jsx";

export function WorkCard({
  title,
  category,
  time,
  text,
  icon,
  productImage,
  ...linkProps
}) {
  return (
    <CardGroup as="article">
      <img src={productImage} alt={`${title} product snapshot`} />
      <Card gap="stack">
        <div className="flex items-center gap-tight">
          <IconTile icon={icon} />
          <Text variant="label" tone="heading">
            {title}
          </Text>
        </div>

        <div className="flex flex-col gap-tight">
          <Tag label="Category" value={category} />
          <Tag label="Time taken" value={`${time} months`} />
        </div>

        <Text>{text}</Text>

        <ActionLink
          tone="raised"
          icon={ArrowUpRight}
          label="Details"
          {...linkProps}
        />
      </Card>
    </CardGroup>
  );
}

function Works({
  title,
  items,
  viewAll = { label: "All works", icon: ArrowDown },
}) {
  return (
    <Section title={title}>
      {items.map((item) => (
        <WorkCard key={item.title} {...item} />
      ))}

      {viewAll && (
        <Card align="center">
          <ActionLink
            icon={viewAll.icon}
            label={viewAll.label}
            {...viewAll.props}
          />
        </Card>
      )}
    </Section>
  );
}

export default Works;

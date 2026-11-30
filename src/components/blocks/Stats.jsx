import Card from "../ui/Card.jsx";
import CardGroup from "../ui/CardGroup.jsx";
import ActionLink from "../ui/ActionLink.jsx";
import Stat from "../ui/Stat.jsx";

function Stats({ items, featured, action, actionProps }) {
  return (
    <CardGroup columns={2} aria-label="Key figures">
      {items.map((stat) => (
        <Card key={stat.label} padding="sm" align="center">
          <Stat {...stat} />
        </Card>
      ))}

      {featured && (
        <Card padding="sm" align="center" className="col-span-full">
          <Stat {...featured} />
        </Card>
      )}

      {action && (
        <Card padding="sm" align="center" className="col-span-full">
          <ActionLink
            icon={action.icon}
            label={action.label}
            {...actionProps}
          />
        </Card>
      )}
    </CardGroup>
  );
}

export default Stats;

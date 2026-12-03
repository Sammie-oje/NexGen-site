import { Link } from "react-router-dom";
import Text from "../../ui/Text.jsx";
import Card from "../../ui/Card.jsx";
import { Badge } from "../../ui/Badge.jsx";

function LinkColumn({ header, links }) {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <Text variant="heading-mono">{header}</Text>
      <ul className="flex flex-col gap-gutter">
        {links.map(({ name, to, soon }) => (
          <li key={name} className="flex items-center gap-tight">
            <Text as={to ? Link : "span"} to={to} tone="muted">
              {name}
            </Text>
            {soon && <Badge>Soon</Badge>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterLinks({ columns }) {
  return (
    <Card>
      <nav className="flex gap-8 flex-wrap" aria-label="Footer navigation">
        {columns.map((column) => (
          <LinkColumn key={column.header} {...column} />
        ))}
      </nav>
    </Card>
  );
}

export default FooterLinks;

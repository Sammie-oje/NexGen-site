import Card from "../../ui/Card.jsx";

function SocialLinks({ items }) {
  return (
    <ul className="flex gap-gutter">
      {items.map(({ name, icon: Icon, href }) => (
        <li key={name} className="flex-1">
          <Card
            as="a"
            href={href}
            aria-label={name}
            align="center"
            className="h-full border border-stroke"
          >
            <Icon aria-hidden />
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;

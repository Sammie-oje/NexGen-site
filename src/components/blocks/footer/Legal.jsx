import Card from "../../ui/Card.jsx";
import Text from "../../ui/Text.jsx";
import Divider from "../../ui/Divider.jsx";

function Legal({ copywright, links }) {
  return (
    <Card align="center" gap="stack">
      <Text variant="eyebrow" tone="body" caps={false}>
        {copywright}
      </Text>
      <div className="flex flex-col gap-stack w-full text-center">
        {links.map((label, i) => (
          <div key={label} className="contents">
            {i > 0 && <Divider />}
            <Text as="span" variant="eyebrow" tone="body" caps={false}>
              {label}
            </Text>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default Legal;

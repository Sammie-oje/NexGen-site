import { ArrowUpRight } from "lucide-react";
import Card from "../../ui/Card.jsx";
import Text from "../../ui/Text.jsx";
import { Input } from "../../ui/Field.jsx";
import IconCircle from "../../ui/IconCircle.jsx";

function Newsletter({ eyebrow, title, placeholder, ...formProps }) {
  return (
    <Card gap="md">
      <div className="flex flex-col gap-1">
        <Text as="h3" variant="eyebrow">
          {eyebrow}
        </Text>
        <Text as="strong" variant="title">
          {title}
        </Text>
      </div>

      <form className="flex gap-tight" {...formProps}>
        <Input
          variant="underline"
          type="email"
          name="email"
          aria-label="Email-address"
          placeholder={placeholder}
        />
        <IconCircle
          as="button"
          type="submit"
          aria-label="Subscribe"
          icon={ArrowUpRight}
          className="self-end"
        />
      </form>
    </Card>
  );
}

export default Newsletter;

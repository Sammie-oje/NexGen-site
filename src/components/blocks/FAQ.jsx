import Card from "../ui/Card.jsx";
import Section from "../ui/Section.jsx";
import Text from "../ui/Text.jsx";
import Divider from "../ui/Divider.jsx";
import Accordion from "../ui/Accordion.jsx";
import Field from "../ui/Field.jsx";
import Button from "../ui/Button.jsx";

export function AskYourQuestion({ title, fields, submitLabel, ...formProps }) {
  return (
    <Card padding="lg" gap="stack">
      <Text variant="subtitle">{title}</Text>

      <Divider />

      <form className="flex flex-col gap-stack" {...formProps}>
        <div className="flex flex-col gap-3.5">
          {fields.map((field) => (
            <Field key={field.name} {...field} />
          ))}
        </div>
        <Button type="submit" variant="light">
          {submitLabel}
        </Button>
      </form>
    </Card>
  );
}

function FAQs({ title, items, form }) {
  return (
    <Section title={title} framed={false}>
      {items.map((item) => (
        <Accordion key={item.question} {...item} />
      ))}

      {form && <AskYourQuestion {...form} />}
    </Section>
  );
}

export default FAQs;

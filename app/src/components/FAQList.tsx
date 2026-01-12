import type { FAQ } from "../data/faq";
import { FAQItem } from "./FAQItem";

type Props = {
  faqs: FAQ[];
};

export function ListFaq({ faqs }: Props) {
  return (
    <ul>
      {faqs.map((faq) => (
        <FAQItem key={faq.id} faq={faq} />
      ))}
    </ul>
  );
}
import { useState } from "react";
import type { FAQ } from "../data/faq";

type Props = {
  faq: FAQ;
};

export function FAQItem({ faq }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className={`faq-item ${isOpen ? "open" : ""}`}>
      <button
        className="faq-question"
        onClick={() => setIsOpen(!isOpen)}
      >
        {faq.question}
      </button>

      <div className="faq-answer">
        <p>{faq.answer}</p>
      </div>

      <small>{faq.category}</small>
    </li>
  );
}

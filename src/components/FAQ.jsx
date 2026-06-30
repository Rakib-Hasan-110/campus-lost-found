import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "../data/mockData";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggle(index) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section className="section faq" id="faq">
      <div className="container">
        <span className="eyebrow">Good to know</span>
        <h2 className="section-heading">Frequently asked questions</h2>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className="faq-item" key={item.question}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggle(index)}
                >
                  <span>{item.question}</span>
                  <Plus size={18} className={`faq-item__icon ${isOpen ? "faq-item__icon--open" : ""}`} />
                </button>
                {isOpen && <p className="faq-item__answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

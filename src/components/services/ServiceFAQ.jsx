import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ServiceFAQ({ title = "Frequently Asked Questions", items }) {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-white text-center mb-12">{title}</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="bg-[#161b22] border border-gray-800 rounded-xl px-6 overflow-hidden">
              <AccordionTrigger className="text-white text-sm font-semibold hover:no-underline py-4">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 text-sm pb-4">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
import { useState } from "react";

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="bg-gray-300 text-black">
                <button
                    className="flex w-full items-center justify-between text-left"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="font-medium">{question}</span>
                    <span className="font-bold text-2xl p-1">{isOpen ? " - " : " + "}</span>
                </button>

                <div
                    className={`overflow-hidden ease-in-out 
                            transition-[max-height] 
                            duration-[1000ms]
                ${isOpen ? "max-h-96 opacity-100" : "max-h-0"}`}
                >
                    <p className="mt-2 text-gray-600">{answer}</p>
                </div>
            </div>
        </>
    )
};

export default function Accordion() {
    const faqs = [
        {
            question: "What is React?",
            answer:
                "React is a JavaScript library for building user interfaces developed by Facebook.",
        },
        {
            question: "What is Tailwind CSS?",
            answer:
                "Tailwind CSS is a utility-first CSS framework for creating custom designs quickly.",
        },
        {
            question: "What is an Accordion?",
            answer:
                "Accordion is a UI component that expands/collapses content when toggled.",
        },
    ];

    return (
        <div className="w-4/10 mx-auto mt-10 p-6 bg-white shadow rounded">
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            {faqs.map((faq, index) => (
                <FAQItem key={index} {...faq} />
            ))}
        </div>
    );
}
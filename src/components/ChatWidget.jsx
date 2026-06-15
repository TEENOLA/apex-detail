import { useState, useRef, useEffect } from "react";
import { services, faqs } from "../data/content";

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm here to help with questions about Apex Detail's services, pricing, or booking. What can I help with?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function getMockResponse(userInput) {
    const text = userInput.toLowerCase();

    if (text.includes("ceramic")) {
      return "Our ceramic coating starts from $599 and includes long-lasting nano-ceramic protection with a hydrophobic, scratch-resistant finish. It comes with a free aftercare kit and a complimentary 3-month inspection!";
    }
    if (text.includes("exterior") || text.includes("wash")) {
      return "Our Exterior Wash & Polish starts from $149 — includes a hand wash, clay bar treatment, machine polish, and a protective wax coat.";
    }
    if (text.includes("interior")) {
      return "Our Interior Deep Clean starts from $129 — full vacuum, steam clean, leather conditioning, and odour elimination.";
    }
    if (text.includes("mobile")) {
      return "Yes! We offer mobile detailing within 20km of Toronto for exterior washes and interior cleans, starting from $169. A $30 travel fee applies. Mobile ceramic coating isn't available.";
    }
    if (
      text.includes("how long") ||
      text.includes("time") ||
      text.includes("take")
    ) {
      return "Most details take 2-5 hours depending on the service. Ceramic coating appointments are scheduled as a full day.";
    }
    if (
      text.includes("hour") ||
      text.includes("open") ||
      text.includes("when")
    ) {
      return "We're open Mon-Sat, 8am-6pm. You can drop off your vehicle anytime during those hours!";
    }
    if (
      text.includes("price") ||
      text.includes("cost") ||
      text.includes("how much")
    ) {
      return "Our prices range from $129 for an interior deep clean to $599 for ceramic coating. The Full Detail Package at $249 is our most popular option. Want details on a specific service?";
    }
    if (
      text.includes("location") ||
      text.includes("address") ||
      text.includes("where")
    ) {
      return "We're located at 142 Lakeshore Blvd, Toronto, ON. Mon-Sat, 8am-6pm!";
    }
    if (
      text.includes("book") ||
      text.includes("appointment") ||
      text.includes("schedule")
    ) {
      return "You can book directly through the form on this page — just scroll down to 'Book your detail', fill in your details, and we'll confirm within 2 hours!";
    }
    return "Thanks for your question! For specific details, feel free to call us at +1 (416) 555-0192 or fill out the booking form below and we'll get back to you within 2 hours.";
  }

  function handleSend() {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const reply = getMockResponse(input);
      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: reply },
      ]);
      setIsLoading(false);
    }, 800);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-[#0a0a0a] border border-[#1f1f1f] flex flex-col shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f1f1f]">
            <span className="font-syne font-bold text-[14px] text-white">
              Apex<span className="text-[#c9a84c]">.</span> Assistant
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#888] hover:text-white transition-colors duration-150 text-[18px]"
            >
              ×
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`font-inter text-[13px] leading-relaxed max-w-[85%] px-3 py-2 ${
                  message.role === "user"
                    ? "bg-[#c9a84c] text-[#0a0a0a] self-end"
                    : "bg-[#1f1f1f] text-[#ddd] self-start"
                }`}
              >
                {message.content}
              </div>
            ))}
            {isLoading && (
              <div className="font-inter text-[13px] text-[#888] self-start px-3 py-2">
                Typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="flex items-center gap-2 px-4 py-3 border-t border-[#1f1f1f]">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question..."
              className="flex-1 font-inter text-[13px] bg-[#1f1f1f] text-white placeholder-[#666] px-3 py-2 outline-none"
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="font-inter text-[12px] font-medium uppercase tracking-widest bg-[#c9a84c] text-[#0a0a0a] px-4 py-2 hover:opacity-90 transition-opacity duration-150 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setIsOpen((previous) => !previous)}
        className="w-14 h-14 bg-[#c9a84c] text-[#0a0a0a] flex items-center justify-center text-[24px] hover:opacity-90 transition-opacity duration-150 shadow-lg"
      >
        {isOpen ? "×" : "💬"}
      </button>
    </div>
  );
}

export default ChatWidget;

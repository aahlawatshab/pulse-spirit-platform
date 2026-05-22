import { useEffect, useMemo, useRef, useState } from 'react';
import * as Icons from 'lucide-react';

const quickPrompts = [
  'Ceramic coating price',
  'Best package for my car',
  'How long does detailing take?',
  'Do you offer interior deep cleaning?',
];

const faqReplies = {
  'ceramic coating price': 'Ceramic coating pricing depends on vehicle size and paint condition. Most customers choose our premium coating package after a quick inspection. Use the booking section to request an exact quote.',
  'best package for my car': 'For daily-driven cars, we usually recommend a combo of wash, paint decontamination, polishing, and protection. If your paint needs deeper correction, ceramic coating or PPF is the better upgrade.',
  'how long does detailing take?': 'A standard detailing appointment usually takes 2 to 4 hours. Ceramic coating, paint correction, and PPF can take longer depending on the vehicle and finish required.',
  'do you offer interior deep cleaning?': 'Yes. We provide interior deep cleaning for seats, carpets, dashboards, door panels, and odor treatment. You can mention your vehicle type in the booking form for a tailored recommendation.',
};

function buildReply(message) {
  const normalized = message?.trim()?.toLowerCase();

  if (!normalized) {
    return 'Please share your question and I will guide you with pricing, service suggestions, and booking help.';
  }

  const matchedEntry = Object.entries(faqReplies)?.find(([key]) => normalized.includes(key));

  if (matchedEntry?.[1]) {
    return matchedEntry[1];
  }

  if (normalized.includes('price') || normalized.includes('cost')) {
    return 'Pricing depends on the service, vehicle size, and paint condition. Ceramic coating, polishing, and interior detailing each have different pricing tiers. Share your car type for a faster estimate.';
  }

  if (normalized.includes('book') || normalized.includes('appointment')) {
    return 'You can book directly from the appointment section. Choose your service, vehicle type, preferred date, and contact details, then send the request on WhatsApp.';
  }

  if (normalized.includes('ppf')) {
    return 'PPF is ideal for protecting high-impact paint areas from chips and scratches. It is best for new or premium vehicles where long-term paint protection matters.';
  }

  if (normalized.includes('wash')) {
    return 'We offer premium wash and steam wash options designed for safe cleaning, gloss enhancement, and protection-friendly maintenance.';
  }

  return 'I can help with pricing, package recommendations, coating advice, interior detailing, and booking support. Ask about your vehicle type or the service you need.';
}

export default function FloatingChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: 'Welcome to Jimmy Auto Detailing Jind. Ask about pricing, packages, ceramic coating, PPF, or booking assistance.',
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef?.current?.scrollTo({ top: scrollRef?.current?.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const canSend = useMemo(() => inputValue?.trim()?.length > 0 && !isTyping, [inputValue, isTyping]);

  const sendMessage = (messageText) => {
    const nextText = messageText?.trim();
    if (!nextText || isTyping) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      text: nextText,
    };

    setMessages((current) => [...current, userMessage]);
    setInputValue('');
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: buildReply(nextText),
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-4 sm:bottom-8 sm:right-8">
      {isOpen ? (
        <div className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-[2rem] border border-[#ffc000]/30 bg-[#050505]/95 shadow-[0_0_40px_rgba(255,192,0,0.18)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#111111] via-[#171717] to-[#0b0b0b] px-6 py-5">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#ffc000]">AI concierge</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Instant pricing and FAQ</h3>
            </div>
            <button
              type="button"
              aria-label="Close chatbot"
              onClick={() => setIsOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-[#ffc000]/40 hover:text-[#ffc000]"
            >
              <Icons.X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex max-h-[24rem] flex-col gap-4 overflow-y-auto px-5 py-5">
            {messages?.map((message) => (
              <div
                key={message?.id}
                className={`max-w-[88%] rounded-3xl px-4 py-3 text-sm leading-6 ${
                  message?.role === 'assistant'
                    ? 'self-start border border-[#ffc000]/20 bg-[#161616] text-white'
                    : 'self-end bg-[#ffc000] text-black'
                }`}
              >
                {message?.text}
              </div>
            ))}

            {isTyping ? (
              <div className="self-start rounded-3xl border border-[#ffc000]/20 bg-[#161616] px-4 py-3 text-sm text-white/80">
                Typing...
              </div>
            ) : null}
          </div>

          <div className="border-t border-white/10 px-5 py-4">
            <div className="mb-4 flex flex-wrap gap-2">
              {quickPrompts?.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  aria-label={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:border-[#ffc000]/40 hover:bg-[#ffc000]/10 hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event?.target?.value)}
                aria-label="Ask the AI chatbot"
                placeholder="Ask about pricing or services"
                className="h-12 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#ffc000]/40"
              />
              <button
                type="submit"
                aria-label="Send chatbot message"
                disabled={!canSend}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ffc000] text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icons.SendHorizonal className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        aria-label="Open AI chatbot"
        onClick={() => setIsOpen((current) => !current)}
        className="group flex h-16 w-16 items-center justify-center rounded-full border border-[#ffc000]/30 bg-gradient-to-br from-[#ffc000] to-[#b88300] text-black shadow-[0_0_35px_rgba(255,192,0,0.35)] transition hover:scale-105"
      >
        <Icons.MessageCircleMore className="h-7 w-7 transition group-hover:rotate-6" />
      </button>
    </div>
  );
}

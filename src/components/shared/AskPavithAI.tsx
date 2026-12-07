"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, MessageCircle, Send, Sparkles, X, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "Tell me about Pavith's technical skills.",
  "Explain the CIBUS project.",
  "What AI projects has Pavith worked on?",
];

export function AskPavithAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi! I'm Ask Pavith AI. 👋 I'm here to help you learn about Pavith's skills, experience, and projects. What would you like to know?",
    },
  ]);

  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (text?: string) => {
    const message = (text ?? input).trim();

    if (!message || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data: { answer?: string; error?: string } = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: data.answer || "I couldn't generate an answer.",
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
        animate={!isOpen && !shouldReduceMotion ? { y: [0, -6, 0] } : { y: 0 }}
        transition={
          !isOpen && !shouldReduceMotion
            ? {
                y: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : { duration: 0.2 }
        }
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={isOpen}
        className={`fixed ${
          isOpen ? "bottom-6" : "bottom-32"
        } right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl transition-all duration-300 hover:bg-orange-600`}
      >
        {/* Pulsating Orange Glow */}
        {!isOpen && !shouldReduceMotion && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-primary"
            animate={{
              scale: [1, 1.45, 1],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Chat Icon */}
        <span className="relative z-10 flex items-center justify-center">
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-6 w-6" />
          )}
        </span>

        {/* AI Typing Dots */}
        {!isOpen && (
          <motion.span
            aria-hidden="true"
            className="absolute -top-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-2.5 py-1.5 shadow-md dark:bg-gray-100"
            initial={false}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { y: [0, -3, 0], opacity: [0.85, 1, 0.85] }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="h-1.5 w-1.5 rounded-full bg-primary"
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { y: [0, -3, 0], opacity: [0.4, 1, 0.4] }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: dot * 0.18,
                      }
                }
              />
            ))}
          </motion.span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Ask Pavith AI chat"
            className="fixed bottom-24 right-4 z-50 flex h-[min(620px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-primary px-4 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <Bot className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="font-semibold">Ask Pavith AI</h2>
                  <p className="flex items-center gap-1 text-xs text-white/85">
                    <span className="h-2 w-2 rounded-full bg-green-300" />
                    AI Portfolio Assistant
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-2 transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 space-y-4 overflow-y-auto p-4"
              aria-live="polite"
              aria-relevant="additions"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[88%] min-w-0 rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "whitespace-pre-wrap break-words rounded-br-sm bg-primary text-white"
                        : "rounded-bl-sm bg-muted text-foreground"
                    }`}
                  >
                    {message.role === "user" ? (
                      message.content
                    ) : (
                      <div className="min-w-0 break-words">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            h1: ({ children }) => (
                              <h3 className="mb-2 mt-3 text-base font-bold">
                                {children}
                              </h3>
                            ),
                            h2: ({ children }) => (
                              <h3 className="mb-2 mt-3 text-base font-bold">
                                {children}
                              </h3>
                            ),
                            h3: ({ children }) => (
                              <h4 className="mb-2 mt-3 text-sm font-bold">
                                {children}
                              </h4>
                            ),
                            p: ({ children }) => (
                              <p className="mb-2 last:mb-0">{children}</p>
                            ),
                            strong: ({ children }) => (
                              <strong className="font-semibold text-foreground">
                                {children}
                              </strong>
                            ),
                            ul: ({ children }) => (
                              <ul className="mb-3 ml-5 list-disc space-y-1">
                                {children}
                              </ul>
                            ),
                            ol: ({ children }) => (
                              <ol className="mb-3 ml-5 list-decimal space-y-1">
                                {children}
                              </ol>
                            ),
                            li: ({ children }) => (
                              <li className="pl-1">{children}</li>
                            ),
                            table: ({ children }) => (
                              <div className="my-3 w-full overflow-x-auto rounded-lg border border-border">
                                <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                                  {children}
                                </table>
                              </div>
                            ),
                            thead: ({ children }) => (
                              <thead className="bg-primary/10">
                                {children}
                              </thead>
                            ),
                            th: ({ children }) => (
                              <th className="border-b border-border px-3 py-2 font-semibold">
                                {children}
                              </th>
                            ),
                            td: ({ children }) => (
                              <td className="border-b border-border px-3 py-2 align-top">
                                {children}
                              </td>
                            ),
                            tr: ({ children }) => (
                              <tr className="even:bg-background/50">
                                {children}
                              </tr>
                            ),
                            a: ({ children, href }) => (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="break-all text-primary underline underline-offset-2"
                              >
                                {children}
                              </a>
                            ),
                            code: ({ children }) => (
                              <code className="rounded bg-background px-1.5 py-0.5 text-xs">
                                {children}
                              </code>
                            ),
                            pre: ({ children }) => (
                              <pre className="my-2 overflow-x-auto rounded-lg bg-background p-3 text-xs">
                                {children}
                              </pre>
                            ),
                            blockquote: ({ children }) => (
                              <blockquote className="my-2 border-l-2 border-primary pl-3 text-muted-foreground">
                                {children}
                              </blockquote>
                            ),
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {message.role === "user" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-end gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Bot className="h-4 w-4" />
                  </div>

                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-muted px-4 py-3">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              <div ref={messageEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="space-y-2 px-4 pb-3">
                <p className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <Sparkles className="h-3 w-3" />
                  Try asking
                </p>

                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendMessage(question)}
                    className="block w-full rounded-xl border border-border px-3 py-2 text-left text-xs text-foreground transition-colors hover:border-primary hover:bg-primary/5 disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* Message Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask me anything..."
                maxLength={1000}
                disabled={isLoading}
                aria-label="Type your message"
                className="min-w-0 flex-1 rounded-full border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Footer */}
            <div className="border-t border-border px-3 py-2 text-center text-[10px] text-muted-foreground">
              Powered by Groq · Ask Pavith AI
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, User, Sparkles } from "lucide-react";
import {
  ChatMessage,
  presetQuestions,
  generateResponse,
} from "@/lib/chat-engine";

export function OperatorChat() {
  const messageSequence = useRef(0);
  const activeRequest = useRef(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "I'm your Keyclip Operator. I have full visibility into your portfolio — FocusFlow, WordSprint, and SnapNote. Ask me what to focus on, where revenue is leaking, or what to test next.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (question: string) => {
    if (!question.trim() || isTyping) return;

    activeRequest.current += 1;
    const requestId = activeRequest.current;
    messageSequence.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${messageSequence.current}`,
      role: "user",
      content: question,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (requestId !== activeRequest.current) return;

    const response = generateResponse(question);
    messageSequence.current += 1;
    const assistantMsg: ChatMessage = {
      id: `assistant-${messageSequence.current}`,
      role: "assistant",
      content: response,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMsg]);
  };

  return (
    <Card className="flex h-full flex-col border-zinc-200/60">
      <CardHeader className="shrink-0 border-b border-zinc-100 pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900">
            <Bot className="h-4.5 w-4.5 text-white" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold text-zinc-900">
              Keyclip Operator
            </CardTitle>
            <p className="text-xs text-zinc-400">
              Your daily operating assistant
            </p>
          </div>
          <Badge
            variant="outline"
            className="ml-auto border-emerald-200 bg-emerald-50 text-emerald-700 text-xs"
          >
            Online
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 flex-col p-0">
        {/* Messages */}
        <ScrollArea className="flex-1 px-4 py-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    msg.role === "assistant"
                      ? "bg-zinc-900"
                      : "bg-zinc-200"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <Bot className="h-3.5 w-3.5 text-white" />
                  ) : (
                    <User className="h-3.5 w-3.5 text-zinc-600" />
                  )}
                </div>
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 ${
                    msg.role === "assistant"
                      ? "bg-zinc-50 text-zinc-700"
                      : "bg-zinc-900 text-white"
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm leading-relaxed [&>strong]:font-semibold [&_strong]:font-semibold">
                    {msg.content.split("\n").map((line, i) => {
                      const boldRegex = /\*\*(.*?)\*\*/g;
                      const parts: React.ReactNode[] = [];
                      let lastIndex = 0;
                      let match;

                      while ((match = boldRegex.exec(line)) !== null) {
                        if (match.index > lastIndex) {
                          parts.push(line.slice(lastIndex, match.index));
                        }
                        parts.push(
                          <strong key={`${i}-${match.index}`}>
                            {match[1]}
                          </strong>
                        );
                        lastIndex = match.index + match[0].length;
                      }
                      if (lastIndex < line.length) {
                        parts.push(line.slice(lastIndex));
                      }
                      if (parts.length === 0) parts.push(line);

                      return (
                        <span key={i}>
                          {parts}
                          {i < msg.content.split("\n").length - 1 && <br />}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900">
                  <Bot className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="rounded-xl bg-zinc-50 px-4 py-3">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:0ms]" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:150ms]" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Preset Questions */}
        <div className="shrink-0 border-t border-zinc-100 px-4 py-3">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-zinc-400">
            <Sparkles className="h-3 w-3" />
            Quick questions
          </p>
          <div className="flex flex-wrap gap-1.5">
            {presetQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                type="button"
                disabled={isTyping}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="shrink-0 border-t border-zinc-100 p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your portfolio..."
              className="text-sm"
              disabled={isTyping}
            />
            <Button type="submit" size="sm" disabled={!input.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { INITIAL_CHATBOTS } from "@/features/chatbots/services/mock-chatbots";
import type {
  Chatbot,
  ChatbotFormValues,
} from "@/features/chatbots/types/chatbot";

export function useChatbots() {
  const [chatbots, setChatbots] = useState<Chatbot[]>(INITIAL_CHATBOTS);

  function createChatbot(values: ChatbotFormValues) {
    const newChatbot: Chatbot = {
      id: `bot-${Date.now()}`,
      name: values.name,
      websiteId: values.websiteId,
      welcomeMessage: values.welcomeMessage,
      inputPlaceholder: values.inputPlaceholder,
      themeColor: values.themeColor,
      status: values.status,
      documentsCount: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setChatbots((prev) => [newChatbot, ...prev]);
    return newChatbot;
  }

  function updateChatbot(chatbotId: string, values: ChatbotFormValues) {
    setChatbots((prev) =>
      prev.map((chatbot) =>
        chatbot.id === chatbotId ? { ...chatbot, ...values } : chatbot
      )
    );
  }

  function deleteChatbot(chatbotId: string) {
    setChatbots((prev) => prev.filter((chatbot) => chatbot.id !== chatbotId));
  }

  return {
    chatbots,
    createChatbot,
    updateChatbot,
    deleteChatbot,
  };
}

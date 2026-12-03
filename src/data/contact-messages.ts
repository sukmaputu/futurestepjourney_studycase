export type ContactMessageStatus = "unread" | "read";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  createdAt: string;
}

export type NewContactMessage = Omit<ContactMessage, "id" | "status" | "createdAt">;

const STORAGE_KEY = "fsj-contact-messages-v1";
export const CONTACT_MESSAGES_UPDATED_EVENT = "fsj-contact-messages-updated";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

function isContactMessageStatus(
  value: unknown,
): value is ContactMessageStatus {
  return value === "unread" || value === "read";
}

function isContactMessage(value: unknown): value is ContactMessage {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    typeof value.subject === "string" &&
    typeof value.message === "string" &&
    isContactMessageStatus(value.status) &&
    typeof value.createdAt === "string" &&
    Number.isFinite(Date.parse(value.createdAt))
  );
}

export function getContactMessages(): ContactMessage[] {
  if (typeof window === "undefined") {
    throw new Error("Contact messages are only available in the browser.");
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY);
  if (storedValue === null) {
    return [];
  }

  let parsedValue: unknown;
  try {
    parsedValue = JSON.parse(storedValue);
  } catch {
    throw new Error(
      "Saved contact messages are corrupted. Clear browser storage to continue.",
    );
  }

  if (!Array.isArray(parsedValue) || !parsedValue.every(isContactMessage)) {
    throw new Error("Saved contact messages have an invalid format.");
  }

  return parsedValue;
}

function saveContactMessages(messages: ContactMessage[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  window.dispatchEvent(new Event(CONTACT_MESSAGES_UPDATED_EVENT));
}

export function createContactMessage(input: NewContactMessage): ContactMessage {
  const contactMessage: ContactMessage = {
    ...input,
    id: `MSG-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 8)
      .toUpperCase()}`,
    status: "unread",
    createdAt: new Date().toISOString(),
  };

  saveContactMessages([contactMessage, ...getContactMessages()]);
  return contactMessage;
}

export function updateContactMessageStatus(
  messageId: string,
  status: ContactMessageStatus,
): ContactMessage[] {
  const messages = getContactMessages();
  let messageFound = false;
  const updatedMessages = messages.map((message) => {
    if (message.id !== messageId) {
      return message;
    }

    messageFound = true;
    return { ...message, status };
  });

  if (!messageFound) {
    throw new Error("Contact message not found. Refresh and try again.");
  }

  saveContactMessages(updatedMessages);
  return updatedMessages;
}

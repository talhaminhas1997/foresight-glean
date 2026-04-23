export type Priority = "urgent" | "high" | "all";

export type ConversationId =
  | "pier9-water"
  | "sectionC-drainage"
  | "vdot-asphalt"
  | "ironworks-payment";

export type Role = "user" | "assistant";

export interface Message {
  id: string;
  role: Role;
  content: string;
  /** When true, render the "Action simulated — no real action taken in this prototype" caption below */
  simulated?: boolean;
}

export interface ForesightConversation {
  id: ConversationId;
  priority: Priority;
  /** Title shown in the left rail */
  railTitle: string;
  /** Title shown at the top of the chat view */
  fullTitle: string;
  /** Time string for the rail */
  timestamp: string;
  /** Optional caption rendered under the title in the rail (e.g. "due in 4 days") */
  caption?: string;
  captionTone?: "urgent" | "high" | "muted";
  /** The agent-authored opening message, shown as the first message */
  openingMessage: string;
}

export interface UserConversation {
  id: string;
  title: string;
  timestamp: string;
}

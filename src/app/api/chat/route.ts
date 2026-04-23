import Anthropic from "@anthropic-ai/sdk";
import { getSystemPrompt } from "@/lib/prompts";
import type { ConversationId } from "@/types/foresight";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ChatRequestMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequest {
  conversationId: ConversationId;
  messages: ChatRequestMessage[];
}

const VALID_IDS: ConversationId[] = [
  "pier9-water",
  "sectionC-drainage",
  "vdot-asphalt",
  "ironworks-payment",
];

export async function POST(req: Request) {
  let body: ChatRequest;
  try {
    body = (await req.json()) as ChatRequest;
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const { conversationId, messages } = body;

  if (!conversationId || !VALID_IDS.includes(conversationId)) {
    return new Response(
      JSON.stringify({ error: "Invalid or missing conversationId" }),
      { status: 400, headers: { "content-type": "application/json" } },
    );
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response(
      JSON.stringify({ error: "messages must be a non-empty array" }),
      { status: 400, headers: { "content-type": "application/json" } },
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "ANTHROPIC_API_KEY is not set. Add it to .env.local for local dev or Vercel project settings for production.",
      }),
      { status: 500, headers: { "content-type": "application/json" } },
    );
  }

  const client = new Anthropic({ apiKey });
  const systemPrompt = getSystemPrompt(conversationId);

  // Stream as Server-Sent Events
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        controller.enqueue(
          encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
        );
      };

      try {
        const response = await client.messages.stream({
          model: "claude-sonnet-4-5",
          max_tokens: 1500,
          system: systemPrompt,
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        });

        for await (const event of response) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            send("delta", { text: event.delta.text });
          }
        }

        send("done", {});
        controller.close();
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Unknown error from Claude API";
        send("error", { message });
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache, no-transform",
      "x-accel-buffering": "no",
    },
  });
}

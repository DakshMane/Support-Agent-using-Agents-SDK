import { assistant, user, type AgentInputItem } from "@openai/agents";
import { Message } from "@/lib/generated/prisma/client";
import { Message_role } from "@/lib/generated/prisma/enums";

export function messageToInput(messages: Message[]
): AgentInputItem[] {

  return messages.map((message) => {
    if (message.role === Message_role.USER) {
      return user(message.content)
    }

    return assistant(message.content)
  })

}

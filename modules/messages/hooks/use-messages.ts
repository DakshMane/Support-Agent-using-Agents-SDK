"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createMessage,
  deleteMessage,
  getMessages,
  updateMessage,
} from "../actions";

export function messageQueryKey(conversationId: string) {
  return ["messages", conversationId] as const;
}

export function useMessages(conversationId: string | null) {
  return useQuery({
    queryKey: conversationId ? messageQueryKey(conversationId) : ["messages"],
    queryFn: () => getMessages(conversationId!),
    enabled: !!conversationId,
  });
}

export function useCreateMessage(conversationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => createMessage(conversationId, content),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: messageQueryKey(conversationId),
      });
      void queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

export function useUpdateMessage(conversationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, content }: { id: string; content: string }) =>
      updateMessage(id, content),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: messageQueryKey(conversationId),
      });
    },
  });
}

export function useDeleteMessage(conversationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteMessage(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: messageQueryKey(conversationId),
      });
    },
  });
}

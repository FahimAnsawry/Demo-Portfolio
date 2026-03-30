import { useMutation } from "@tanstack/react-query";

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

/**
 * Simulated mutation hook for the contact form since this is a frontend-only application.
 * In a real application, this would post to an API endpoint.
 */
export function useSubmitContact() {
  return useMutation({
    mutationFn: async (data: ContactInput) => {
      // Simulate network request delay for realistic UI feedback
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Simulate a successful response
      return { success: true, timestamp: new Date().toISOString() };
    },
  });
}

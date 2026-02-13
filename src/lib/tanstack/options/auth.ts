import { createQueryKeys } from "@/lib/tanstack/query-key";
import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const userKeys = createQueryKeys("users", {
  list: (filters?: { q?: string }) => ["list", filters] as const,
  detail: (id: string) => ["detail", id] as const
});

const userListOption = (filters?: { q?: string }) =>
  queryOptions({
    queryKey: userKeys.list(filters),
    queryFn: async () => {
      const res = await fetch(`/api/users?${new URLSearchParams(filters || {})}`);
      if (!res.ok) throw new Error("Failed to fetch users");
      return res.json();
    }
  });

const signup = (data: any) => {
  return fetch("/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

export const signupMutationOptions = () =>
  mutationOptions({
    mutationKey: ["signup"],
    mutationFn: (data) => signup(data),
    meta: {
      successMessage: "Đăng ký thành công",
      errorMessage: "Đăng ký thất bại",
      redirectTo: "/login",
      invalidatesQuery: [userKeys.list()]
    }
  });

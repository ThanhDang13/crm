import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";

type FakePost = {
  id: number;
  title: string;
  body: string;
};

async function createPost(): Promise<FakePost> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Hello",
      body: "Mutation test",
      userId: 1
    })
  });

  if (!res.ok) throw new Error("Create failed");
  return res.json();
}

export const Route = createFileRoute("/test")({
  component: MutationTestPage
});

export function MutationTestPage() {
  const mutation = useMutation({
    mutationFn: createPost,
    meta: {
      successMessage: "Post created successfully",
      errorMessage: "Failed to create post",
      invalidatesQuery: [["random-todo"]],
      redirectTo: "/about"
    }
  });

  return (
    <div>
      <h1>Mutation Test</h1>

      <button onClick={() => mutation.mutate()} disabled={mutation.isPending}>
        {mutation.isPending ? "Saving..." : "Create Post"}
      </button>

      {mutation.isError && <div>Mutation failed</div>}
    </div>
  );
}

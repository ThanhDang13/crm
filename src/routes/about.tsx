import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { AsyncBoundary } from "@/components/async-boundary";
import { useEffect, useState } from "react";

const randomTodoQuery = queryOptions({
  queryKey: ["random-todo"],
  queryFn: async () => {
    const id = Math.floor(Math.random() * 10) + 1;
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    if (!res.ok) throw new Error("Fetch failed");
    return res.json();
  }
});

export const Route = createFileRoute("/about")({
  component: RandomPage
});

export function RandomPage() {
  const query = useQuery(randomTodoQuery);
  return (
    <div>
      <h1>Random Query Test</h1>

      <AsyncBoundary
        data={query.data}
        status={query.status}
        error={query.error}
        onRetry={query.refetch}
        emptyFallback={<div>No todo found.</div>}
        errorFallback={(err, refetch) => (
          <div>
            Error loading todo. <button onClick={refetch}>Retry</button>
          </div>
        )}
        loadingFallback={<div>Loading todo...</div>}
      >
        {(data) => (
          <div>
            <pre>{JSON.stringify(data, null, 2)}</pre>
            <button onClick={() => query.refetch()}>Refetch</button>
          </div>
        )}
      </AsyncBoundary>
    </div>
  );
}

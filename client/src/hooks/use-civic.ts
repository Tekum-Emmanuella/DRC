import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useCivicContent(category?: string) {
  return useQuery({
    queryKey: [api.civic.list.path, category],
    queryFn: async () => {
      const url = new URL(api.civic.list.path, window.location.origin);
      if (category) url.searchParams.append("category", category);
      
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch civic content");
      return api.civic.list.responses[200].parse(await res.json());
    },
  });
}

export function useCivicItem(id: number) {
  return useQuery({
    queryKey: [api.civic.get.path, id],
    queryFn: async () => {
      const url = api.civic.get.path.replace(":id", id.toString());
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch content item");
      return api.civic.get.responses[200].parse(await res.json());
    },
  });
}

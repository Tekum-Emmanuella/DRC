import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useHealthFacilities(district?: string) {
  return useQuery({
    queryKey: [api.health.list.path, district],
    queryFn: async () => {
      const url = new URL(api.health.list.path, window.location.origin);
      if (district) url.searchParams.append("district", district);
      
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch health facilities");
      return api.health.list.responses[200].parse(await res.json());
    },
  });
}

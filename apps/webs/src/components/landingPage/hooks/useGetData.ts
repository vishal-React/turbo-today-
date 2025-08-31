import { baseApi } from "@repo/api-services/axios";
import { useQuery } from "@tanstack/react-query";
import type { Person } from "../landingPage.types";

export const useGetData = () => {
  return useQuery({
    queryKey: ["person"],
    queryFn: async () => {
      const res = await baseApi.get<{ data: Person[] }>(
        "/persons?_quantity=50"
      );
      return res.data.data;
    },
  });
};

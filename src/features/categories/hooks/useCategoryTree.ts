
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios-instance.lib";
import { ApiResponse } from "@/types/api-response.type";
import { CategoryTree } from "@/types/category.type";

// GET /api/v1/categories/tree
export function useCategoryTree() {
  return useQuery({
    queryKey: ["categories", "tree"],

    queryFn: async (): Promise<CategoryTree[]> => {
      const res = await axiosInstance.get<ApiResponse<CategoryTree[]>>(
        "/api/v1/categories/tree"
      );

      return res.data.data ?? [];
    },

    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

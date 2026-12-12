import { queryOptions } from "@tanstack/react-query";
import { readMetalRates } from "./rates.functions";

export const metalRatesQuery = queryOptions({
  queryKey: ["metal-rates"],
  queryFn: () => readMetalRates(),
  staleTime: 30_000,
  retry: 1,
});

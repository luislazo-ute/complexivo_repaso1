import { http } from "./http";
import type { MovieCatalog } from "../types/movieCatalog";
import type { Paginated } from "../types/drf";

export type MovieCatalogCreatePayload = {
  name: string;
  description?: string;
};

export async function listMovieCatalogsApi(): Promise<Paginated<MovieCatalog> | MovieCatalog[]> {
  const { data } = await http.get<Paginated<MovieCatalog> | MovieCatalog[]>("/api/movie-catalogs/");
  return data;
}

export async function createMovieCatalogApi(payload: MovieCatalogCreatePayload): Promise<MovieCatalog> {
  const { data } = await http.post<MovieCatalog>("/api/movie-catalogs/", payload);
  return data;
}

export async function deleteMovieCatalogApi(id: string): Promise<void> {
  await http.delete(`/api/movie-catalogs/${id}/`);
}
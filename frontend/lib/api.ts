// API-клиент. На сервере ходим напрямую в backend, на клиенте — через
// rewrites в next.config.js (относительные пути /api/...).
const SERVER_BASE = process.env.BACKEND_URL || "http://localhost:8000";

function baseUrl(): string {
  return typeof window === "undefined" ? SERVER_BASE : "";
}

export interface Service {
  id: string;
  title: string;
  short: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  year: number;
}

export interface Company {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  founded: number;
  stats: { label: string; value: string }[];
  values: { title: string; text: string }[];
}

export interface SearchResult {
  type: string;
  id: string;
  title: string;
  excerpt: string;
  url: string;
}

async function getJSON<T>(path: string): Promise<T> {
  const res = await fetch(`${baseUrl()}${path}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Ошибка запроса ${path}: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export function getCompany(): Promise<Company> {
  return getJSON<Company>("/api/company");
}

export async function getServices(): Promise<Service[]> {
  const data = await getJSON<{ items: Service[] }>("/api/services");
  return data.items;
}

export async function getPortfolio(): Promise<{
  items: Project[];
  categories: string[];
}> {
  return getJSON("/api/portfolio");
}

export async function search(query: string): Promise<{
  query: string;
  count: number;
  results: SearchResult[];
}> {
  return getJSON(`/api/search?q=${encodeURIComponent(query)}`);
}

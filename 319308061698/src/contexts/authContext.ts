import { createContext } from "react";

// 定义数据类型
export interface Award {
  category: string;
  winner: string;
  film?: string;
  link?: string;
}

export interface Film {
  id: string;
  title: string;
  year: string;
  genre: string;
  duration: string;
  description: string;
  imageUrl: string;
  category?: string;
  awards?: Award[];
  details?: any;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  film?: string;
  films?: Film[];
}

export interface Festival {
  id: string;
  name: string;
  year: string;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
  films: Film[];
  directors: Person[];
  actors: Person[];
  awards: Award[];
}

export const OscarDataContext = createContext({
  festivals: [] as Festival[],
  films: [] as Film[],
  people: [] as Person[],
  getFestivalById: (id: string) => null as Festival | null,
  getFilmById: (id: string) => null as Film | null,
  getPersonById: (id: string) => null as Person | null,
});
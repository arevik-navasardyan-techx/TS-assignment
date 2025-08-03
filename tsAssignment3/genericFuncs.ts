export function reverseArray<T>(arr: T[]): T[] {
  return arr.slice().reverse();
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export type UserSummary = {
  id: number;
  name: string;
};



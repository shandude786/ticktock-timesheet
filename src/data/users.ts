import { User } from "@/types";

// Mock users for authentication
// In production, this would come from a database
export const mockUsers: User[] = [
  {
    id: "user-1",
    email: "john@tentwenty.com",
    password: "password123",
    name: "John Doe",
    avatar: undefined,
  },
  {
    id: "user-2",
    email: "jane@tentwenty.com",
    password: "password123",
    name: "Jane Smith",
    avatar: undefined,
  },
  {
    id: "user-3",
    email: "demo@demo.com",
    password: "demo",
    name: "Demo User",
    avatar: undefined,
  },
];

/**
 * Find user by email
 */
export function findUserByEmail(email: string): User | undefined {
  return mockUsers.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );
}

/**
 * Validate user credentials
 */
export function validateCredentials(
  email: string,
  password: string
): User | null {
  const user = findUserByEmail(email);

  if (user && user.password === password) {
    return user;
  }

  return null;
}
export type Role = "admin" | "employee";

export type UserAccount = {
  username: string;
  password: string;
  role: Role;
  displayName: string;
  landingPath: string;
};

export const sessionKey = "whatsapp-business-session";

export const userAccounts: UserAccount[] = [
  {
    username: "abdullah",
    password: "1290",
    role: "admin",
    displayName: "Abdullah",
    landingPath: "/admin",
  },
  {
    username: "talha",
    password: "1289",
    role: "employee",
    displayName: "Talha",
    landingPath: "/employee",
  },
];

export function authenticateUser(username: string, password: string) {
  return userAccounts.find(
    (account) =>
      account.username.toLowerCase() === username.trim().toLowerCase() &&
      account.password === password.trim(),
  );
}

export function getDashboardPath(role: Role) {
  return role === "admin" ? "/admin" : "/employee";
}


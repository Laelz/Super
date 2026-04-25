import type { AuthSession } from "@/lib/auth";

export type HonoVariables = {
  session: AuthSession["session"];
  user: AuthSession["user"];
};

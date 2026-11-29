import { roles } from "../data/demo";
import type { Role } from "../types/domain";

export function isRole(value: string | null): value is Role {
  return value !== null && roles.includes(value as Role);
}

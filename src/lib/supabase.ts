import { createClient } from "@supabase/supabase-js";
import type { Combatant } from "../types/combatant";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type DbCombatant = {
  id: string;
  name: string;
  initiative: number;
  hp: number;
  max_hp: number;
  type: Combatant["type"];
  is_active: boolean;
  created_at: string;
};

export function toCombatant(row: DbCombatant): Combatant {
  return {
    id: row.id,
    name: row.name,
    initiative: row.initiative,
    hp: row.hp,
    maxHp: row.max_hp,
    type: row.type,
    isActive: row.is_active,
  };
}

export function fromCombatant(combatant: Omit<Combatant, "id">) {
  return {
    name: combatant.name,
    initiative: combatant.initiative,
    hp: combatant.hp,
    max_hp: combatant.maxHp,
    type: combatant.type,
    is_active: combatant.isActive ?? false,
  };
}

export type CombatantType = "player" | "npc" | "enemy";

export interface Combatant {
  id: string;
  name: string;
  initiative: number;
  hp: number;
  maxHp: number;
  type: CombatantType;
  isActive?: boolean;
}

export type NewCombatant = Omit<Combatant, "id">;

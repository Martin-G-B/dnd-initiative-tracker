import { CombatantCard } from "./components/CombatantCard";
import type { Combatant } from "./types/combatant";

const sampleCombatants: Combatant[] = [
  {
    id: "1",
    name: "Aragorn",
    initiative: 18,
    hp: 42,
    maxHp: 52,
    type: "player",
    isActive: true,
  },
  {
    id: "2",
    name: "Goblin",
    initiative: 14,
    hp: 7,
    maxHp: 7,
    type: "enemy",
  },
  {
    id: "3",
    name: "Elara (PNJ)",
    initiative: 12,
    hp: 18,
    maxHp: 24,
    type: "npc",
  },
];

function App() {
  const sorted = [...sampleCombatants].sort((a, b) => b.initiative - a.initiative);

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-50">Iniciativa</h1>
        <p className="text-sm text-slate-400">
          Orden de combate — de mayor a menor iniciativa
        </p>
      </header>

      <ul className="space-y-3">
        {sorted.map((combatant) => (
          <li key={combatant.id}>
            <CombatantCard combatant={combatant} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;

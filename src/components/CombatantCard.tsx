import type { Combatant } from "../types/combatant";

interface CombatantCardProps {
  combatant: Combatant;
}

const typeStyles: Record<Combatant["type"], string> = {
  player: "border-emerald-500/40 bg-emerald-950/30",
  npc: "border-amber-500/40 bg-amber-950/30",
  enemy: "border-red-500/40 bg-red-950/30",
};

const typeLabels: Record<Combatant["type"], string> = {
  player: "Jugador",
  npc: "PNJ",
  enemy: "Enemigo",
};

export function CombatantCard({ combatant }: CombatantCardProps) {
  const { name, initiative, hp, maxHp, type, isActive } = combatant;
  const hpPercent = maxHp > 0 ? Math.round((hp / maxHp) * 100) : 0;

  return (
    <article
      className={[
        "rounded-lg border p-4 shadow-sm transition-colors",
        typeStyles[type],
        isActive ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-950" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <header className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">{name}</h2>
          <span className="text-xs uppercase tracking-wide text-slate-400">
            {typeLabels[type]}
          </span>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wide text-slate-400">Iniciativa</p>
          <p className="text-2xl font-bold tabular-nums text-amber-300">{initiative}</p>
        </div>
      </header>

      <div>
        <div className="mb-1 flex items-center justify-between text-sm">
          <span className="text-slate-300">HP</span>
          <span className="font-medium tabular-nums text-slate-100">
            {hp} / {maxHp}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${hpPercent}%` }}
            role="progressbar"
            aria-valuenow={hp}
            aria-valuemin={0}
            aria-valuemax={maxHp}
            aria-label={`Puntos de vida de ${name}`}
          />
        </div>
      </div>
    </article>
  );
}

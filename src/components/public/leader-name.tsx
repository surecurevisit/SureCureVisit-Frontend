import { Link } from "@/i18n/navigation";
import type { Leader } from "./leadership";

/** A leader's name. The founder's name links to the founder page; the others stay plain text. */
export function LeaderName({ leader }: { leader: Pick<Leader, "id" | "name"> }) {
  if (leader.id !== "founder") return <>{leader.name}</>;
  return (
    <Link
      href="/founder"
      className="no-underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
    >
      {leader.name}
    </Link>
  );
}

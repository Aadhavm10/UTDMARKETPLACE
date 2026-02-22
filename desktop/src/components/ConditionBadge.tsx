import { Badge } from "@/components/ui/badge";
import { CONDITIONS, CONDITION_COLORS } from "@backend/constants";
import type { ItemCondition } from "@backend/types";
import { cn } from "@/lib/utils";

export function ConditionBadge({ condition }: { condition: ItemCondition }) {
  const label = CONDITIONS.find((c) => c.value === condition)?.label ?? condition;
  return (
    <Badge variant="secondary" className={cn("text-xs", CONDITION_COLORS[condition])}>
      {label}
    </Badge>
  );
}

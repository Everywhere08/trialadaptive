"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

function Row({ id, label, mono }: { id: string; label: string; mono?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm",
        mono && "font-mono text-sm",
        isDragging && "z-10 opacity-90 shadow-lg ring-2 ring-primary/30",
      )}
      {...attributes}
      {...listeners}
    >
      <GripVertical className="size-4 shrink-0 cursor-grab text-muted-foreground" />
      <span className="whitespace-pre-wrap">{label}</span>
    </div>
  );
}

/**
 * Reorderable list. `items` are stable string ids that are also the labels;
 * duplicates are disambiguated by index suffix internally.
 */
export function SortableList({
  items,
  onReorder,
  mono,
}: {
  items: string[];
  onReorder: (next: string[]) => void;
  mono?: boolean;
}) {
  const keyed = items.map((label, i) => ({ id: `${i}::${label}`, label }));
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = keyed.findIndex((k) => k.id === active.id);
    const newIndex = keyed.findIndex((k) => k.id === over.id);
    onReorder(arrayMove(items, oldIndex, newIndex));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={keyed.map((k) => k.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {keyed.map((k) => (
            <Row key={k.id} id={k.id} label={k.label} mono={mono} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

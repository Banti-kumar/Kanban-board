import { useDroppable } from "@dnd-kit/core";
import { useState } from "react";
import { Card } from "./Card";
import { CardItem, ColumnConfig } from "./types";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface ColumnProps {
  column: ColumnConfig;
  cards: CardItem[];
  onAdd: (title: string, columnId: ColumnConfig["id"]) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export const Column = ({
  column,
  cards,
  onAdd,
  onDelete,
  onUpdate,
}: ColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value.trim(), column.id);
    setValue("");
  };

  return (
    <div className={`column ${isOver ? "column-over" : ""}`}>
      <h3 className="column-title">{column.title}</h3>

      <div ref={setNodeRef} className="column-content">
        <SortableContext
          items={cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </SortableContext>
      </div>

      <div className="add-card">
        <input
          placeholder="Add task"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  );
};
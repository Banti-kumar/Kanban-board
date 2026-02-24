import "./styles.css";
import { arrayMove } from "@dnd-kit/sortable";
import { useState } from "react";
import { Column } from "./Column";
import { initialCards } from "./mockData";
import { CardItem, ColumnConfig, ColumnType } from "./types";

import {
  DndContext,
  DragEndEvent,
  closestCorners,
} from "@dnd-kit/core";

const columns: ColumnConfig[] = [
  { id: "todo", title: "Todo" },
  { id: "inProgress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const KanbanBoard = () => {
  const [cards, setCards] = useState<CardItem[]>(initialCards);

  const getColumnCards = (columnId: ColumnType) =>
    cards.filter((card) => card.columnId === columnId);

  const handleAdd = (title: string, columnId: ColumnType) => {
    const newCard: CardItem = {
      id: crypto.randomUUID(),
      title,
      columnId,
    };
    setCards((prev) => [...prev, newCard]);
  };

  const handleDelete = (id: string) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  };

  const handleUpdate = (id: string, title: string) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, title } : card
      )
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeCard = cards.find((c) => c.id === active.id);
    const overCard = cards.find((c) => c.id === over.id);

    if (!activeCard) return;

    if (overCard && activeCard.columnId === overCard.columnId) {
      const columnCards = getColumnCards(activeCard.columnId);

      const oldIndex = columnCards.findIndex(
        (c) => c.id === active.id
      );
      const newIndex = columnCards.findIndex(
        (c) => c.id === over.id
      );

      const reordered = arrayMove(columnCards, oldIndex, newIndex);

      setCards((prev) => [
        ...prev.filter((c) => c.columnId !== activeCard.columnId),
        ...reordered,
      ]);
    } else {
      const newColumnId = (overCard?.columnId ??
        over.id) as ColumnType;

      setCards((prev) =>
        prev.map((card) =>
          card.id === active.id
            ? { ...card, columnId: newColumnId }
            : card
        )
      );
    }
  };

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="board">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            cards={getColumnCards(column.id)}
            onAdd={handleAdd}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        ))}
      </div>
    </DndContext>
  );
};
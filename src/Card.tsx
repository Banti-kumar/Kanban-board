import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { KeyboardEvent, useState } from "react";
import { CardItem } from "./types";

interface CardProps {
  card: CardItem;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export const Card = ({ card, onDelete, onUpdate }: CardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      onUpdate(card.id, value.trim());
      setEditing(false);
    }

    if (e.key === "Escape") {
      setValue(card.title);
      setEditing(false);
    }
  };

  const handleDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    onDelete(card.id);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card ${isDragging ? "dragging" : ""}`}
    >
      <div className="drag-handle" {...attributes} {...listeners}>
        ☰
      </div>

      {editing ? (
        <input
          className="card-input"
          value={value}
          autoFocus
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => setEditing(false)}
        />
      ) : (
        <div
          className="card-title"
          onDoubleClick={() => setEditing(true)}
        >
          {card.title}
        </div>
      )}

      <button className="delete-btn" onClick={handleDeleteClick}>
        ×
      </button>
    </div>
  );
};
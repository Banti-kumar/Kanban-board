import { CardItem } from "./types";

export const initialCards: CardItem[] = [
  {
    id: crypto.randomUUID(),
    title: "Clean up component logic",
    columnId: "todo",
  },
  {
    id: crypto.randomUUID(),
    title: "Handle card reorder properly",
    columnId: "inProgress",
  },
  {
    id: crypto.randomUUID(),
    title: "Test drag behavior on mobile",
    columnId: "done",
  },
];

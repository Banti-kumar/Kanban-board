export type ColumnType = "todo" | "inProgress" | "done";

export interface CardItem {
  id: string;
  title: string;
  columnId: ColumnType;
}

export interface ColumnConfig {
  id: ColumnType;
  title: string;
}
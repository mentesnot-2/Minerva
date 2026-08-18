import type { ReactNode } from "react";
export interface Column<T> { key:string; header:string; cell:(item:T) => ReactNode; }
export function DataTable<T extends { id:string }>({ rows, columns, caption }: { rows:T[]; columns:Column<T>[]; caption:string }) { return <div className="table-wrap"><table><caption className="sr-only">{caption}</caption><thead><tr>{columns.map((column) => <th key={column.key} scope="col">{column.header}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.id}>{columns.map((column) => <td key={column.key}>{column.cell(row)}</td>)}</tr>)}</tbody></table></div>; }

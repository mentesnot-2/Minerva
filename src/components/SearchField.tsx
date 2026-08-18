import type { InputHTMLAttributes } from "react";
export function SearchField(props: Omit<InputHTMLAttributes<HTMLInputElement>,"type">) { return <label className="search-field"><span className="sr-only">Search</span><span aria-hidden="true">⌕</span><input type="search" placeholder="Search…" {...props} /></label>; }

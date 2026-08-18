import Link from "next/link";
export interface Crumb { label:string; href?:string; }
export function Breadcrumbs({ items }: { items:Crumb[] }) { return <nav aria-label="Breadcrumb"><ol className="breadcrumbs">{items.map((item,index) => <li key={`${item.label}-${index}`}>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>; }

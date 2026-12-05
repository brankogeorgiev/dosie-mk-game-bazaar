import type { InputHTMLAttributes, ReactNode } from 'react';
export const fieldClass = 'block w-full mt-2 bg-card border border-border rounded-md px-3 py-2.5 text-sm text-foreground';
export function Field({label,...props}:InputHTMLAttributes<HTMLInputElement>&{label:string}){return <label className="block text-xs text-muted-foreground">{label}<input {...props} className={fieldClass}/></label>;}
export function FieldGroup({label,children}:{label:string;children:ReactNode}){return <label className="block text-xs text-muted-foreground">{label}{children}</label>;}
export const toDateInput=(value:string|null)=>value?new Date(new Date(value).getTime()-new Date(value).getTimezoneOffset()*60000).toISOString().slice(0,16):'';
export const formDate=(f:FormData,key:string)=>f.get(key)?new Date(String(f.get(key))).toISOString():null;

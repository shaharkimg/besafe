import { site } from "@/content/site";
import { Missing } from "./Missing";

type Key = keyof typeof site.service;

/** Renders a service config value, or a visible "to fill" slot when it is still empty. */
export function ServiceValue({ k, label }: { k: Key; label: string }) {
  const v = site.service[k] as unknown;
  if (Array.isArray(v)) return v.length ? <>{v.join(", ")}</> : <Missing label={label} />;
  return v ? <>{String(v)}</> : <Missing label={label} />;
}

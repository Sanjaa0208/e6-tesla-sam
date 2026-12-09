type ClassValue = string | false | null | undefined | ClassValue[];

/** Join class names, skipping falsy values and flattening nested arrays. */
export function cn(...parts: ClassValue[]): string {
  const out: string[] = [];
  const walk = (v: ClassValue) => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v) out.push(v);
  };
  parts.forEach(walk);
  return out.join(" ");
}

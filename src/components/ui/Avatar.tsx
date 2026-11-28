"use client";

import Image from "next/image";
import { useState } from "react";

const sizes = { sm: "size-8 text-xs", md: "size-11 text-sm", lg: "size-16 text-xl" };

export function Avatar({ name, src, size = "md" }: { name: string; src?: string; size?: keyof typeof sizes }) {
  const [failed, setFailed] = useState<string>();
  const parts = name.trim().split(/\s+/);
  const initials = [parts[0], ...(parts.length > 1 ? [parts[parts.length - 1]] : [])]
    .map(part => Array.from(part)[0]).join("").toLocaleUpperCase("fr");

  return (
    <span role="img" aria-label={name || "Utilisateur"} className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-primary/10 font-semibold text-primary ${sizes[size]}`}>
      {src && failed !== src ? <Image src={src} alt="" fill unoptimized className="object-cover" onError={() => setFailed(src)} /> : initials || "?"}
    </span>
  );
}

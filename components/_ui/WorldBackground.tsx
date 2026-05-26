"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const WorldCanvas = dynamic(() => import("./WorldCanvas"), { ssr: false });

export function WorldBackground() {
  return (
    <Suspense fallback={null}>
      <WorldCanvas />
    </Suspense>
  );
}

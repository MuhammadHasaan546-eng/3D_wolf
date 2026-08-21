"use client";

import dynamic from "next/dynamic";

const DogScene = dynamic(() => import("@/components/DogScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-slate-900" aria-hidden="true" />
  ),
});

export default function DogCanvas() {
  return <DogScene />;
}

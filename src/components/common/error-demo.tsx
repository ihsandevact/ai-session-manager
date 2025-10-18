"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorDemo() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error("Simulated render error for testing boundary!");
  }

  return (
    <Button
      onClick={() => setShouldError(true)}
      className="bg-red-500 text-white px-4 py-2 rounded-md"
      type="button"
    >
      Simulate Error
    </Button>
  );
}

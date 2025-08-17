"use client";
export default function TestColors() {
  return (
    <div className="space-y-6 p-6">
      {/* Tailwind named color */}
      <div className="h-24 w-full bg-red-500" />

      {/* Arbitrary value color */}
      <div className="h-24 w-full bg-[rgb(0,200,0)]" />

      {/* Inline style fallback */}
      <div style={{ height: 96, width: "100%", background: "blue" }} />
    </div>
  );
}

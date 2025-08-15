export function CreativeLoader() {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full h-full py-20">
      <div className="relative flex items-center justify-center w-24 h-24">
        <div className="absolute inline-flex h-full w-full rounded-full bg-primary/70 opacity-75 animate-ping"></div>
        <div className="relative inline-flex rounded-full h-20 w-20 bg-primary"></div>
      </div>
      <h3 className="mt-8 text-xl font-semibold tracking-tight">
        Painting your vision...
      </h3>
      <p className="text-muted-foreground mt-1">
        The AI is warming up its brushes. Please wait a moment.
      </p>
    </div>
  );
}

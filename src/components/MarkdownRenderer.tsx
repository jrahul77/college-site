export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-[#5A534A] leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-serif text-xl sm:text-2xl font-bold text-[#1F1C18] pt-6 border-t border-[#D8D0C1] first:border-t-0 first:pt-0"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="font-serif text-lg font-semibold text-[#6B1420]">
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul
              key={idx}
              className="list-disc pl-6 space-y-2 text-sm sm:text-base marker:text-[#A67C37]"
            >
              {lines.map((l, i) => (
                <li key={i}>{l.trim().replace(/^-\s+/, "")}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-base whitespace-pre-line text-[#1F1C18]/85">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

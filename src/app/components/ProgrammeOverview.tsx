type Block =
  | { type: "paragraph" | "h2" | "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "audience"; text: string };

function parseBody(body: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    const text = paragraph.join(" ").trim();
    if (text) blocks.push({ type: "paragraph", text });
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) blocks.push({ type: "list", items: list });
    list = [];
  };

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push({ type: heading[1].length === 2 ? "h2" : "h3", text: heading[2] });
      continue;
    }
    const audience = line.match(/^(?:designed for|audience)\s*:\s*(.+)$/i);
    if (audience) {
      flushParagraph();
      flushList();
      blocks.push({ type: "audience", text: audience[1] });
      continue;
    }
    const bullet = line.match(/^[-*]\s+(.+)$/);
    if (bullet) {
      flushParagraph();
      list.push(bullet[1]);
      continue;
    }
    flushList();
    paragraph.push(line);
  }
  flushParagraph();
  flushList();
  return blocks;
}

export function ProgrammeOverview({ body }: { body: string }) {
  const blocks = parseBody(body);
  return (
    <div className="mt-5 max-w-3xl space-y-5 text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
      {blocks.map((block, index) => {
        if (block.type === "h2") return <h3 key={index} className="border-l-4 border-[#5BC0DE] pl-4 pt-2 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#14365F] sm:text-3xl">{block.text}</h3>;
        if (block.type === "h3") return <h4 key={index} className="pt-1 text-xl font-bold leading-snug text-[#173a60]">{block.text}</h4>;
        if (block.type === "list") return <ul key={index} className="space-y-3 pl-1">{block.items.map((item, itemIndex) => <li key={`${index}-${itemIndex}`} className="flex gap-3"><span aria-hidden="true" className="mt-[0.85em] size-2 shrink-0 rounded-full bg-[#2d8dbb]" /><span>{item}</span></li>)}</ul>;
        if (block.type === "audience") return <aside key={index} className="rounded-xl border border-[#c7dce9] border-l-4 border-l-[#5BC0DE] bg-white p-5 shadow-sm"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24578E]">Designed for</p><p className="mt-2 text-base leading-7 text-[#173a60]">{block.text}</p></aside>;
        return <p key={index} className="whitespace-pre-wrap">{block.text}</p>;
      })}
    </div>
  );
}

export type ProgrammeFacts = {
  audience: string;
  cadence: string;
  scale: string;
  body: string;
};

const factLine = /^\s*(?:designed for|audience|cadence|frequency|schedule|scale|reach|participants)\s*:\s*/i;

/** Separates editor-supplied facts from the programme's readable description. */
export function getProgrammeFacts(body: string): ProgrammeFacts {
  const lines = body.split(/\r?\n/);
  const value = (label: RegExp) => lines.find((line) => label.test(line))?.replace(label, "").trim() ?? "";

  return {
    audience: value(/^\s*(?:designed for|audience)\s*:\s*/i),
    cadence: value(/^\s*(?:cadence|frequency|schedule)\s*:\s*/i),
    scale: value(/^\s*(?:scale|reach|participants)\s*:\s*/i),
    body: lines.filter((line) => !factLine.test(line)).join("\n").trim(),
  };
}

/** Stores the structured editor fields in the existing body column (no schema migration). */
export function setProgrammeFacts(body: string, facts: Omit<ProgrammeFacts, "body">): string {
  const description = getProgrammeFacts(body).body;
  const metadata = [
    facts.audience.trim() ? `Designed for: ${facts.audience.trim()}` : "",
    facts.cadence.trim() ? `Cadence: ${facts.cadence.trim()}` : "",
    facts.scale.trim() ? `Scale: ${facts.scale.trim()}` : "",
  ].filter(Boolean);

  return [description, metadata.join("\n")].filter(Boolean).join("\n\n");
}

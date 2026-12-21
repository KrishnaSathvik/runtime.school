import type { Metadata } from "next";
import { SYNTAX_CONCEPTS } from "@/content/syntax-notes";
import { Syntax } from "@/features/rt/pages/Syntax";
import { syntaxConceptMetadata } from "@/platform/seo";

// Opens the first concept; that concept's own page is the canonical one. Old ?concept= links redirect (next.config.ts).
export const metadata: Metadata = syntaxConceptMetadata()!;

export default function Page() {
  return <Syntax id={SYNTAX_CONCEPTS[0].id} />;
}

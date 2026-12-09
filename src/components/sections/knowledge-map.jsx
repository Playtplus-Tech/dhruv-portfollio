import KnowledgeMapControls from "@/components/sections/knowledge-map-controls";
import { CHAPTERS } from "@/data/chapters";
import { KNOWLEDGE_EVIDENCE, KNOWLEDGE_GRAPHS } from "@/data/knowledge-map";
import { KNOWLEDGE_MAP_DETAIL } from "@/data/skills";

export default function KnowledgeMap({ variant = "home" }) {
  const evidence = Object.fromEntries(
    Object.entries(KNOWLEDGE_EVIDENCE).map(([area, [chapterId, index]]) => {
      const chapter = CHAPTERS.find(({ id }) => id === chapterId);
      return [
        area,
        {
          text: chapter?.achievements[index],
          href: "/journey#" + chapterId,
          title: chapter?.title,
        },
      ];
    }),
  );

  return (
    <KnowledgeMapControls
      graph={KNOWLEDGE_GRAPHS[variant]}
      product={KNOWLEDGE_MAP_DETAIL}
      productHref={
        variant === "home" ? "/ventures" : KNOWLEDGE_MAP_DETAIL.link.href
      }
      evidence={evidence}
    />
  );
}

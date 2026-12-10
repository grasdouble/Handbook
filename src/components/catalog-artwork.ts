export interface CatalogArtwork {
  src: string;
  width: number;
  height: number;
}

export const libraryCover: CatalogArtwork = { src: '/library/cover.webp', width: 800, height: 314 };

const artworkByCatalog: Partial<Record<string, CatalogArtwork>> = {
  'ai-llm-introduction': { src: '/guides/llm-cover.webp', width: 816, height: 202 },
  'llm-fundamentals': { src: '/library/llm-fundamentals.webp', width: 280, height: 124 },
  'llm-architecture': { src: '/library/llm-architecture.webp', width: 272, height: 124 },
  'llm-evaluation-limits': { src: '/library/llm-evaluation-limits.webp', width: 262, height: 124 },
  'prompting-fundamentals': {
    src: '/library/prompting-fundamentals.webp',
    width: 268,
    height: 124,
  },
  'prompting-advanced': { src: '/library/prompting-advanced.webp', width: 272, height: 124 },
  'rag-fundamentals': { src: '/library/rag-fundamentals.webp', width: 640, height: 280 },
  'rag-implementation': { src: '/library/rag-implementation.webp', width: 640, height: 280 },
  'rag-advanced': { src: '/library/rag-advanced.webp', width: 640, height: 280 },
  'agents-fundamentals': { src: '/library/agents-fundamentals.webp', width: 640, height: 280 },
  'agents-orchestration-workflows': {
    src: '/library/agents-orchestration-workflows.webp',
    width: 640,
    height: 280,
  },
  'model-training-alignment': {
    src: '/library/model-training-alignment.webp',
    width: 640,
    height: 280,
  },
  'model-optimization-deployment': {
    src: '/library/model-optimization-deployment.webp',
    width: 640,
    height: 280,
  },
  'ai-engineering-practices': {
    src: '/library/ai-engineering-practices.webp',
    width: 640,
    height: 280,
  },
  'ai-production-operations': {
    src: '/library/ai-production-operations.webp',
    width: 640,
    height: 280,
  },
  'tooling-essentials': { src: '/library/tooling-essentials.webp', width: 374, height: 164 },
  'frontend-architecture': { src: '/library/frontend-architecture.webp', width: 370, height: 164 },
};

export function getCatalogArtwork(id: string): CatalogArtwork | undefined {
  return Object.hasOwn(artworkByCatalog, id) ? artworkByCatalog[id] : undefined;
}

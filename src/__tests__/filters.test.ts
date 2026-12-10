import { describe, expect, it } from 'vitest';
import { filterGuides, normalizeFilters } from '../filters';
import type { Category, Guide } from '../library';

const guide = (
  id: string,
  title: string,
  tags: string[],
  difficulty: Guide['difficulty'],
): Guide => ({
  id,
  title: { fr: title, en: id },
  description: { fr: 'Long unrelated explanation', en: 'Long unrelated explanation' },
  tags,
  difficulty,
  publishedAt: '2026-06-07',
});
const category: Category = {
  id: 'ai',
  title: { fr: 'IA', en: 'AI' },
  catalogs: [
    {
      id: 'prompts',
      title: { fr: 'Prompts', en: 'Prompts' },
      description: { fr: '', en: '' },
      guides: [
        guide('first', 'Un prompt', ['prompt', 'llm'], 'beginner'),
        guide('second', 'Optimiser un prompt', ['prompt'], 'advanced'),
        guide('third', 'Tester un prompt', ['prompt', 'llm'], 'intermediate'),
        guide('fourth', 'Un autre prompt', ['prompt', 'llm'], 'advanced'),
      ],
    },
  ],
};

describe('public lesson filters', () => {
  it('combines topic and difficulty and keeps editorial order', () => {
    const tooling: Category = {
      id: 'tooling',
      title: { fr: 'Outils', en: 'Tools' },
      catalogs: [
        {
          ...category.catalogs[0],
          id: 'tools',
          guides: [guide('fifth', 'Outils', [], 'beginner')],
        },
      ],
    };
    const result = filterGuides([tooling, category], {
      topics: ['ai'],
      difficulty: ['beginner', 'intermediate'],
    });
    expect(result.map(({ guide }) => guide.id)).toEqual(['first', 'third']);
  });

  it('handles foreign and repeated values from a shared URL', () => {
    expect(
      normalizeFilters({ topics: ['ai', 3, 'ai'], difficulty: ['beginner', 'expert'] }),
    ).toEqual({
      topics: ['ai'],
      difficulty: ['beginner'],
    });
  });
});

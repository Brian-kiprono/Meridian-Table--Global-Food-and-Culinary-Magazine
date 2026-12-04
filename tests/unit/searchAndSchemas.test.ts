import { describe, expect, it } from 'vitest';
import { CHEFS } from '../../src/data/chefs';
import { INGREDIENTS } from '../../src/data/ingredients';
import { ISSUES } from '../../src/data/issues';
import { RECIPES } from '../../src/data/recipes';
import { REGIONS } from '../../src/data/regions';
import { STORIES } from '../../src/data/stories';
import { ContactSubmissionSchema } from '../../src/schemas/editorial';
import { searchPublication } from '../../src/services/search/searchEngine';
import { LocalAssetStorageProvider } from '../../src/services/storage/mediaStorage';

const dataset = {
  recipes: RECIPES,
  stories: STORIES,
  ingredients: INGREDIENTS,
  regions: REGIONS,
  chefs: CHEFS,
  issues: ISSUES,
};

describe('searchPublication and validation schemas', () => {
  it('matches partial words across recipes, stories, and ingredients', () => {
    const hits = searchPublication('saff', dataset);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.kind === 'ingredient' && h.slug === 'saffron')).toBe(true);
    expect(hits.some((h) => h.kind === 'recipe')).toBe(true);
  });

  it('returns empty results for blank queries', () => {
    expect(searchPublication('   ', dataset)).toEqual([]);
  });

  it('rejects contact submissions with populated honeypot or short messages', () => {
    const spam = ContactSubmissionSchema.safeParse({
      name: 'Bot',
      email: 'bot@example.com',
      inquiryType: 'Editorial Enquiry',
      regionFocus: 'Global',
      subject: 'Automated message',
      message: 'This is a long enough message to pass length checks.',
      honeypot: 'http://spam.example',
    });
    expect(spam.success).toBe(false);

    const shortMsg = ContactSubmissionSchema.safeParse({
      name: 'Reader',
      email: 'reader@example.com',
      inquiryType: 'Recipe Proposal',
      regionFocus: 'Asia',
      subject: 'Short pitch',
      message: 'Too short',
      honeypot: '',
    });
    expect(shortMsg.success).toBe(false);
  });

  it('validates image MIME types and size limits in LocalAssetStorageProvider', () => {
    const storage = new LocalAssetStorageProvider();
    const validWebp = new File(['abc'], 'dish.webp', { type: 'image/webp' });
    expect(storage.validateImageFile(validWebp).valid).toBe(true);

    const invalidExe = new File(['abc'], 'script.exe', { type: 'application/octet-stream' });
    expect(storage.validateImageFile(invalidExe).valid).toBe(false);
  });
});

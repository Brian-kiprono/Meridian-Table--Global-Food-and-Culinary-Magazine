export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
] as const;

export const MAX_EDITORIAL_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface MediaValidationResult {
  valid: boolean;
  error?: string;
}

export interface IMediaStorageProvider {
  readonly mode: 'local-assets' | 'remote-object-storage';
  validateImageFile(file: File): MediaValidationResult;
  createLocalPreviewUrl(file: File): Promise<string>;
}

/**
 * LocalAssetStorageProvider handles client-side MIME/size validation and local asset references.
 * In production, replace createLocalPreviewUrl with a signed upload URL to Supabase Storage,
 * Firebase Storage, or Cloudflare R2 so large binaries are never stored in database documents.
 */
export class LocalAssetStorageProvider implements IMediaStorageProvider {
  readonly mode = 'local-assets' as const;

  validateImageFile(file: File): MediaValidationResult {
    if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number])) {
      return {
        valid: false,
        error: 'Unsupported image format. Please select AVIF, WebP, JPEG, or PNG.',
      };
    }
    if (file.size > MAX_EDITORIAL_IMAGE_BYTES) {
      return {
        valid: false,
        error: 'Image exceeds the 5 MB editorial upload limit.',
      };
    }
    return { valid: true };
  }

  async createLocalPreviewUrl(file: File): Promise<string> {
    const check = this.validateImageFile(file);
    if (!check.valid) {
      throw new Error(check.error);
    }
    return URL.createObjectURL(file);
  }
}

export const mediaStorageProvider: IMediaStorageProvider = new LocalAssetStorageProvider();

/**
 * Cloudflare Images helper utilities
 * 
 * These functions help construct URLs for Cloudflare Images with various transformations
 */

export interface ImageOptions {
  width?: number;
  height?: number;
  fit?: 'scale-down' | 'contain' | 'cover' | 'crop' | 'pad';
  gravity?: 'auto' | 'left' | 'right' | 'top' | 'bottom' | 'center';
  quality?: number;
  format?: 'auto' | 'avif' | 'webp' | 'json';
}

/**
 * Constructs a Cloudflare Images URL with the specified transformations
 * @param accountHash - Your Cloudflare account hash
 * @param imageId - The image ID stored in Cloudflare Images
 * @param variant - The variant name (defaults to 'public')
 * @param options - Optional transformations
 */
export function getCloudflareImageUrl(
  accountHash: string,
  imageId: string,
  variant: string = 'public',
  options?: ImageOptions
): string {
  const baseUrl = `https://imagedelivery.net/${accountHash}/${imageId}/${variant}`;
  
  if (!options) {
    return baseUrl;
  }

  const params = new URLSearchParams();
  
  if (options.width) params.append('width', options.width.toString());
  if (options.height) params.append('height', options.height.toString());
  if (options.fit) params.append('fit', options.fit);
  if (options.gravity) params.append('gravity', options.gravity);
  if (options.quality) params.append('quality', options.quality.toString());
  if (options.format) params.append('format', options.format);

  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Upload an image to Cloudflare Images
 * @param file - The file to upload
 * @param accountId - Your Cloudflare account ID
 * @param apiToken - Your API token with Images write permissions
 */
export async function uploadToCloudflareImages(
  file: File | Blob,
  accountId: string,
  apiToken: string
): Promise<{ success: boolean; result?: { id: string; variants: string[] }; errors?: unknown[] }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/images/v1`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
      },
      body: formData,
    }
  );

  return response.json();
}

/**
 * Delete an image from Cloudflare Images
 * @param imageId - The image ID to delete
 * @param accountId - Your Cloudflare account ID
 * @param apiToken - Your API token with Images write permissions
 */
export async function deleteFromCloudflareImages(
  imageId: string,
  accountId: string,
  apiToken: string
): Promise<{ success: boolean; errors?: unknown[] }> {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/images/v1/${imageId}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${apiToken}`,
      },
    }
  );

  return response.json();
}

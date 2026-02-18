/**
 * Image Handler — abstraction layer for image operations.
 *
 * Currently stores image metadata (URL) only.
 * When a real cloud provider (S3 / Azure Blob / Cloudinary) is integrated,
 * only this file needs to change; everything else stays the same.
 */

/**
 * Validate and process incoming image metadata.
 * In the future this function will handle the actual upload and return
 * the hosted URL.
 *
 * @param {Object} imageMeta
 * @param {string} imageMeta.url       - Pre-hosted image URL
 * @param {string} [imageMeta.altText] - Accessibility text
 * @returns {{ url: string, altText: string }}
 */
const processImageMeta = (imageMeta = {}) => {
  if (!imageMeta.url) {
    return null;
  }

  return {
    url: imageMeta.url,
    altText: imageMeta.altText || '',
  };
};

/**
 * Process an array of image metadata objects.
 *
 * @param {Array} images - Array of { url, altText }
 * @returns {Array}
 */
const processMultipleImages = (images = []) => {
  return images.map(processImageMeta).filter(Boolean);
};

module.exports = { processImageMeta, processMultipleImages };


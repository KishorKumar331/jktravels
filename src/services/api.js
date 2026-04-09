const S3_BASE_URL = 'https://plans.infinitepackages.com/jk';
const API_BASE_URL = 'https://syr3a79f48.execute-api.ap-south-1.amazonaws.com';

/**
 * Normalizes all keys in an object to lowercase.
 * This is crucial because the backend strips destinationname and forces lowercase.
 */
const normalizeKeys = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(v => normalizeKeys(v));
  } else if (obj !== null && obj.constructor === Object) {
    return Object.keys(obj).reduce((result, key) => {
      result[key.toLowerCase()] = normalizeKeys(obj[key]);
      return result;
    }, {});
  }
  return obj;
};

export const packageService = {
  // Public S3 Fetches
  async getDestinations() {
    const url = `${S3_BASE_URL}/packages/destinations.json?t=${new Date().getTime()}`;
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Failed to fetch destinations');
    const data = await response.json();
    console.log(data)
    return data; // Simple list of strings
  },
  async getDestinationSummaries(destination) {
    const url = `${S3_BASE_URL}/packages/${destination.toLowerCase()}.min.json?t=${new Date().getTime()}`;
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Failed to fetch summaries for ${destination}`);
    const data = await response.json();
    return normalizeKeys(data);
  },

  async getPackageDetails(slug) {
    const url = `${S3_BASE_URL}/packages-collection/${slug.toLowerCase()}.json?t=${new Date().getTime()}`;
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Failed to fetch package: ${slug}`);
    const data = await response.json();
    return normalizeKeys(data);
  },

  // Protected Admin API Calls
  async getAllPackagesForDestination(destination) {
    const url = `${API_BASE_URL}/packages/${destination.toLowerCase()}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch packages from API');
    const data = await response.json();
    return normalizeKeys(data);
  },

  async getPackageRaw(destination, slug) {
    const url = `${API_BASE_URL}/packages/${destination.toLowerCase()}/${slug.toLowerCase()}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Package not found');
    const data = await response.json();
    return normalizeKeys(data);
  },

  async savePackage(pkg, isUpdate = false) {
    const url = isUpdate
      ? `${API_BASE_URL}/packages/${pkg.destination}/${pkg.slug}`
      : `${API_BASE_URL}/packages`;

    const method = isUpdate ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pkg),
    });

    if (!response.ok) throw new Error(`Failed to ${isUpdate ? 'update' : 'create'} package`);
    return await response.json();
  },

  async deletePackage(destination, slug) {
    const url = `${API_BASE_URL}/packages/${destination.toLowerCase()}/${slug.toLowerCase()}`;
    const response = await fetch(url, { method: 'DELETE' });
    if (!response.ok) throw new Error('Failed to delete package');
    return true;
  }
};

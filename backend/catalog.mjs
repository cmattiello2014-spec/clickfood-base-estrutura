// Catálogo inicial vazio. Cada instalação recebe os produtos do estabelecimento.
export const products = new Map();
export function resolveProduct(id) {
 if (typeof id !== 'string' || id.length > 500) return null;
 return products.get(id) || null;
}

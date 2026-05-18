export interface Product {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: string;
  description: string;
}

const _files = [
  "product (1).jpeg",
  "product (2).jpeg",
  "product (3).jpeg",
  "product (4).jpeg",
  "product (5).jpeg",
  "product (6).jpeg",
  "product (7).jpeg",
  "product (8).jpeg",
  "product (9).jpeg",
];

const _nameMap: Record<string, string> = {
  "product (1).jpeg": "Sparkling Cherry",
  "product (2).jpeg": "Sparkling Lime",
  "product (3).jpeg": "Sparkling Berry Blast",
  "product (4).jpeg": "Sparkling Citrus",
  "product (5).jpeg": "Sparkling Apple",
  "product (6).jpeg": "Sparkling Passionfruit",
  "product (7).jpeg": "Sparkling Cola",
  "product (8).jpeg": "Sparkling Ginger",
  "product (9).jpeg": "Sparkling Elderflower",
};

function toSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export const products: Product[] = _files.map((file) => {
  const name = _nameMap[file];
  return {
    id: toSlug(name),
    name,
    slug: toSlug(name),
    image: `/products list/${file}`,
    price: "$4.99",
    description: `Experience the refreshing taste of ${name}. Crafted for bold flavor and sparkling energy.`,
  };
});

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

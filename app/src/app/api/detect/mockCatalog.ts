/** Demo-only product suggestions. These are illustrative items, not live vendor inventory. */
export interface MockCatalogProduct {
  title: string;
  price: string;
  imageUrl: string;
  shopLink: string;
  vendor: string;
}

const catalog: Record<string, MockCatalogProduct[]> = {
  sofa: [
    { title: "Modern upholstered sofa", price: "฿18,900 (mock)", imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.homepro.co.th/", vendor: "HomePro" },
    { title: "Compact two-seat sofa", price: "฿12,900 (mock)", imageUrl: "https://images.unsplash.com/photo-1550254478-11e680f8be5a?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.ikea.com/th/en/", vendor: "IKEA Thailand" },
    { title: "Natural-tone lounge sofa", price: "฿22,500 (mock)", imageUrl: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.dohome.co.th/", vendor: "Do Home" },
  ],
  chair: [
    { title: "Woven accent chair", price: "฿4,290 (mock)", imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.homepro.co.th/", vendor: "HomePro" },
    { title: "Minimal timber chair", price: "฿2,990 (mock)", imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.ikea.com/th/en/", vendor: "IKEA Thailand" },
    { title: "Vintage statement chair", price: "฿7,500 (mock)", imageUrl: "https://images.unsplash.com/photo-1598300053653-6bb1d6c8f51c?auto=format&fit=crop&w=800&q=80", shopLink: "https://papaya-studio.com/", vendor: "Papaya Studio" },
  ],
  lamp: [
    { title: "Warm sculptural table lamp", price: "฿1,890 (mock)", imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.homepro.co.th/", vendor: "HomePro" },
    { title: "Simple floor lamp", price: "฿2,490 (mock)", imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.ikea.com/th/en/", vendor: "IKEA Thailand" },
    { title: "Vintage brass lamp", price: "฿5,900 (mock)", imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.kamalaantique.com/en/", vendor: "Kamala Antique" },
  ],
  table: [
    { title: "Compact side table", price: "฿2,190 (mock)", imageUrl: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.homepro.co.th/", vendor: "HomePro" },
    { title: "Round timber coffee table", price: "฿3,990 (mock)", imageUrl: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.ikea.com/th/en/", vendor: "IKEA Thailand" },
    { title: "Vintage occasional table", price: "฿6,500 (mock)", imageUrl: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.kamalaantique.com/en/", vendor: "Kamala Antique" },
  ],
  bed: [
    { title: "Upholstered bed frame", price: "฿14,900 (mock)", imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.dohome.co.th/", vendor: "Do Home" },
    { title: "Simple timber bed frame", price: "฿9,990 (mock)", imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.ikea.com/th/en/", vendor: "IKEA Thailand" },
    { title: "Antique-inspired bed", price: "฿25,000 (mock)", imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80", shopLink: "https://www.kamalaantique.com/en/", vendor: "Kamala Antique" },
  ],
};

/** Returns three illustrative catalog suggestions for a detected furniture label. */
export function findMatchingProducts(label: string): MockCatalogProduct[] {
  const normalized = label.trim().toLowerCase();
  const category = normalized === "couch" ? "sofa"
    : normalized === "dining table" ? "table"
      : normalized;
  return catalog[category] ?? [];
}

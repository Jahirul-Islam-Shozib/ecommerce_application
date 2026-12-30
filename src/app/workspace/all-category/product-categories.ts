export type ProductCategoryKey =
  | 'BEVERAGES'
  | 'RICE_GRAINS'
  | 'COOKING_ITEMS'
  | 'SPICES_MASALA'
  | 'SAUCES_PICKLES'
  | 'SNACKS'
  | 'SKIN_CARE'
  | 'BABY_CARE'
  | 'CLEANING'
  | 'PERSONAL_CARE'
  | 'HEALTH_CARE'
  | 'OTHERS';

export interface CategoryItem {
  key: ProductCategoryKey;
  label: string;
  icon: string;
}

export const PRODUCT_CATEGORIES: readonly CategoryItem[] = [
  { key: 'BEVERAGES', label: 'Beverages', icon: 'soft-drink-01' },
  { key: 'RICE_GRAINS', label: 'Rice', icon: 'rice-bowl-02' },
  { key: 'COOKING_ITEMS', label: 'Cooking items', icon: 'cooking-pot' },
  { key: 'SPICES_MASALA', label: 'Spices & Masala', icon: 'pepper' },
  { key: 'SAUCES_PICKLES', label: 'Sauces & Pickles', icon: 'jar' },
  { key: 'SNACKS', label: 'Snacks', icon: 'cookie' },
  { key: 'SKIN_CARE', label: 'Skin Care', icon: 'soap-dispenser-droplet' },
  { key: 'BABY_CARE', label: 'Baby Care', icon: 'baby-bottle' },
  { key: 'CLEANING', label: 'Cleaning', icon: 'cleaning-bucket' },
  { key: 'PERSONAL_CARE', label: 'Personal Care', icon: 'shampoo' },
  { key: 'HEALTH_CARE', label: 'Health Care', icon: 'first-aid-kit' },
  { key: 'OTHERS', label: 'Others', icon: 'more-horizontal' },
];

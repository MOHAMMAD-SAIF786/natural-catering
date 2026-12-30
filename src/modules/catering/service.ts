import {
  getCateringCatalog,
  getFurnitureCategories,
  getFurnitureItems,
  getMandaps,
  getStages,
} from '../../core/content/service';

export interface PackageCard {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  price_paise: number;
  description: string;
  full_description?: string;
  category?: string;
  image_alt?: string;
  badge: string;
  features: string[];
  bannerFeatures: string[];
  images?: Array<{ id: number; image_url: string; alt_text: string; sort_order: number }>;
}

export interface MenuSectionData {
  id: number;
  title: string;
  maxSelection: number;
  categories: Array<{
    id: number;
    title: string;
    items: Array<{ id: number; name: string }>;
  }>;
}

export interface PackageDetail {
  package: PackageCard;
  guestPricing: Array<{ guest_count: number; price_per_plate_paise: number }>;
  sections: MenuSectionData[];
}

export interface CateringPageMandap {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  category: string;
  length_ft: number;
  width_ft: number;
  height_ft: number;
  dimension_unit: string;
  price_starting_paise: number;
  image_alt?: string;
}

export interface CateringPageStage {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  style_category: string;
  length_ft: number;
  width_ft: number;
  height_ft: number;
  dimension_unit: string;
  price_starting_paise: number;
  image_alt?: string;
}

export interface CateringPageEquipmentItem {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  unit: string;
  specifications: string;
  min_quantity: number;
  default_quantity: number;
}

export interface CateringPageEquipmentCategory {
  id: number;
  name: string;
  slug: string;
  icon: string;
  items: CateringPageEquipmentItem[];
  itemCount: number;
}

export interface CateringPagePackage {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  price_per_plate_paise: number;
  category: string;
}

const DEFAULT_SETTINGS = {
  hero_title: 'Catering Packages',
  hero_subtitle: 'Select the perfect menu for your event, prepared fresh by our kitchen.',
  hero_badge: 'Curated menus',
  hero_image: null as string | null,
};

export async function loadCateringPage() {
  const [catalog, mandaps, stages, furnitureCategories, furnitureItems] = await Promise.all([
    getCateringCatalog(),
    getMandaps(),
    getStages(),
    getFurnitureCategories(),
    getFurnitureItems(),
  ]);

  const packages = catalog.packages
    .filter((pkg) => pkg.is_visible && !pkg.is_archived)
    .sort((a, b) => a.sort_order - b.sort_order || b.price_per_plate_paise - a.price_per_plate_paise || a.id - b.id)
    .map((pkg) => ({
      id: pkg.id,
      name: pkg.name,
      slug: pkg.slug,
      image: pkg.image_url || null,
      price_paise: pkg.price_per_plate_paise,
      description: pkg.description,
      full_description: pkg.full_description,
      category: pkg.category,
      image_alt: pkg.image_alt,
      badge: pkg.badge,
      features: catalog.features.filter((feature) => feature.package_id === pkg.id).map((feature) => feature.name),
      bannerFeatures: catalog.bannerFeatures
        .filter((feature) => feature.package_id === pkg.id)
        .map((feature) => feature.name),
      images: pkg.images ?? [],
    }));

  const featuredMandaps = mandaps.filter((mandap) => mandap.is_featured);
  const selectedMandaps = (featuredMandaps.length ? featuredMandaps : mandaps).slice(0, 3).map((mandap) => ({
    id: mandap.id,
    name: mandap.name,
    slug: mandap.slug,
    description: mandap.description,
    image: mandap.image_url || null,
    category: mandap.category,
    length_ft: mandap.length_ft,
    width_ft: mandap.width_ft,
    height_ft: mandap.height_ft,
    dimension_unit: mandap.dimension_unit,
    price_starting_paise: mandap.price_starting_paise,
    image_alt: mandap.image_alt,
  }));

  const featuredStages = stages.filter((stage) => stage.is_featured);
  const selectedStages = (featuredStages.length ? featuredStages : stages).slice(0, 3).map((stage) => ({
    id: stage.id,
    name: stage.name,
    slug: stage.slug,
    description: stage.description,
    image: stage.image_url || null,
    style_category: stage.style_category,
    length_ft: stage.length_ft,
    width_ft: stage.width_ft,
    height_ft: stage.height_ft,
    dimension_unit: stage.dimension_unit,
    price_starting_paise: stage.price_starting_paise,
    image_alt: stage.image_alt,
  }));

  const featuredFurniture = furnitureItems.filter((item) => item.is_featured);
  const selectedFurniture = featuredFurniture.length ? featuredFurniture : furnitureItems;
  const equipment = furnitureCategories.map((category) => {
    const items = selectedFurniture.filter((item) => item.category_id === category.id);
    return {
      id: category.id,
      name: category.name,
      slug: category.slug,
      icon: category.icon,
      items: items.slice(0, 3).map((item) => ({
        id: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description,
        image: item.image_url || null,
        unit: item.pricing_unit || 'per item',
        specifications: item.specifications,
        min_quantity: item.min_quantity,
        default_quantity: item.default_quantity,
      })),
      itemCount: items.length,
    };
  });

  const cateringCollection = catalog.packages
    .filter((pkg) => pkg.is_visible && !pkg.is_archived && pkg.show_on_home)
    .slice(0, 3)
    .map((pkg) => ({
      id: pkg.id,
      name: pkg.name,
      slug: pkg.slug,
      description: pkg.description,
      image: pkg.image_url || null,
      price_per_plate_paise: pkg.price_per_plate_paise,
      category: pkg.category || 'Signature',
    }));

  return {
    settings: DEFAULT_SETTINGS,
    packages,
    mandaps: selectedMandaps,
    stages: selectedStages,
    equipment,
    cateringCollection,
  };
}

export async function loadPackageDetail(slug: string): Promise<PackageDetail | null> {
  const catalog = await getCateringCatalog();
  const pkg = catalog.packages.find((entry) => entry.slug === slug && entry.is_visible && !entry.is_archived);
  if (!pkg) return null;

  const guestPricing = catalog.guestPricing
    .filter((tier) => tier.package_id === pkg.id)
    .sort((a, b) => a.sort - b.sort || a.guest_count - b.guest_count)
    .map((tier) => ({
      guest_count: tier.guest_count,
      price_per_plate_paise: tier.price_per_plate_paise,
    }));

  const sections = catalog.sections
    .filter((section) => section.package_id === pkg.id)
    .sort((a, b) => a.sort - b.sort || a.id - b.id);

  const sectionIds = new Set(sections.map((section) => section.id));
  const categories = catalog.categories
    .filter((category) => sectionIds.has(category.section_id))
    .sort((a, b) => a.sort - b.sort || a.id - b.id);
  const categoryIds = new Set(categories.map((category) => category.id));
  const items = catalog.items.filter((item) => item.is_available && categoryIds.has(item.category_id));

  return {
    package: {
      id: pkg.id,
      name: pkg.name,
      slug: pkg.slug,
      image: pkg.image_url || null,
      price_paise: pkg.price_per_plate_paise,
      description: pkg.description,
      full_description: pkg.full_description,
      category: pkg.category,
      image_alt: pkg.image_alt,
      badge: pkg.badge,
      features: catalog.features.filter((feature) => feature.package_id === pkg.id).map((feature) => feature.name),
      bannerFeatures: catalog.bannerFeatures
        .filter((feature) => feature.package_id === pkg.id)
        .map((feature) => feature.name),
      images: pkg.images ?? [],
    },
    guestPricing,
    sections: sections.map((section) => ({
      id: section.id,
      title: section.title,
      maxSelection: section.max_selection,
      categories: categories
        .filter((category) => category.section_id === section.id)
        .map((category) => ({
          id: category.id,
          title: category.title,
          items: items
            .filter((item) => item.category_id === category.id)
            .map((item) => ({ id: item.id, name: item.name })),
        })),
    })),
  };
}

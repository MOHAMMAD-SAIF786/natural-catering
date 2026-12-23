import {
  getFurnitureItems,
  getGalleryCatalog,
  getMandaps,
  getSiteSettings,
  getStages,
} from '../../core/content/service';
import { loadCateringPage } from '../catering/service';

export interface HomeGalleryItem {
  id: number;
  title: string;
  image: string;
  category: string;
  categorySlug: string;
}

export interface HomeData {
  heroImage: string | null;
  cateringData: Awaited<ReturnType<typeof loadCateringPage>>;
  galleryCategories: Array<{ id: number; name: string; slug: string }>;
  galleryItems: HomeGalleryItem[];
  stats: { mandaps: number; stages: number; equipment: number; gallery: number };
  contact: { address: string; phone: string; email: string };
}

const FALLBACK_HERO = '/storage/assets/banners/homepage/banner-hero.webp';

/**
 * Homepage data comes entirely from the published snapshot (D1-backed), so the
 * public homepage no longer reads the local SQLite catalog.
 */
export async function loadHomePage(): Promise<HomeData> {
  const [mandaps, stages, furnitureItems, gallery, settings, cateringData] = await Promise.all([
    getMandaps(),
    getStages(),
    getFurnitureItems(),
    getGalleryCatalog(),
    getSiteSettings(),
    loadCateringPage(),
  ]);

  const galleryItems: HomeGalleryItem[] = gallery.items.slice(0, 8).map((item) => ({
    id: item.id,
    title: item.caption,
    image: item.image_url,
    category: item.category_name,
    categorySlug: item.category_slug,
  }));

  return {
    heroImage: (mandaps.find((mandap) => mandap.is_featured) ?? mandaps[0])?.image_url || FALLBACK_HERO,
    cateringData,
    galleryCategories: gallery.categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
    })),
    galleryItems,
    stats: {
      mandaps: mandaps.length,
      stages: stages.length,
      equipment: furnitureItems.length,
      gallery: gallery.items.length,
    },
    contact: {
      address: settings.address,
      phone: settings.phone,
      email: settings.email,
    },
  };
}

export interface GalleryItem {
  url: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'camera' | 'heart' | 'sparkles' | 'user' | 'home' | 'calendar';
}

export interface StatItem {
  label: string;
  value: number;
}

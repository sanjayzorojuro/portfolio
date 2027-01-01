export type Category = 'Apps' | 'Engineering';

export interface Layer {
  label: string;
  text: string;
}

export interface Project {
  slug: string;
  route: string;
  title: string;
  category: Category;
  summary: string;
  overview: string;
  stack: string;
  kind: string;
  layers: [Layer, Layer, Layer];
  evidence: 'README' | 'Source files';
  sourcePath?: string;
}

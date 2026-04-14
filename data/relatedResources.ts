export interface RelatedResource {
  title: string;
  url: string;
  type: "event" | "article";
  date?: string;
}

export function getRelatedResources(_id: string): RelatedResource[] {
  return [];
}

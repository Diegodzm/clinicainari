import { Injectable } from '@angular/core';
import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export interface SanityCaseImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  alt?: string;
}

export interface BeforeAfterCase {
  _id: string;
  title: string;
  comment: string;
  beforeImage: SanityCaseImage;
  afterImage: SanityCaseImage;
  order: number;
}

@Injectable({
  providedIn: 'root',
})
export class SanityCasesService {
  private readonly client: SanityClient = createClient({
    projectId: 'sokkat6x',
    dataset: 'production',
    apiVersion: '2025-01-01',
    useCdn: true,
    perspective: 'published',
  });

  private readonly imageBuilder = createImageUrlBuilder(this.client);

  getImageUrl(source?: SanityCaseImage, width = 900): string {
    if (!source?.asset?._ref) {
      return '';
    }
    return this.imageBuilder.image(source).width(width).auto('format').quality(85).url();
  }

  async getCases(): Promise<BeforeAfterCase[]> {
    const query = `*[_type == "caseStudy" && published == true] | order(order asc){
      _id,
      title,
      comment,
      beforeImage,
      afterImage,
      order
    }`;

    return this.client.fetch<BeforeAfterCase[]>(query);
  }
}

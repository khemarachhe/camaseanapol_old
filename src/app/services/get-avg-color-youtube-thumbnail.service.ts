import { I } from '@angular/cdk/keycodes';
import { Injectable } from '@angular/core';
import { GetAverageColorFromImageService } from './get-average-color-from-image.service';

@Injectable({
  providedIn: 'root'
})
export class GetAvgColorYoutubeThumbnailService {

  constructor(
    private avgColorService: GetAverageColorFromImageService
  ) { }

  async generateYoutubeThumbnail(youtubeId: string) {
    if(!youtubeId) return;
    // const avgColor = await this.avgColorService.getAvgRGB(`https://img.youtube.com/vi/${youtubeId}/sddefault.jpg`);

    return {
      thumbnail_sddefault: `https://img.youtube.com/vi/${youtubeId}/sddefault.jpg`,
      thumbnail_mqdefault: `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`,
      thumbnail_hqdefault: `http://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
      thumbnail_maxresdefault: `http://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
    }
  }

}

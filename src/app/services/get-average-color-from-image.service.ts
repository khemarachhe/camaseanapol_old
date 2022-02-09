import { Injectable } from '@angular/core';
import FastAverageColor from 'fast-average-color';

@Injectable({
  providedIn: 'root'
})
export class GetAverageColorFromImageService {

  constructor() { }

  async getAvgRGB(imgURL): Promise<string>{
    let result = 'rgba(0, 0, 0, 0.8)';
    const fac = new FastAverageColor();

    await fac.getColorAsync(imgURL, {
      ignoredColor: [
        [255, 255, 255, 255], // white
        [0, 0, 0, 255] // black
      ]
    }).then(color => {
      result = color.rgba;
    }).catch(e => {
      console.log(e);
    });

    return result
  }

}

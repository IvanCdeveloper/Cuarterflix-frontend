import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Media } from '../interfaces/media.interface';

@Injectable({
  providedIn: 'root',
})
export class MediaService {
  private http = inject(HttpClient);

  medias = signal<Media[]>([
    {
      id: 1,
      title: 'Peaky Blinders',
      resume: 'Una familia de gánsteres en Birmingham, Inglaterra, a finales del siglo XIX.',
      imageUrl: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp'
    },
    {
      id: 2,
      title: 'The Last of Us',
      resume: 'En un mundo post-apocalíptico, un superviviente debe escoltar a una niña.',
      imageUrl: 'https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp'
    },
    {
      id: 3,
      title: 'Breaking Bad',
      resume: 'Un profesor de química comienza a fabricar metanfetamina para dejar dinero a su familia.',
      imageUrl: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp'
    },
    {
      id: 4,
      title: 'Stranger Things',
      resume: 'Un grupo de niños descubre experimentos secretos del gobierno en su pueblo.',
      imageUrl: 'https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp'
    }
  ]);

  media = signal<Media | null>(null);

  getMedias() {
    return this.medias();
  }
}


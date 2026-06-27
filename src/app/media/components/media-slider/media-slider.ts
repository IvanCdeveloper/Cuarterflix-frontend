import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MediaService } from '../../services/media.service';

@Component({
  selector: 'cx-media-slider',
  imports: [],
  templateUrl: './media-slider.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MediaSlider {


  private mediaService = inject(MediaService);

  medias = this.mediaService.getMedias();
}

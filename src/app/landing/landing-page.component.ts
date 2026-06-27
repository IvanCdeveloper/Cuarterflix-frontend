import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MediaSlider } from '../media/components/media-slider/media-slider';

@Component({
  selector: 'cx-landing-page',
  imports: [MediaSlider],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage { }

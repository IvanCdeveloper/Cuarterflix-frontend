import { ChangeDetectionStrategy, Component, ElementRef, signal, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {


  lupaclick = signal<boolean>(false);

  blurActive = signal<boolean>(false);

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;



  clicklupa(){


    this.lupaclick.update(value => !value);


    if (this.lupaclick()){
      setTimeout(() => {
        this.searchInput.nativeElement.focus();
      }, 100);

    }






  }




}

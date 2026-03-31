import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export enum TitleColor {
  red = 'text-red-500',
  green = 'text-green-500',
  blue = 'text-blue-500',
  purple = 'text-purple-500'
}

@Component({
  selector: 'lib-apx-side-menu',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './apx-side-menu.html',
  styles: ``,
})
export class ApxSideMenu {

  title = input('APX');
  subtitle = input('CORP');
  isAuthenticated = input(false);

  titleColor = input<TitleColor>(TitleColor.purple);

  onSignOut = output();
  onSignIn = output();

}

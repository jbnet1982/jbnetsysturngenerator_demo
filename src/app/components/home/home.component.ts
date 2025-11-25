import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { 
  GridModule, 
  ButtonModule,
  ContainerComponent 
} from "@coreui/angular";
import { IconModule, IconSetService } from '@coreui/icons-angular';
import { cilBank, cilTags, cilMagnifyingGlass } from '@coreui/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    GridModule,
    ButtonModule,
    IconModule,
    RouterModule
  ],
  providers: [IconSetService],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  
  constructor(public iconSet: IconSetService) {
    this.iconSet.icons = { cilBank, cilTags, cilMagnifyingGlass };
  }
}
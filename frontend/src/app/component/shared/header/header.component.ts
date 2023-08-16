import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  cartQuantity: number=0;

  constructor(cartServ:CartService) {
    cartServ.getCartObsetvable().subscribe(n=>
      {this.cartQuantity=n.totalCount}
      )
   }

  ngOnInit(): void {
  }

}

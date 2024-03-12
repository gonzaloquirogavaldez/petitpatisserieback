import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  isLoggedIn: boolean = false;
  userRole:boolean = false;
  cartQuantity: number = 0;
  authSubscription!: Subscription;
  roleSubscription!: Subscription;
  isMenuOpen: boolean = false;

  constructor(cartServ:CartService,private router: Router, private authServ: AuthService) {
    cartServ.getCartObsetvable().subscribe(n=>
      {this.cartQuantity=n.totalCount}
      );
    }

    ngOnInit(): void {
      this.authSubscription = this.authServ.isLoggedIn$.subscribe((isLoggedIn: boolean) => {
        this.isLoggedIn = isLoggedIn;
      });
      this.roleSubscription = this.authServ.userRole$.subscribe((role: boolean) => {
        this.userRole = role; // Actualizar el rol del usuario
      });
    }

    ngOnDestroy(): void {
      this.authSubscription.unsubscribe();
      this.roleSubscription.unsubscribe();
    }
    toggleMenu(): void {
      this.isMenuOpen = !this.isMenuOpen;
    }
    onLogout(): void {
      this.router.navigateByUrl('/');
      this.authServ.logout();
    }

}

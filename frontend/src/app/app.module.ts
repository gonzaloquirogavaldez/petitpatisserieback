import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './component/pages/home/home.component';
import { BannersComponent } from './component/shared/banners/banners.component';
import { CardComponent } from './component/shared/card/card.component';
import { HeaderComponent } from './component/shared/header/header.component';
import { SearchComponent } from './component/shared/search/search.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from './component/shared/footer/footer.component';
import { ConsumptionComponent } from './component/pages/consumption/consumption.component';
import { GiftsComponent } from './component/pages/gifts/gifts.component';
import { BookingsComponent } from './component/pages/bookings/bookings.component';
import { ContactComponent } from './component/pages/contact/contact.component';
import { CartPageComponent } from './component/pages/cart-page/cart-page.component';
import { NonFoundComponent } from './component/shared/non-found/non-found.component';
import { AdminComponent } from './component/pages/admin/admin.component';
import { SingleCardComponent } from './component/shared/single-card/single-card.component';
import { PromotionComponent } from './component/shared/promotion/promotion.component';
import { SelectFilterComponent } from './component/shared/select-filter/select-filter.component';
import { TitleComponent } from './component/shared/title/title.component';
import { MaterialModule } from './material/material/material.module';
import { CarouselModule } from '@marcreichel/angular-carousel';
import { CardPromotionComponent } from './component/shared/card-promotion/card-promotion.component';
import { PopAlertComponent } from './component/shared/pop-alert/pop-alert.component';
import { NewsSectionComponent } from './component/shared/news-section/news-section.component';
import { CartAnimationComponent } from './component/shared/cart-animation/cart-animation.component';
import { LoadingPageComponent } from './component/shared/loading-page/loading-page.component';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { TabsComponent } from './component/shared/tabs/tabs.component';
import { ListCheckComponent } from './component/shared/list-check/list-check.component';
import { AccountComponent } from './component/pages/account/account.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    BannersComponent,
    CardComponent,
    HeaderComponent,
    SearchComponent,
    FooterComponent,
    ConsumptionComponent,
    GiftsComponent,
    BookingsComponent,
    ContactComponent,
    CartPageComponent,
    NonFoundComponent,
    AdminComponent,
    SingleCardComponent,
    PromotionComponent,
    SelectFilterComponent,
    TitleComponent,
    CardPromotionComponent,
    PopAlertComponent,
    NewsSectionComponent,
    CartAnimationComponent,
    LoadingPageComponent,
    TabsComponent,
    ListCheckComponent,
    AccountComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule,
    CarouselModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

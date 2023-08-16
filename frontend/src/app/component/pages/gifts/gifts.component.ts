import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-gifts',
  templateUrl: './gifts.component.html',
  styleUrls: ['./gifts.component.css']
})
export class GiftsComponent implements OnInit {

  constructor(activaredRoute: ActivatedRoute) {
    activaredRoute.params.subscribe((params) => {
      console.log(params);
    })
  }

  ngOnInit(): void {
  }

}

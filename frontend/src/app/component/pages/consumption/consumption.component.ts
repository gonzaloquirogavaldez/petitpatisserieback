import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-consumption',
  templateUrl: './consumption.component.html',
  styleUrls: ['./consumption.component.css']
})
export class ConsumptionComponent implements OnInit {

  constructor(activaredRoute: ActivatedRoute) {
    activaredRoute.params.subscribe((params) => {
      console.log(params);
    })
  }

  ngOnInit(): void {
  }

}

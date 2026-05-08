import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true,
})
export class Products implements OnInit {
  // products!: Array<any>;
  products :any;
  constructor() {}
  ngOnInit() {
    this.products=[
      { id: 1, name: 'Computer', price: 2300, selected: true },
      { id: 2, name: 'Printer', price: 1200, selected: false },
      { id: 3, name: 'Smart Phone', price: 1100, selected: true },
    ];
  }

  handleDelete(product: any) {
    let v=confirm('êtes vous sûre de vouloir supprimer ce produit ?');
    if (v==true){
    this.products=this.products.filter((p:any)  =>p.id != product.id);
    }
  }
}

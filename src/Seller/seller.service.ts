import { Injectable } from '@nestjs/common';

@Injectable()
export class SellerService{

  createSeller(id: number, name: string): object {
    return {
      message: 'Seller Created Successfully',
      id,
      name,
    };
  }
  

}

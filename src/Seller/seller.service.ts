import { Injectable } from '@nestjs/common';

@Injectable()
export class SellerService{

  createSeller(id: number, name: string): object {
    return {
      message: 'Using post routing seller created successfully',
      id : 3 ,
      name : 'Mahin',
    };
  }
  

}

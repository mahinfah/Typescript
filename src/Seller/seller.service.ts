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

  getSeller(): object {
    return {
      message: 'Using get routing seller get successfully',
      id : 1 ,
      name : 'Mahin',
    };
  }
  getSellerByIdAndName(id: number, name: string): object {
    return {
      message: 'Using get routing seller get successfully',
      id : id ,
      name : name,
    };
  }
  
  getSellerByIdAndNameQuery(id: number, name: string): object {
    return {
      message: 'Using get routing seller get successfully',
      id : id ,
      name : name,
    };
  } 

}

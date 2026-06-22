import {Controller , Post, Body, Get, Param, Query} from '@nestjs/common';
import {SellerService} from './seller.service';


@Controller('seller')
export class SellerController {
    constructor(private readonly sellerService: SellerService) {}

   

    @Get('getSeller')
    getSeller():object{
        return this.sellerService.getSeller();
    }
    
    @Get('getseller/:id/getname/:name')
    getSellerByIdAndName(@Param('id') id: number, @Param('name') name: string): object 
    {
        return this.sellerService.getSellerByIdAndName(id, name);
    }

    @Get('getproductid')
    getSellerByIdAndNameQuery(@Query('productid') productid: number, @Query('name') name: string): object
     {

    return this.sellerService.getSellerByIdAndNameQuery(productid, name);


}


 @Post('create')
    createSeller(@Body('id') id: number,
                 @Body('name')name: string,):object{
        return this.sellerService.createSeller(id, name );
    }
    

}
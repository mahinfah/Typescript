import {Controller , Post, Body, Get, Param} from '@nestjs/common';
import {SellerService} from './seller.service';


@Controller('seller')
export class SellerController {
    constructor(private readonly sellerService: SellerService) {}

    @Post('create')
    createSeller(@Body('id') id: number,
                 @Body('name')name: string,):object{
        return this.sellerService.createSeller(id, name );
    }
    

    @Get('getSeller')
    getSeller():object{
        return {
            message: 'Using get routing seller get successfully',
            id : 3 ,
            name : 'Mahin',
        };
    }
    
}

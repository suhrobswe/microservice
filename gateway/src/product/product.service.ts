import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {

 
    private productClient: ClientProxy;


  constructor() {
    this.productClient = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: {
        port: 3003
      }
    });
  }
  create(createProductDto: CreateProductDto) {
    return this.productClient.send('createProduct')
  }

  findAll() {
    return this.productClient.send('findAllProduct', {})
  }

  findOne(id: number) {
    return this.productClient.send('findOneProduct', id)
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return this.productClient.send('updateProduct', {...updateProductDto, id})
  }

  remove(id: number) {
    return this.productClient.send('removeProduct', id)
  }
}

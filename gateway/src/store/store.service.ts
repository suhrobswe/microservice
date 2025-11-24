import { Injectable } from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';

@Injectable()
export class StoreService {

    private storeClient: ClientProxy;


  constructor() {
    this.storeClient = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: {
        port: 3002
      }
    });
  }

  create(createStoreDto: CreateStoreDto) {
        return this.storeClient.send('createStore', createStoreDto);

  }

  findAll() {
        return this.storeClient.send('findAllStore', {});
  }

  findOne(id: number) {
        return this.storeClient.send('FindOneStore', id);
  }

  update(id: number, updateStoreDto: UpdateStoreDto) {
    return this.storeClient.send('updateStore', {...updateStoreDto, id})
  }

  remove(id: number) {
    return this.storeClient.send('removeStore, remove')
  }
}

import { Injectable } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UserService {
  register_service(createUserInput: CreateUserInput) {
    return 'This action adds a new user';
  }

  login_service(createUserInput: CreateUserInput) {
    return `This action removes a # user`;
  }

  remove_accout_service(id: number) {
    return `This action removes a #${id} user`;
  }
}

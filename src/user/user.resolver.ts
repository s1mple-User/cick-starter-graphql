import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UserService } from './user.service';
import { User } from './entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation(() => User)
  register(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.userService.register_service(createUserInput);
  }

  @Mutation(() => User)
  login(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.userService.login_service(createUserInput);
  }

  @Mutation(() => User)
  remove_accout(@Args('id', { type: () => Int }) id: number) {
    return this.userService.remove_accout_service(id);
  }
}

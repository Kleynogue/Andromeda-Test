import { Inject, Injectable } from '@nestjs/common';
import { User } from '../domain/entities/User';
import { UserRepository } from '../domain/repositories/UserRepository';

@Injectable()
export class FindUserByEmailUseCase {
  constructor(
    @Inject('UserRepository') private readonly userRepository: UserRepository,
  ) {}

  async execute(email: string): Promise<Omit<User, 'passwordHash'> | null> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      return null;
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...result } = user;
    return result;
  }
}

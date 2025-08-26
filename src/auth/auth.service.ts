import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from './entities/user.entity';
import { Repository } from 'typeorm';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ){}

    async register(registerDto : RegisterDto){
        const existingUser = await this.usersRepository.findOne({ where: { email: registerDto.email } });
        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }
        const hashedPassword = await this.hashPassword(registerDto.password);

        const newlyCreatedUser = this.usersRepository.create({
            email: registerDto.email,
            name: registerDto.name,
            password: hashedPassword,
            role: UserRole.USER
        })

        const savedUser = await this.usersRepository.save(newlyCreatedUser);

        const { password, ...result } = savedUser;
        return {
            user: result,
            message: 'User registered successfully please login to continue'
        }
    }

    async createAdmin(registerDto : RegisterDto){
        const existingUser = await this.usersRepository.findOne({ where: { email: registerDto.email } });
        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }
        const hashedPassword = await this.hashPassword(registerDto.password);

        const newlyCreatedUser = this.usersRepository.create({
            email: registerDto.email,
            name: registerDto.name,
            password: hashedPassword,
            role: UserRole.ADMIN
        })

        const savedUser = await this.usersRepository.save(newlyCreatedUser);

        const { password, ...result } = savedUser;
        return {
            user: result,
            message: 'ADMIN user created successfully please login to continue'
        }
    }

    private async hashPassword(password: string): Promise<string> {
        const saltRounds = 10;
        return await bcrypt.hash(password, saltRounds);
    }
}

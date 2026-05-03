import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminSeeder implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.seedAdmin();
  }

  private async seedAdmin() {
    const adminExists = await this.userRepository.findOne({
      where: { username: 'admin' },
    });

    if (!adminExists) {
      const admin = this.userRepository.create({
        nombre: 'Administrador',
        username: 'admin',
        password: await bcrypt.hash('admin123', 10),
        role: 'ADMIN',
        phoneNum: '0000000000',
        address: 'Sistema',
      });
      await this.userRepository.save(admin);
      console.log('\x1b[32m%s\x1b[0m', '✓ Usuario ADMIN creado exitosamente en PhotoGallery');
      console.log('\x1b[36m%s\x1b[0m', '  Email: admin');
      console.log('\x1b[36m%s\x1b[0m', '  Contraseña: admin123');
    } else {
      console.log('\x1b[33m%s\x1b[0m', '⚠ Usuario ADMIN ya existe en PhotoGallery');
    }
  }
}
import { Entity, Column, PrimaryGeneratedColumn, BeforeInsert } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Entity('Member')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'Name', type: 'varchar', length: 255 })
  nombre: string;

  @Column({ name: 'Email', type: 'varchar', length: 200, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 255, select: false })
  password: string;

  @Column({ name: 'PhoneNum', type: 'varchar', length: 20, nullable: true })
  phoneNum: string;

  @Column({ name: 'Address', type: 'varchar', length: 255, nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 20, default: 'USER' })
  role: string;

  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}
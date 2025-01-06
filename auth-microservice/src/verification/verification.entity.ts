// entities/verification.entity.ts
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
    JoinColumn,
  } from 'typeorm';
import { User } from 'src/users/user.entity';
import { VerificationType } from './enums/verification-type.enum';
  
  @Entity('verifications')
  export class Verification {
    @PrimaryGeneratedColumn()
    id: number;
  
    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' }) 
    user: User; 
    
    @Column({ name: 'access_key', type: 'text' })
    accessKey: string; 

    @Column({ type: 'enum', enum: VerificationType })
    purpose: VerificationType;
  
    @Column({ name: 'is_active', type: 'boolean', default: true })
    isActive: boolean;
  
    @Column({ name: 'expires_at', type: 'timestamp' })
    expiresAt: Date;
  
    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
  
    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
  }
  
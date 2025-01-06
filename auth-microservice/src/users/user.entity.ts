import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({
    name: 'users',
}) 
export class User  {
  
  @PrimaryGeneratedColumn()
  id: number; 

  @Column({ name: 'first_name' })
  firstName: string; 

  @Column({ name: 'last_name' })
  lastName: string; 

  @Column({ name: 'email', unique: true })
  email: string; 

  @Column({ name: 'document_type' })
  documentType: string; 

  @Column({ name: 'document_number', unique: true })
  documentNumber: string; 

  @Column({ name: 'phone_number' })
  phoneNumber: string;

  @Column({ name: 'email_verified', default: false })
  emailVerified: boolean; 

  @Column({ name: 'document_verified', default: false })
  documentVerified: boolean;

  @Column({ name: 'phone_verified', default: false })
  phoneVerified: boolean; 

  @Column({ name: 'created_at', nullable: true })
  createdAt: Date; 

  @Column({ name: 'updated_at', nullable: true })
  updatedAt: Date; 
}

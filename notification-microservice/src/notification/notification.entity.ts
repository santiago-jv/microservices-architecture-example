import { Entity, PrimaryGeneratedColumn, Column, } from 'typeorm';

@Entity({
    name: 'notifications',
})
export class Notification {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number; 

  @Column({ name: 'ip_address' })
  ipAddress: string;

  @Column({ name: 'user_agent' })
  userAgent: string;

  @Column({ name: 'session_token' })
  sessionToken: string; 

  @Column({ name: 'is_active', default: true })
  isActive: boolean; 

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date; 

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date; 

}

import { IsString, IsEmail, IsNotEmpty, IsOptional } from 'class-validator';
export class UserRegisterRequestDto {
  
  @IsString()
  @IsNotEmpty()
  firstName: string; 
  
  @IsString()
  @IsNotEmpty()
  lastName: string; 
  
  @IsEmail()
  @IsNotEmpty()
  email: string; 

  userAgent?: string; 
  
  @IsString()
  @IsNotEmpty()
  documentType: string; 
  
  @IsString()
  @IsNotEmpty()
  documentNumber: string; 
  
  @IsString()
  @IsNotEmpty()
  phoneNumber: string; 

  @IsOptional()
  @IsString()
  ipAddress?: string;
}

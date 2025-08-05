import { IsNumber, IsPositive, IsString, IsOptional, IsUrl, IsNotEmpty } from "class-validator";
import { Type } from 'class-transformer'; // <-- ¡Importante!

export class CreateProductDto {
    
    @IsString()
    name: string;
    
    @IsString()
    description: string;
    
    @IsNumber()      // <-- Cambiado de @IsInt a @IsNumber
    @IsPositive()
    @Type(() => Number) // <-- Transforma el string a número antes de validar
    precio: number;
    
    @IsNumber()      // <-- Es bueno ser consistente, aunque IsInt funcionaría para stock
    @IsPositive()
    @Type(() => Number)
    stock: number;
    
    @IsUrl()         // <-- @IsUrl es mejor para URLs
    @IsOptional()    // <-- @IsOptional es el decorador correcto para propiedades opcionales
    image?: string; 
  
     @IsString()
     @IsNotEmpty()
    category: string; 

}
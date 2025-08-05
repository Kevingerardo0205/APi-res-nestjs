import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize'; // 1. Importar @InjectModel
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {

  constructor(
    // 2. Usar @InjectModel y el tipo 'typeof Product'
    @InjectModel(Product) 
    private productRepository: typeof Product, // El tipo es el modelo mismo
  ) {} 
  
  // Implementación correcta de create
  async create(createProductDto: CreateProductDto): Promise<Product> {
    // El método .create() de Sequelize crea y guarda la instancia en la BD
    const newProduct =  this.productRepository.create({ ...createProductDto });
    return newProduct;
  }

  // Tu método findAll ya estaba bien, ahora funcionará
  async findAll(): Promise<Product[]> {
    return await this.productRepository.findAll();
  }

  // Implementación correcta de findOne
  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID #${id} not found`);
    }

    return product;
  }

  // Implementación correcta de update
  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id); // Reutilizamos findOne para verificar que exista
    await product.update(updateProductDto); // .update() es un método de instancia en Sequelize
    return product;
  }

  // Implementación correcta de remove
  async remove(id: number): Promise<{ message: string }> {
    const product = await this.findOne(id); // Reutilizamos findOne
    await product.destroy(); // .destroy() elimina la instancia
    return { message: `Product with ID #${id} has been removed` };
  }
}

// 3. Elimina completamente la función "injectRepository" que tenías al final.
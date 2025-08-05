import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { 
    Table, 
    Column, 
    Model, 
    PrimaryKey, 
    AutoIncrement, 
    DataType 
} from "sequelize-typescript";

@Table({
    timestamps: true, // Esto crea y gestiona createdAt y updatedAt
})
export class Product extends Model {
    
    // Añade "declare" para indicar a TypeScript que esta propiedad
    // está sobrescribiendo la de la clase base Model.
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    declare id: number;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name: string;

    @Column(DataType.TEXT)
    description: string;
    
    @Column({
        type: DataType.FLOAT,
        allowNull: false,
    })
    precio: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
        defaultValue: 0,
    })
    stock: number;

    @Column(DataType.STRING)
    @IsString() // <-- Cambiado de @IsUrl() a @IsString()
    @IsOptional()
    image: string;
    
  // ---- ¡AQUÍ ESTÁ LA PROPIEDAD QUE FALTA! ----
    @IsString()
    @IsNotEmpty()
    category: string; 
    
    // NOTA: No necesitas declarar 'createdAt' y 'updatedAt' aquí.
    // La opción `timestamps: true` en @Table le dice a Sequelize
    // que las cree y las gestione por ti. Si las declararas,
    // también tendrías que usar "declare" para ellas.
    // declare createdAt: Date;
    // declare updatedAt: Date;
    // Es más limpio simplemente no ponerlas.
}
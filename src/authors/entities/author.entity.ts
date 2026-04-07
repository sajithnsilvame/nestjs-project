import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('authors')
export class Author {

    @PrimaryGeneratedColumn()
    id!: number;
    
    @Column({ length: 100 })
    first_name!: string;

    @Column({ length: 100 })
    last_name!: string;

    @CreateDateColumn()
    createdAt!: Date;
      
    @UpdateDateColumn()
    updatedAt!: Date;
}

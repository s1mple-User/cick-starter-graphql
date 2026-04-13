import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Card } from 'src/card/entities/card.entity';
import { Transaction } from 'src/transaction/entities/transaction.entity';
import { User } from 'src/user/entities/user.entity';

export type ProjectDocument = HydratedDocument<Project>

@ObjectType()
@Schema({ timestamps: true })
export class Project {
  @Prop()
  @Field(()=>String)
  project_title:string

  @Prop({required:false,default:3000})
  @Field(() => Int)
  amount_money: number;

  @Prop({required:true,default:0})
  @Field(() => Int)
  money_need: number;

  @Field(() => [String])
  @Prop([String])
  tags: string[];

  @Field(() => [User])
  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] })
  user_owner: User[];

  @Field(() => Card)
  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Card' }] })
  card:Card;
  
  @Field(() => [Transaction])
  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Transaction' }] })
  transaction_history:Transaction[]
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
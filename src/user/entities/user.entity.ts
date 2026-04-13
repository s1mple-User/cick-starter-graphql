import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Card, CardSchema } from 'src/card/entities/card.entity';
import { Project, ProjectSchema } from 'src/project/entities/project.entity';
import {  Transaction, TransactionSchema } from 'src/transaction/entities/transaction.entity';


export type UserDocument = HydratedDocument<User>

@ObjectType()
@Schema()
export class User {
  @Field(() => String)
  @Prop({required:true,unique:true})
  user_name:string

  @Field(() => String)
  @Prop({required:false})
  profile_img:string;

  @Field(() => String)
  @Prop({required:true})
  password:string

  @Prop({ type:[TransactionSchema],required:false })
  @Field(() => [Transaction],{ nullable: true})
  transaction:Transaction[];

  @Prop({type:[CardSchema], required:false })
  @Field(() => [Card],{ nullable: true})
  card:Card[];
  
  @Prop({ type: [ProjectSchema],required:false })
  @Field(() => [Project],{ nullable: true})
  project:Project[];

  @Prop({ type: Boolean,required:false,default:false })
  @Field(() => Boolean,{ nullable: true})
  private_mode:boolean

  @Prop({ type: Boolean,required:false,default:false })
  @Field(() => Boolean,{ nullable: true})
  hide_project_balance:boolean
  
  @Prop({ type: Boolean,required:false,default:false })
  @Field(() => Boolean,{ nullable: true})
  mode_olders:boolean
}


export const UserSchema = SchemaFactory.createForClass(User);
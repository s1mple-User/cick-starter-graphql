import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Project } from 'src/project/entities/project.entity';
import { User } from 'src/user/entities/user.entity';


export type TransactionDocument = HydratedDocument<Transaction>

@ObjectType()
@Schema()
export class Transaction {
  @Prop()
  @Field(()=>Number)
  money:number

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] })
  @Field(()=>User)
  sender_id:User

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] })
  @Field(()=>User)
  getter_id:User

  @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project' }] })
  @Field(()=>Project)
  project_id:Project
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
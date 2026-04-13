import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from 'src/user/entities/user.entity';

export type CardDocument = HydratedDocument<Card>

@ObjectType()
@Schema()
export class Card {
    @Prop()
    @Field(()=>Number)
    card_money:number


    @Prop()
    @Field(()=>String)
    card_type:string

    @Prop()
    @Field(()=>String)
    card_number:string

    @Prop({ type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] })
    @Field(()=>User)
    user_id:User
    
}

export const CardSchema = SchemaFactory.createForClass(Card);
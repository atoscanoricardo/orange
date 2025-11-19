
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UsuarioDocument = HydratedDocument<Usuario>;

@Schema()
export class Usuario {
  @Prop()
  id: string;

  @Prop()
  name: number;

  @Prop()
  lastname: string;

  @Prop()
  mail: string;

  @Prop()
  password: string;

  @Prop()
  role: string;

  @Prop()
  registrationdate: string;

  @Prop()
  state: string;

}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);

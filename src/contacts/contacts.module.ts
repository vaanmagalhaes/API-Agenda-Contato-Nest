import { Module } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { AuthGuard } from '../auth/auth.guards';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      secret: 'minha_chave_secreta_super_secreta',
      signOptions: { expiresIn: '1h' },
    })
  ],
  controllers: [ContactsController],
  providers: [ContactsService],
})
export class ContactsModule {}

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact } from './entities/contact.entity';


@Injectable()
export class ContactsService {
  private contacts: Contact[] = [];
  private idCounter = 1;

  create(createContactDto: CreateContactDto) {
    const newContact: Contact = {
      id: this.idCounter++,
      ...createContactDto,
    };
    this.contacts.push(newContact);
    return { message: "Contato criado com sucesso", data: newContact };
  }

  findAll() {
    return this.contacts;
  }

  findOne(id: number) {
    const contact = this.contacts.find(contact => contact.id === id);
    if (!contact) throw new NotFoundException(`Contato #${id} não encontrado`);
    return contact;
  }

  update(id: number, updateContactDto: any) {
    const contact = this.findOne(id);
    const index = this.contacts.indexOf(contact);
    this.contacts[index] = { ...contact, ...updateContactDto };
    return { message: "Contato atualizado com sucesso", data: this.contacts[index] };
  }

  remove(id: number) {
    this.findOne(id);
    this.contacts = this.contacts.filter(contact => contact.id !== id);
    return { message: "Contato removido com sucesso", deleted: true};
  }
}

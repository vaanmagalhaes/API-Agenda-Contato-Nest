import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';

@Injectable()
export class AuthService {
  private users: any[] = [];
  private idCounter = 1;

  constructor(private readonly jwtService: JwtService) {}

  async register(createAuthDto: CreateAuthDto) {
    const { nome, email, senha } = createAuthDto;
    if (!nome || !email || !senha){
      throw new BadRequestException('Nome, email e senha são obrigatórios');
    }

    const userExists = this.users.find( u => u.email === email);
    if (userExists){
      throw new BadRequestException('Usuário já existe');
    }

    const newUser = {
      id : this.idCounter++,
      nome,
      email,
      senha};
      this.users.push(newUser);
      return { message: 'Usuário criado com sucesso.'};
    }

    async login(body: any){
      const {email, senha} = body;
      const user = this.users.find(u => u.email === email && u.senha === senha);
      if (!user){
        throw new UnauthorizedException('Credenciais inválidas');
      }
      const payload = { id: user.id, email: user.email};
      const token = this.jwtService.sign(payload);
      return{
        auth: true,
        token: token,
        user: {nome: user.nome, email: user.email}
      }
    }
    }

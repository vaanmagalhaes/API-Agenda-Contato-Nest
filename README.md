# Agenda de Contatos - NestJS API

Este projeto consiste em uma API REST para gerenciamento de uma agenda de contatos, desenvolvida utilizando o framework NestJS. A aplicação foi estruturada seguindo os padrões arquiteturais de Modules, Controllers e Services nativos do framework, com gerenciamento de dados em memória para validação do MVP.

## Pré-requisitos

Para rodar e testar esta aplicação, você precisará de:
* Node.js instalado (versão 18 ou superior recomendada)
* npm (gerenciador de pacotes do Node)
* Um cliente HTTP para testes (como Postman ou Insomnia)

## Estrutura do Projeto

A lógica da agenda de contatos está centralizada no diretório `src/contacts`, organizada da seguinte forma:
* `entities/contact.entity.ts`: Definição da classe e tipagem do objeto de contato.
* `dto/create-contact.dto.ts`: Objeto de transferência de dados para validação da criação.
* `dto/update-contact.dto.ts`: Objeto de transferência de dados para validação da atualização parcial.
* `contacts.service.ts`: Camada responsável pelas regras de negócio e manipulação dos dados em memória.
* `contacts.controller.ts`: Camada responsável pela exposição dos endpoints HTTP e mapeamento das requisições.

## Instruções de Instalação e Execução

1. Clone o repositório ou baixe os arquivos do projeto para a sua máquina local.
2. Abra o terminal na pasta raiz do projeto e instale as dependências necessárias:
   ```bash
   npm install

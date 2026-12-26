# Desenvolvendo o Dio Bank
desenvolvido por [Nathally Souza](https://github.com/nathyts)

#### Projeto desenvolvido com conceitos básicos de typescript

### Tecnologias
- Typescript

### Como rodar o projeto

1 - Clone o repositório

2 - Instale as dependeências
    
    npm install

3 - Execute o projeto

    npm run dev

#### Desafios
[x] Implementar os métodos de depósito (deposit) e saque (withdraw) na classe DioAccount
  - Os valores dos saldos devem ser alterados, de acordo com o valor informado para depósito
  - Apenas contas com o status true e saldo (balance) maior que o valor solicitado podem fazer saques

[x] Implementar o método de empréstimo (getLoan) na classe CompanyAccount
  - Os valores do saldos deve ser acrescidos, de acordo com o valor informado para empréstimo
  - Apenas contas com o status true podem fazer empréstimo

[x] Criar um novo tipo de conta a partir da DioAccount
  - Esta conta não deve receber novos atributos
  - Esta conta terá um método de depósito, que acresce 10 a mais ao valor informado para depósito. (Ex: Um depósito de 100, será de 110 no final)

[x] Todos os atributos de qualquer conta devem ser privados

[x] Os atributos name e accountNumber não podem ser alterados internamente ou externamente

[x] Criar instancias para cada um dos tipos de conta no app.ts e executar os métodos possíveis.

### Alterações realizadas

- **`class/DioAccount.ts`**
  - Definidos `name` e `accountNumber` como `private readonly` e removido o método `setName`, impedindo alterações internas e externas.
  - Definidos `balance` e `status` como `private`.
  - Implementado `deposit(value: number)` com validação de status e de valor (`> 0`), somando o valor informado ao saldo.
  - Implementado `withdraw(value: number)` com validação de status, de valor (`> 0`) e exigência de `balance > value` para efetuar o saque.
  - Adicionado método `protected addBalance(value: number)` e alterado `validateStatus` para `protected`, permitindo que subclasses operem respeitando o encapsulamento dos atributos privados.
  - `deposit` declarado como método de protótipo para suportar chamadas via `super.deposit(...)` nas subclasses.

- **`class/PeopleAccount.ts`**
  - Alterado o atributo `doc_id` para `private`.

- **`class/CompanyAccount.ts`**
  - Implementado `getLoan(value: number)` com validação de status (`status === true`) e de valor (`> 0`), acrescentando o valor do empréstimo ao saldo via `this.addBalance(value)`.

- **`class/BonusAccount.ts`** *(novo arquivo)*
  - Criada nova classe herdando de `DioAccount`, sem novos atributos.
  - Sobrescrito `deposit(value: number)` validando status e valor (`> 0`) e chamando `super.deposit(value + 10)` (ex.: depósito de `100` credita `110`).

- **`app.ts`**
  - Criadas instâncias de `PeopleAccount`, `CompanyAccount` e `BonusAccount` executando `getName`, `deposit`, `withdraw`, `getLoan` (em `CompanyAccount`) e `getBalance`.

- **`.gitignore`** *(novo arquivo)*
  - Criado para ignorar `node_modules/`, `dist/`, `*.log`, `.DS_Store` e `.env`.

### Validação

Execução com `npm run dev` / `ts-node app.ts`:
- **`PeopleAccount` (`Nath`, conta `10`):** `deposit(100)` → `withdraw(40)` → `withdraw(60)` (`Saldo insuficiente`, pois o saldo deve ser estritamente maior que o saque) → saldo final **`60`**.
- **`CompanyAccount` (`DIO`, conta `20`):** `deposit(200)` → `getLoan(500)` → `withdraw(150)` → saldo final **`550`**.
- **`BonusAccount` (`Bonus`, conta `30`):** `deposit(100)` (creditado **`110`**) → `withdraw(50)` → saldo final **`60`**.

> Observação: o `tsc --noEmit` global sobre `node_modules` reporta erros apenas em `node_modules/@types/node/ffi.d.ts` devido à incompatibilidade entre `typescript` `4.9.5` (definido no `package.json`) e `@types/node@26.6.12` instalado transitivamente. A checagem de tipos isolada dos arquivos do projeto em modo `--strict` passa sem erros.

export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  deposit(value: number): void {
    if (this.validateStatus()) {
      if (value <= 0) {
        console.log('Valor de depósito inválido')
        return
      }
      this.balance += value
      console.log(`Você depositou ${value}`)
    }
  }

  withdraw(value: number): void {
    if (this.validateStatus()) {
      if (value <= 0) {
        console.log('Valor de saque inválido')
        return
      }
      if (this.balance > value) {
        this.balance -= value
        console.log(`Você sacou ${value}`)
      } else {
        console.log('Saldo insuficiente')
      }
    }
  }

  getBalance = (): void => {
    console.log(this.balance)
  }

  protected addBalance(value: number): void {
    this.balance += value
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}

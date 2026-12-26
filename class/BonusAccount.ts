import { DioAccount } from "./DioAccount"

export class BonusAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  deposit(value: number): void {
    if (this.validateStatus()) {
      if (value <= 0) {
        console.log('Valor de depósito inválido')
        return
      }
      super.deposit(value + 10)
    }
  }
}

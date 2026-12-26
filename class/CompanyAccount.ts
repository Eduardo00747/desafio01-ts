import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan(value: number): void {
    if (this.validateStatus()) {
      if (value <= 0) {
        console.log('Valor de empréstimo inválido')
        return
      }
      this.addBalance(value)
      console.log(`Você pegou um empréstimo de ${value}`)
    }
  }
}

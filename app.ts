import { BonusAccount } from "./class/BonusAccount";
import { CompanyAccount } from "./class/CompanyAccount";
import { PeopleAccount } from "./class/PeopleAccount";

const peopleAccount: PeopleAccount = new PeopleAccount(1, "Nath", 10);
console.log(peopleAccount);
console.log(peopleAccount.getName());
peopleAccount.deposit(100);
peopleAccount.withdraw(40);
peopleAccount.withdraw(60);
peopleAccount.getBalance();

const companyAccount: CompanyAccount = new CompanyAccount("DIO", 20);
console.log(companyAccount);
console.log(companyAccount.getName());
companyAccount.deposit(200);
companyAccount.getLoan(500);
companyAccount.withdraw(150);
companyAccount.getBalance();

const bonusAccount: BonusAccount = new BonusAccount("Eduardo", 30);
console.log(bonusAccount);
console.log(bonusAccount.getName());
bonusAccount.deposit(100);
bonusAccount.withdraw(50);
bonusAccount.getBalance();

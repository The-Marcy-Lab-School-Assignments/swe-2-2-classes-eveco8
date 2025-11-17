class Rectangle {
  constructor (length, width) {
    this.length = length
    this.width = width 
  }
  getArea() {
   return this.length * this.width
  }
  getPerimeter() {
    return this.length + this.length + this.width + this.width
  } 
  isSquare() {
    return this.length === this.width ? true : false
  }

}

class Vehicle {
  constructor (type, capacity, color) {
     this.passengers = []
        if (!color) {
      this.color = 'black'
    } else {
      this.color = color
    }
    this.type = type
    this.capacity = capacity
  }
  paint(color) {
    return this.color = color
  }
  addPassenger(passenger) {
    if (this.passengers.length === this.capacity){
      return -1 
    } else {
      this.passengers.push(passenger)
    }
    return this.passengers.length
  }

}

class PasswordManager {
  #password;
  constructor(password) {
    this.#password = password
  }
  checkPassword(attempt) {
    return this.#password === attempt ? true : false
  }
  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#password) {
    this.#password = newPassword
    return true
  } else {
    return false
  }
}
}

class TodoList {
  #toDoList = []
  constructor(title) {
    this.title = title
  }
  addItem(description) {
    this.#toDoList.push(description)
    return this.#toDoList.length
  }
  removeItem(description) {
  const indexItem = this.#toDoList.indexOf(description)
  if(indexItem === -1) {
      return null
    }
  this.#toDoList.splice(indexItem, 1)
  return description 
  }
  getItems() {
    return [...this.#toDoList]
  }
}

class BankAccount {
  #balance;
  static balanceTotal = 0 

  constructor(firstName, lastName, balance) {
    this.firstName = firstName
    this.lastName = lastName

    if(!balance) {
      this.#balance = 0
    } else {
      this.#balance = balance
    }
    BankAccount.balanceTotal += this.#balance  
  }
  showBalance() {
    if(this.#balance % 2 === 0) {
      return `Your balance is $${this.#balance}.00`
    } else {
      return `Your balance is $${this.#balance}`
    }
  }
  deposit(amount) {
    const newBalance = this.#balance += amount 

    BankAccount.balanceTotal += amount

    if(this.#balance % 2 === 0) {
    return `Your balance is $${newBalance}.00`
    } else {
      return `Your balance is $${newBalance}`
    }
  }
  withdraw(amount) {
    if(amount > this.#balance) {
      return `You do not have enough funds.`
    }
    const newBalance = this.#balance -= amount
    BankAccount.balanceTotal -= amount 

    if(this.#balance % 2 === 0) {
    return `Your balance is $${newBalance}.00.`
    } else {
      return `Your balance is $${newBalance}.`
    }
  }

  static getTotalHoldings() {
    return BankAccount.balanceTotal
  }

}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};

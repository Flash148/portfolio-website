---
title: "Console Banking App"
description: "A Java console banking app with separate customer and employee roles, backed by PostgreSQL and MongoDB."
techStack: ["Java 17", "Maven", "PostgreSQL", "MongoDB", "JDBC", "BCrypt"]
github: "https://github.com/Flash148/banking-app"
---

## Overview

A console-based banking application built in Java as my first Revature project. Customers register, open accounts, deposit, withdraw, transfer money, and review their transaction history. Bank employees look up customers, send wire transfers, freeze and unfreeze accounts, and keep notes and activity logs.

The app uses two databases, each for what it does best:

- **PostgreSQL** (via JDBC): the system of record for customers, employees, accounts, balances, and transactions.
- **MongoDB** (via the MongoDB Java Driver): employee-written account notes and activity logs.

## My Role

I built this project with one partner. I owned the customer side of the app: registration and login, account management, deposits, withdrawals, transfers, and transaction history.

## Features

### Customer

- Register with a unique username; passwords are stored as BCrypt hashes
- Log in securely
- Open checking and savings accounts
- View all accounts with their balances and status
- Close an account (only when its balance is $0.00)
- Deposit and withdraw money, with overdrafts rejected
- Transfer between your own accounts or to another customer's account as a single all-or-nothing transaction
- View transaction history, newest first, showing the date, type, amount, and resulting balance
- Filter transaction history by type
- Get a clear message when an account is frozen or closed

### Employee

- Separate employee login; customers can't reach employee features
- Search customers by name or username and view their accounts and history
- Send wire transfers on a customer's behalf, with a required note
- Freeze and unfreeze accounts
- Add account notes and review activity logs

## Testing

Testing was a major focus. Together we wrote over 100 unit tests covering the business rules: overdraft checks, frozen and closed accounts, transfer edge cases, and login validation.

## What I Learned

- **Relational and NoSQL side by side.** This was my first time with PostgreSQL and my first time with any NoSQL database. Using both in one app showed me when structured, relational data fits and when flexible documents do.
- **Separating business logic from data access.** The service layer talks to DAO interfaces instead of to a database directly. That kept the business rules clean and made them easy to unit test without a live database.
- **Transactions in practice.** A transfer has to debit one account and credit another, or do neither. Building that made ACID concrete for me instead of something I'd only read about.
- **Writing tests as I go.** Writing over 100 tests changed how I write code. I now think about edge cases and failure paths up front.

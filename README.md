# Money Moe
An educational app for kids to learn about buying and selling. Guided by Moe, users set up their own store to sell goods while learning important financial and business concepts along the way.

## Overview
The inspiration for this app came after conversations about how little financial education is taught to children in school. I was curious whether an idea like the classic “lemonade stand” could be brought to life through technology to make learning about money more fun, informative, and interactive.

## Features
- Guided store setup with choices managed through parent state
- User limits such as a spending budget
- POS-style component for adding/deleting items and processing sales
- Sales saved to a database

## Tech Stack
- JavaScript / TypeScript
- React
- Node.js / Express
- CSS
- SQLite

## What I Learned
- Managing state through the setup process. Data is only saved to the database at the 'Create Store' stage. This gives users the option to change their mind throughout the process while avoiding unneccesary POST/DELETE requests to the database.
- Styling within a set screen size (tablet, horizontal)
- Creating functions with a specific user in mind. For example, setting prices using arrows in 50¢ increments simplifies the POS experience and makes it easier for kids aged 8–12 to understand.

## Project Status
Stable snapshot with planned improvements

## Future Improvements
- Replace placeholder images with real item images and design a custom avatar for Moe.
- Add a 'close store' function followed by a summary page showing sales insights such as profit, best-sellers, and overall performance.
- Introduce user accounts to allow multiple stores per user.
- Improve UI, including button styling and visual feedback.

## Running the Project Locally
```bash
npm install
npm run dev
```

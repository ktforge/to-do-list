# To-Do List

This is a project from the full-stack section of Codecademy's Full-Stack Engineer path. It's a small to-do list app built with the MVC pattern: a React view, an Express controller, and a PostgreSQL model. You type a task and click Add Todo to save it, and clicking a task deletes it.

There's no live site for this one. It runs locally with PostgreSQL, Express, and React.

## How it's split up

`model/` is the only part that talks to the database. `todo.js` has three functions, `create`, `get`, and `remove`, and each one runs a single SQL query through a `pg` connection pool. The queries use `$1` placeholders, so whatever someone types never runs as SQL.

`controller/index.js` handles the requests. `create` reads the form with formidable, sends back a 400 if the description is missing, and returns the new row with a 201. `read` sends back every to-do, and `removeTodo` deletes one by id.

`routes/todo.js` connects the URLs to the controller:

`POST /api/todo/create` adds a to-do

`GET /api/todos` gets every to-do

`DELETE /api/todo/:id` deletes one

`view/` is the React app. `src/util/index.js` holds the three `fetch` calls, and `App.js` uses them to load the list, add tasks, and delete them. After every add or delete, the view asks the server for the list again, so what's on screen always matches the database.

Codecademy provided the React interface, the Express server file, and the database connection file. I built the model, the controller, the routes, the fetch calls, and the functions in `App.js` that connect the view to everything else.

## What I learned

I built and tested the back end before touching React. Once the model was done, I ran it from a one-line Node script, and the first try crashed with `remove is not defined`. My export listed `remove`, but I hadn't saved the function itself, so the whole file failed to load. After the routes were in, I tested every endpoint with curl before the view existed. `curl -F` sends form data the same way the browser does, which made it a good stand-in.

When I first ran the app, the list stayed blank until I added something. The `useEffect` in `App.js` was still empty, so nothing loaded the to-dos when the page opened. Calling `fetchTodos()` inside it fixed that.

The React dev server crashed on startup with `options.allowedHosts[0] should be a non-empty string`. It's a known Create React App problem when `package.json` has a `proxy`. Setting `DANGEROUSLY_DISABLE_HOST_CHECK=true` in `view/.env` got it running. That's fine for a dev server on my own computer, but it isn't something I'd use on a real server.

After that, the page loaded behind an ESLint overlay full of style errors. The project uses Airbnb's lint rules, which want single quotes, but my editor's Prettier kept switching everything to double quotes every time I saved. I added a `.prettierrc` with `singleQuote: true` and added `eslint-config-prettier` to both ESLint configs, so Prettier handles formatting and ESLint only flags real problems.

Setting up the database had a catch too. `todo.sql` creates the database and the table one after the other, but psql stays connected to the default database, so the table would end up in the wrong place. I created the database first, then connected to it with `-d todo` before creating the table.

## Running it

You'll need [Node.js](https://nodejs.org/) and [PostgreSQL](https://www.postgresql.org/).

Create the database and table:

```bash
psql -U postgres -c "CREATE DATABASE todo;"
psql -U postgres -d todo -c "CREATE TABLE todo (todo_id SERIAL PRIMARY KEY, description VARCHAR(225) NOT NULL);"
```

Copy `.env.example` to `.env` in the root folder and fill in your PostgreSQL password. Then install everything and start the API:

```bash
npm install
npm start
```

In a second terminal, start the React app:

```bash
cd view
npm install
npm start
```

The API runs on port 8000, and the app opens at http://localhost:3000. React's proxy sends the `/api` requests over to Express.

Example response from `GET /api/todos`:

```json
{
  "data": [
    { "todo_id": 2, "description": "Walk Dog" }
  ]
}
```

## Built with

React, Express, Node.js, PostgreSQL (`pg`), and formidable

Built by DeVante Bush

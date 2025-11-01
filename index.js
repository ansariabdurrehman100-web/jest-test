const express = require("express");
const app = express();
const https = require("https");
const port = 3000;

// 2. Function definition
function allTodos() {
  return [
    {
      id: 1,
      name: "Finished writing a blogpost"
    }, 
    {
      id: 2,
      name: "Get pizza for dinner"
    }, 
    {
      id: 3,
      name: "Wake up at 7:30am"
    }
  ];
}

app.get("/", (req, res) => {
  res.send({
    date: new Date(),
    msg: "Greetings!"
  });
});

app.get("/todo", (req, res) => {
  res.send(allTodos()); // FIX: Call the function with ()
});

app.get("/todo/:id", (req, res) => {
  const todoId = parseInt(req.params.id); // FIX: Use parseInt instead of Math.abs
  let todos = allTodos(); // FIX: Call the function with ()
  let todo = todos.find(t => t.id === todoId);
  
  if (!todo) {
    return res.status(404).send({ error: "Todo not found" });
  }
  
  res.send(todo); // FIX: Send the response
});

app.get("/joke", (req, res) => {
  const url = "https://api.chucknorris.io/jokes/random";
  https.get(url, (response) => {
    let data = "";
    response.on('data', (chunk) => {
      data += chunk;
    });
    response.on('end', () => {
      res.send(data);
    });
  }).on('error', (err) => {
    res.status(500).send({ error: "Failed to fetch joke" });
  });
});

// Only start server if not in test environment
if (process.env.NODE_ENV !== 'test') {
  const server = app.listen(port, () => {
    console.log(`Listening on port => ${port}`);
  });
  
  module.exports = server;
} else {
  module.exports = app; // Export just the app for testing
}
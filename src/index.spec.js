const request = require("supertest");
const app = require('../index');

// Increase timeout for API calls
jest.setTimeout(10000);

describe("Test todo methods", () => {
  it('Returns all todos', async () => {
    const response = await request(app).get("/todo");
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(3);
  });

  it('Returns a todo with id:2', async () => {
    const response = await request(app).get("/todo/2");
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Get pizza for dinner");
  });

  it('Returns 404 for non-existent todo', async () => {
    const response = await request(app).get("/todo/999");
    expect(response.status).toBe(404);
  });
});

describe("Test responses from querying an external API", () => {
  it("Should retrieve a random Chuck Norris joke", async () => {
    const response = await request(app).get("/joke");
    expect(response.status).toBe(200);
    const joke = JSON.parse(response.text);
    expect(joke.value).toBeTruthy();
  });

  it("No 2 Chuck Norris jokes will be the same", async () => {
    const response1 = await request(app).get("/joke");
    const response2 = await request(app).get("/joke");
    
    const joke1 = JSON.parse(response1.text);
    const joke2 = JSON.parse(response2.text);
    
    expect(joke1.value).not.toBe(joke2.value);
  });
});

// Close the server after all tests
afterAll(async () => {
  if (app.close) {
    await new Promise(resolve => app.close(resolve));
  }
});
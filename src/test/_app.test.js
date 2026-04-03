const request= require('supertest');
const app= require('../app');

describe('GET /', () => {
    it('should return a 200 OK', async () => {
        const response = await request(app).get('/');//👉 This sends:GET /to your Express app
        expect(response.status).toBe(200);//Verify: Status code is 200
        expect(response.body).toEqual({message: "Hello World"});
    });
});


// created folder test in src and created _app.test.js file
/*
👉 supertest is used to: Send fake HTTP requests to your server (without actually running it)
This code is used to test an API endpoint using Jest and Supertest.
Supertest is used to simulate HTTP requests to the Express application without actually starting the server.
The request(app).get('/') line sends a GET request to the root endpoint of the application.
Jest provides the testing structure using functions like describe and it.
The describe block is used to group related test cases, in this case for the GET / route.
The it block defines a single test case and describes the expected behavior.
The response from the API is stored in the response variable.
The expect function is used to make assertions about the response.
It checks whether the status code is 200, indicating a successful request.
It also checks whether the response body matches the expected JSON object { message: "Hello World" }.
Overall, this test ensures that the API endpoint is working correctly and returning the expected output.
🔥 Short interview line

Jest is used for writing and structuring tests, while Supertest is used to simulate HTTP requests and test API endpoints efficiently.
*/
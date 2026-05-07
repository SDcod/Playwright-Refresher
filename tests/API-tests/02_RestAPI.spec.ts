import test, { expect, request } from "@playwright/test";

test.describe("API test suite", () => {
    test("GET Request", async ({ request }) => {
        let response = await request.get("https://jsonplaceholder.typicode.com/posts")
        expect(response.status()).toBe(200)
        let body = await response.json()
        console.log(body[1].title)
    })

    test("POST Request", async ({ request }) => {
        let payload = {
            "userId": 1,
            "title": "new post by sd qui est esse",
            "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
        }
        let response = await request.post("https://jsonplaceholder.typicode.com/posts", {
            data: payload,
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            }
        })
        expect(response.status()).toBe(201)
        let body = await response.json()
        expect(body.title).toBe(payload.title)
    })

    test('UPDATE request', async ({ request }) => {
        const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
            data: {
                id: 1,
                title: 'Updated Title',
                body: 'Updated Body',
                userId: 1,
            },
        });

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.title).toBe('Updated Title');
    });

    test('PATCH request', async ({ request }) => {
        const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
            data: {
                title: 'Partially Updated',
            },
        });

        expect(response.ok()).toBeTruthy();

        const body = await response.json();

        expect(body.title).toBe('Partially Updated');
    });

    test('DELETE post', async ({ request }) => {
        const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

        expect(response.status()).toBe(200);
    });
})
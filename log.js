import axios from 'axios';

async function Log(stack, level, packageName, message) {
    const requestBody = {
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: packageName.toLowerCase(),
        message: message
    };

    const url = 'http://20.244.56.144/evaluation-service/logs';

    try {
        const response = await axios.post(url, requestBody, {
            headers: {
                'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcml5YW5rYW1la2EwMjVAZ21haWwuY29tIiwiZXhwIjoxNzU0MzgzMjk4LCJpYXQiOjE3NTQzODIzOTgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmYTlkMTQ5Mi0wODYwLTQyOGUtOGQ2Ny05Mjc4NzVjOGFmMzQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtZWthIHByaXlhbmthIiwic3ViIjoiMGQ5MjM1NDgtNGY5My00NzQxLWFhZDItNzljNzdlNGU2YWFmIn0sImVtYWlsIjoicHJpeWFua2FtZWthMDI1QGdtYWlsLmNvbSIsIm5hbWUiOiJtZWthIHByaXlhbmthIiwicm9sbE5vIjoiMjI0ODFhMDVmMCIsImFjY2Vzc0NvZGUiOiJIYkRwcEciLCJjbGllbnRJRCI6IjBkOTIzNTQ4LTRmOTMtNDc0MS1hYWQyLTc5Yzc3ZTRlNmFhZiIsImNsaWVudFNlY3JldCI6IlVhdm5zcEN5UW5NTWphaEQifQ._XxXTN6XgCC-7-ZJAX6RiTpu64PRotV-mWFl0NuU5zc',
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Response:', response.data);
    } catch (error) {
        console.error('❌ API Error:', error.response?.status, error.response?.data);
    }
}

Log("backend", "error", "handler", "received string, expected bool");

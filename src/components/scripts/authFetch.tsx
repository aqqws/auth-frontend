

async function onLoadFetch(): Promise<void> {
    try {
        const response = await fetch('http://localhost:8080/api/user/me', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'x-requested-with': 'internal'
            },
            credentials: 'include',
        });

        if (response.ok) {
            window.location.href = 'http://localhost:3001/dashboard';
        } else if (response.status === 401) {
            const refreshResponse = await fetch('http://localhost:8080/api/auth/refresh', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-requested-with': 'internal'
                },
                credentials: 'include',
                body: JSON.stringify({

                }),
            });

            if (refreshResponse.ok) {
                const meResponse = await fetch('http://localhost:8080/api/user/me', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-requested-with': 'internal'
                    },
                    credentials: 'include',
                });

                if (meResponse.ok) {
                    window.location.href = 'http://localhost:3001/dashboard';
                }
            }
        }
    }
    catch (error) {
        console.log(error)
    }
    }

export { onLoadFetch }
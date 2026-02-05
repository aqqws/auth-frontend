

async function onLoadFetch(): Promise<void> {
    try {
        const response = await fetch('http://localhost:8080/v1/auth/me', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
        });

        if (response.ok) {
            window.location.href = 'dashboard';
        } else if (response.status === 401) {
            const refreshResponse = await fetch('http://localhost:8080/v1/auth/refresh', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({

                }),
            });

            if (refreshResponse.ok) {
                const meResponse = await fetch('http://localhost:8080/v1/auth/me', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                });

                if (meResponse.ok) {
                    window.location.href = 'dashboard';
                }
            }
        }
    }
    catch (error) {
        console.log(error)
    }
    }

export { onLoadFetch }
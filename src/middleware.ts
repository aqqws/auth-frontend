import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest): NextResponse {
    const { pathname } = request.nextUrl;

    // Проверяем, что запрос идёт на API роуты
    if (pathname.startsWith('/api/')) {
        const isInternalRequest = request.headers.get('x-requested-with') === 'internal';
        const acceptHeader = request.headers.get('accept') || '';
        const isBrowserRequest = acceptHeader.includes('text/html');

        if (isBrowserRequest || !isInternalRequest) {
            return NextResponse.redirect('http://localhost:3001/dashboard');
        }
    }

    return NextResponse.next();
}
export const config = {
    matcher: '/api/:path*',
};
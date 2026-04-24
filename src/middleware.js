import { NextResponse } from 'next/server';

export function middleware(request) {
  // Auth is handled client-side via localStorage; middleware just passes through
  return NextResponse.next();
}

export const config = {
  matcher: []
};

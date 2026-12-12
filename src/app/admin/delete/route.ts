import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';


export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.redirect(new URL('/admin', req.url));
  }

  await sql.query('DELETE FROM lessons WHERE id = $1', [parseInt(id)]);
  return NextResponse.redirect(new URL('/admin', req.url));
}

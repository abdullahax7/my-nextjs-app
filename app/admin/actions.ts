'use server'

import { supabaseAdmin } from '../lib/supabaseAdmin';
import { revalidatePath } from 'next/cache';

export async function updateStatusHtml(formData: FormData) {
  const html = formData.get('status_html') as string;

  await supabaseAdmin
    .from('settings')
    .update({ 
      status_html: html || ''
    })
    .neq('id', '00000000-0000-0000-0000-000000000000');

  revalidatePath('/');
  revalidatePath('/status');
  revalidatePath('/admin');
}


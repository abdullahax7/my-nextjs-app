'use server'

import { supabaseAdmin } from '../../../../lib/supabaseAdmin';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function saveBlog(formData: FormData) {
  const isNew = formData.get('isNew') === 'true';
  const originalSlug = formData.get('originalSlug') as string;

  const slug = formData.get('slug') as string;
  const title = formData.get('title') as string;
  const excerpt = formData.get('excerpt') as string;
  const content = formData.get('content') as string;
  const date = formData.get('date') as string;
  const tag = formData.get('tag') as string;
  const youtube_id = formData.get('youtube_id') as string;
  const note_text = formData.get('note_text') as string;
  const featured_image = formData.get('featured_image') as string;
  
  // JSON fields
  const activeProductsJson = formData.get('related_products') as string;
  let related_products = [];
  try {
    const parsed = JSON.parse(activeProductsJson || '[]');
    related_products = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to parse related_products');
  }

  const payload = {
    slug,
    title,
    excerpt,
    content,
    date,
    tag,
    youtube_id: youtube_id || null,
    note_text: note_text || null,
    featured_image: featured_image || null,
    related_products
  };

  if (isNew) {
    const { error: insertError } = await supabaseAdmin.from('blogs').insert([payload]);
    if (insertError) {
      if (insertError.message.includes('featured_image')) {
        console.warn('featured_image column missing, retrying without it');
        const { featured_image, ...payloadWithoutImage } = payload;
        const { error: secondError } = await supabaseAdmin.from('blogs').insert([payloadWithoutImage]);
        if (secondError) throw new Error(secondError.message);
      } else {
        throw new Error(insertError.message);
      }
    }
  } else {
    const { error: updateError } = await supabaseAdmin
      .from('blogs')
      .update(payload)
      .eq('slug', originalSlug);
    
    if (updateError) {
      if (updateError.message.includes('featured_image')) {
        console.warn('featured_image column missing, retrying without it');
        const { featured_image, ...payloadWithoutImage } = payload;
        const { error: secondError } = await supabaseAdmin
          .from('blogs')
          .update(payloadWithoutImage)
          .eq('slug', originalSlug);
        if (secondError) throw new Error(secondError.message);
      } else {
        throw new Error(updateError.message);
      }
    }
  }

  revalidatePath('/admin');
  revalidatePath('/admin/blogs');
  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  // related products paths 
  related_products.forEach((prod: string) => {
    revalidatePath(`/${prod}`);
  });

  redirect('/admin/blogs');
}

export async function deleteBlog(formData: FormData) {
  const slug = formData.get('slug') as string;
  if (!slug) return;

  const { error } = await supabaseAdmin.from('blogs').delete().eq('slug', slug);
  if (error) throw new Error(error.message);

  revalidatePath('/admin/blogs');
  revalidatePath('/blog');
  redirect('/admin/blogs');
}

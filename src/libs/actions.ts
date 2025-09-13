'use server';

import { FormState } from '@/app/user/create/page';
import { FormInput } from '@/components/register-form';
import prisma from './prisma';
import z, { success } from 'zod';
import { simulateLoading } from './utils';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function serverFunction(formData: FormData) {}

export async function clickFunction() {
  console.log('clicked button');
}

export async function createUser(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const username = (formData.get('username') ?? '') as string;
  const age = (formData.get('age') ?? '') as string;
  if (!username) {
    return { data: { username, age }, error: { username: 'user is required' } };
  }
  return { data: { username, age } };
}

const registerFormSchema = z.object({
  name: z.string().min(3, 'Name must have at least 3 characters').trim(),
  point: z.coerce.number().int().min(0)
});

export async function registerUser(input: FormInput) {
  await simulateLoading(5);
  const { success, data, error } = registerFormSchema.safeParse(input);
  if (!success) {
    // throw new Error('Validation failed');
    return { success: false, message: 'Validation failed' };
  }
  await prisma.user.create({ data });
  revalidatePath('/user');
  redirect('/user');
  return { success: true };
}

export async function deleteUser(id: string) {
  // console.log('click');
  await simulateLoading(5);
  await prisma.user.delete({ where: { id } });
  revalidatePath('/user');
}

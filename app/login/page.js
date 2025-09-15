'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });
      if (res.error) {
        setError('Invalid Credentials');
        return;
      }
      router.replace('/dashboard'); // Redirect to dashboard after login
    } catch (error) {
      console.log(error);
    }
  };
  // ... (JSX for the form)
}
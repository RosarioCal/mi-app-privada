'use client'

import { supabase } from '@/lib/supabase'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      alert(error.message)
    } else {
      router.push('/dashboard')
    }
  }

  async function signUp() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Solicitud de registro enviada.')
    }
  }

  async function recuperarPassword() {
    if (!email) {
      alert('Primero escribe tu correo electrónico.')
      return
    }

    const { error } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/reset-password`,
      }
    )

    if (error) {
      alert(error.message)
    } else {
      alert('Te hemos enviado un correo para cambiar tu contraseña.')
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Mi App Privada</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>
        Entrar
      </button>

      <button onClick={signUp} style={{ marginLeft: 10 }}>
        Crear cuenta
      </button>

      <br /><br />

      <button onClick={recuperarPassword}>
        ¿Has olvidado tu contraseña?
      </button>
    </div>
  )
}
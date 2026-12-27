'use client'

import { supabase } from '@/lib/supabase'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ResetPassword() {
  const router = useRouter()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function cambiarPassword() {
    if (password.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({
      password,
    })

    setLoading(false)

    if (error) {
      alert(error.message)
      return
    }

    alert('¡Contraseña actualizada correctamente!')
    router.push('/login')
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Cambiar contraseña</h1>

      <p>Introduce tu nueva contraseña:</p>

      <input
        type="password"
        placeholder="Nueva contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Repite la contraseña"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={cambiarPassword} disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar nueva contraseña'}
      </button>
    </div>
  )
}
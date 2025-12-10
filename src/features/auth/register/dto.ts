export interface UseRegisterInput {
  name: string
  email: string
  password: string
}

export const ValidateUserRegister = (data: Partial<UseRegisterInput>) => {
  const errors: string[] = []

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!data.email) {
    errors.push('Email é obrigatório')
  } else if (!emailRegex.test(data.email)) {
    errors.push('Email inválido')
  }

  if (!data.password) {
    errors.push('Senha é obrigatória')
  } else if (data.password.length < 6) {
    errors.push('A senha deve ter no mínimo 6 caracteres')
  } else if (!/[A-Z]/.test(data.password)) {
    errors.push('A senha deve conter ao menos uma letra maiúscula')
  } else if (!/[a-z]/.test(data.password)) {
    errors.push('A senha deve conter ao menos uma letra minúscula')
  } else if (!/[0-9]/.test(data.password)) {
    errors.push('A senha deve conter ao menos um número')
  } else if (!/[\W_]/.test(data.password)) {
    errors.push('A senha deve conter ao menos um caractere especial')
  }

  if (!data.name || data.name.length < 4) {
    errors.push('O nome é obrigatório e deve ter pelo menos 4 caracteres')
  } else if (data.name.length > 52) {
    errors.push('O nome não pode ser tão longo')
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

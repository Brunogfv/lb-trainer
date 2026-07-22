import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { useRegister } from '@/hooks/useAuth'
import { UserRole } from '@/types'
import { Mail, Lock, User, Phone } from 'lucide-react'

const registerSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo de 6 caracteres'),
  confirmPassword: z.string(),
  phone: z.string().optional(),
  role: z.nativeEnum(UserRole),
  cref: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não conferem',
  path: ['confirmPassword'],
}).refine((data) => {
  if (data.role === UserRole.TRAINER) return !!data.cref && data.cref.length >= 4;
  return true;
}, {
  message: 'CREF é obrigatório para personal trainers',
  path: ['cref'],
})

type RegisterFormData = z.infer<typeof registerSchema>

const roleOptions = [
  { value: UserRole.TRAINER, label: 'Personal Trainer' },
  { value: UserRole.CLIENT, label: 'Aluno' },
]

export function Register() {
  const { mutate: doRegister, isPending } = useRegister()

  const {
    register: formRegister,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: UserRole.TRAINER },
  })

  const selectedRole = watch('role')

  const onSubmit = (data: RegisterFormData) => {
    const { confirmPassword, ...payload } = data
    doRegister(payload)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Criar Conta</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Nome"
          placeholder="Seu nome completo"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.name?.message}
          {...formRegister('name')}
        />

        <Input
          label="Email"
          type="email"
          placeholder="seu@email.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...formRegister('email')}
        />

        <Input
          label="Telefone"
          placeholder="(11) 99999-9999"
          leftIcon={<Phone className="h-4 w-4" />}
          error={errors.phone?.message}
          {...formRegister('phone')}
        />

        <Select
          label="Tipo de conta"
          options={roleOptions}
          error={errors.role?.message}
          {...formRegister('role')}
        />

        {selectedRole === UserRole.TRAINER && (
          <Input
            label="CREF (Registro Profissional)"
            placeholder="Ex: 12345-G/SP"
            error={errors.cref?.message}
            {...formRegister('cref')}
          />
        )}

        <Input
          label="Senha"
          type="password"
          placeholder="Mínimo 6 caracteres"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          {...formRegister('password')}
        />

        <Input
          label="Confirmar Senha"
          type="password"
          placeholder="Repita a senha"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword?.message}
          {...formRegister('confirmPassword')}
        />

        <Button type="submit" className="w-full" isLoading={isPending}>
          Cadastrar
        </Button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-500">
        Já tem conta?{' '}
        <Link to="/login" className="text-accent-500 hover:text-accent-600 font-medium">
          Entrar
        </Link>
      </p>
    </div>
  )
}

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { PageHeader } from '@/components/shared/PageHeader'
import { Avatar } from '@/components/shared/Avatar'
import { useAuthStore } from '@/stores/authStore'
import { Mail, User, Phone } from 'lucide-react'

const profileSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

export function Profile() {
  const user = useAuthStore((state) => state.user)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
  })

  const onSubmit = (data: ProfileFormData) => {
    console.log('Profile update:', data)
  }

  return (
    <div>
      <PageHeader title="Configurações" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardBody className="text-center">
              <Avatar name={user?.name || 'User'} avatarUrl={user?.avatarUrl} size="lg" className="mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900">{user?.name}</h3>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900">Informações Pessoais</h3>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Nome completo"
                  leftIcon={<User className="h-4 w-4" />}
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email"
                  type="email"
                  leftIcon={<Mail className="h-4 w-4" />}
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Telefone"
                  leftIcon={<Phone className="h-4 w-4" />}
                  error={errors.phone?.message}
                  {...register('phone')}
                />

                <div className="pt-4">
                  <Button type="submit">Salvar Alterações</Button>
                </div>
              </form>
            </CardBody>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900">Alterar Senha</h3>
            </CardHeader>
            <CardBody>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <Input
                  label="Senha atual"
                  type="password"
                  placeholder="Sua senha atual"
                />
                <Input
                  label="Nova senha"
                  type="password"
                  placeholder="Nova senha"
                />
                <Input
                  label="Confirmar nova senha"
                  type="password"
                  placeholder="Confirme a nova senha"
                />
                <Button type="submit">Alterar Senha</Button>
              </form>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}

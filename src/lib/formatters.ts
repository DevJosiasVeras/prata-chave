export function formatPrice(amount: number | string) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(amount))
}

export function formatCPFCNPJ(value: string) {
  const v = value.replace(/\D/g, '')
  if (v.length <= 11) {
    return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }
  return v.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5')
}

export function formatPhone(value: string) {
  const v = value.replace(/\D/g, '')
  return v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
}


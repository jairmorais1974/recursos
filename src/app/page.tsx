import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Wallet, TrendingDown, CheckCircle2, CircleDollarSign, ArrowUpRight, ArrowDownRight, History } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { mockSources } from "@/app/lib/mock-data"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Dashboard() {
  const totalAllocated = mockSources.reduce((acc, s) => acc + s.allocatedAmount, 0)
  const totalHomologated = mockSources.reduce((acc, s) => acc + s.homologatedValue, 0)
  const totalSavings = mockSources.reduce((acc, s) => acc + s.savings, 0)
  const totalBalance = mockSources.reduce((acc, s) => acc + s.balance, 0)
  
  const formattedCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-headline text-primary">Painel de Transparência</h1>
        <p className="text-muted-foreground">Visão geral consolidada dos recursos financeiros da SEAP.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-sm bg-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-3 opacity-10 transition-opacity group-hover:opacity-20">
            <Wallet size={80} />
          </div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Total Alocado</CardDescription>
            <CardTitle className="text-2xl font-bold font-headline">{formattedCurrency(totalAllocated)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-[10px] text-primary font-semibold">
              <History className="h-3 w-3" /> Atualizado hoje
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-3 opacity-10 transition-opacity group-hover:opacity-20 text-accent">
            <CircleDollarSign size={80} />
          </div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Homologado</CardDescription>
            <CardTitle className="text-2xl font-bold font-headline">{formattedCurrency(totalHomologated)}</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-bold">
                <span>EXECUÇÃO</span>
                <span>{((totalHomologated / totalAllocated) * 100).toFixed(1)}%</span>
              </div>
              <Progress value={(totalHomologated / totalAllocated) * 100} className="h-1.5 bg-muted" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-3 opacity-10 transition-opacity group-hover:opacity-20 text-emerald-600">
            <TrendingDown size={80} />
          </div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Economia Gerada</CardDescription>
            <CardTitle className="text-2xl font-bold font-headline text-emerald-600">{formattedCurrency(totalSavings)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
              <ArrowDownRight className="h-3 w-3" /> Eficiência em Licitações
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-3 opacity-10 transition-opacity group-hover:opacity-20">
            <Wallet size={80} />
          </div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider text-primary-foreground/80">Saldo Disponível</CardDescription>
            <CardTitle className="text-2xl font-bold font-headline">{formattedCurrency(totalBalance)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-[10px] text-primary-foreground/80 font-bold">
              <CheckCircle2 className="h-3 w-3" /> Recursos Remanescentes
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-headline">Fontes por Categoria</CardTitle>
            <CardDescription>Distribuição dos recursos por tipo de fonte.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-6">
                {['Convênio', 'Fundo a Fundo', 'Tesouro Estadual'].map(type => {
                  const typeTotal = mockSources.filter(s => s.type === type).reduce((acc, s) => acc + s.allocatedAmount, 0)
                  const percentage = (typeTotal / totalAllocated) * 100
                  return (
                    <div key={type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{type}</span>
                        <span className="text-sm font-bold text-muted-foreground">{formattedCurrency(typeTotal)}</span>
                      </div>
                      <Progress value={percentage} className={`h-2 ${type === 'Convênio' ? 'bg-primary/20' : 'bg-accent/20'}`} />
                    </div>
                  )
                })}
             </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-headline">Fontes Recentes</CardTitle>
              <CardDescription>Últimas fontes cadastradas.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/fontes">Ver todas</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockSources.map(source => (
                <div key={source.id} className="flex items-center justify-between group">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold group-hover:text-primary transition-colors cursor-pointer">{source.description}</p>
                    <p className="text-xs text-muted-foreground">{source.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{formattedCurrency(source.allocatedAmount)}</p>
                    <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-600">
                      <ArrowUpRight className="h-3 w-3" /> {source.processesCount} PAEs
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
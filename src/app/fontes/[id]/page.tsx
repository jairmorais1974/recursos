import { mockSources, mockProcesses, mockAuctions } from "@/app/lib/mock-data"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Wallet, Gavel, FileText, CheckCircle2, AlertCircle, ShoppingCart, BrainCircuit, Eye } from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function SourceDetailPage({ params }: { params: { id: string } }) {
  const source = mockSources.find(s => s.id === params.id)
  if (!source) notFound()

  const processes = mockProcesses.filter(p => p.sourceId === source.id)
  const formattedCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white border shadow-sm" asChild>
          <Link href="/fontes"><ArrowLeft className="h-5 w-5" /></Link>
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold font-headline text-primary">{source.description}</h1>
            <Badge variant="outline" className="font-bold border-primary text-primary">{source.type}</Badge>
          </div>
          <p className="text-muted-foreground">Visão detalhada da execução orçamentária da fonte.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-none shadow-sm bg-white border-l-4 border-l-primary">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase">Orçamento Total</CardDescription>
            <CardTitle className="text-2xl font-bold">{formattedCurrency(source.allocatedAmount)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
              <Wallet className="h-3 w-3" /> Valor Total Disponibilizado
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white border-l-4 border-l-emerald-500">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase">Economia Gerada</CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-600">{formattedCurrency(source.savings)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-bold">
              <CheckCircle2 className="h-3 w-3" /> Eficiência Financeira
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white border-l-4 border-l-orange-500">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase">Saldo Remanescente</CardDescription>
            <CardTitle className="text-2xl font-bold text-orange-600">{formattedCurrency(source.balance)}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-orange-600 font-bold">
              <AlertCircle className="h-3 w-3" /> Disponível para Uso
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1 border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-headline">Status da Execução</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
               <div className="flex justify-between text-xs font-bold">
                 <span>HOMOLOGADO</span>
                 <span>{((source.homologatedValue / source.allocatedAmount) * 100).toFixed(1)}%</span>
               </div>
               <Progress value={(source.homologatedValue / source.allocatedAmount) * 100} className="h-3 bg-muted" />
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between text-sm border-b pb-2">
                <span className="text-muted-foreground flex items-center gap-2"><Gavel className="h-4 w-4" /> Valor Estimado</span>
                <span className="font-bold">{formattedCurrency(source.estimatedValue)}</span>
              </div>
              <div className="flex items-center justify-between text-sm border-b pb-2">
                <span className="text-muted-foreground flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Itens Não Comprados</span>
                <span className="font-bold text-destructive">{formattedCurrency(source.unpurchasedItemsValue)}</span>
              </div>
              <div className="flex items-center justify-between text-sm border-b pb-2">
                <span className="text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4" /> Processos Ativos</span>
                <span className="font-bold">{source.processesCount}</span>
              </div>
            </div>

            <Button className="w-full rounded-xl gap-2 mt-4" variant="secondary" asChild>
              <Link href="/analise">
                <BrainCircuit className="h-4 w-4" /> Ver Análise IA Contextual
              </Link>
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-headline">Processos Eletrônicos (PAE)</CardTitle>
                <CardDescription>Fluxo administrativo vinculado à fonte.</CardDescription>
              </div>
              <Button size="sm" variant="outline" className="rounded-xl">Vincular PAE</Button>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Número PAE</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead className="text-center">Itens</TableHead>
                    <TableHead className="text-center">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {processes.map(proc => (
                    <TableRow key={proc.id}>
                      <TableCell className="font-bold text-primary">{proc.paeNumber}</TableCell>
                      <TableCell className="text-xs text-muted-foreground font-medium">{proc.description}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="secondary">{proc.itemCount}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" asChild>
                          <Link href={`/processos/${proc.id}`}>
                            <Eye className="h-4 w-4 text-primary" />
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
               </Table>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-headline">Pregões e Resultados</CardTitle>
                <CardDescription>Licitações geradas a partir dos processos.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pregão</TableHead>
                    <TableHead className="text-right">Estimado</TableHead>
                    <TableHead className="text-right">Homologado</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockAuctions.filter(a => processes.some(p => p.id === a.processId)).map(auc => (
                    <TableRow key={auc.id}>
                      <TableCell className="font-bold">{auc.auctionNumber}</TableCell>
                      <TableCell className="text-right text-xs">{formattedCurrency(auc.estimatedValue)}</TableCell>
                      <TableCell className="text-right text-xs font-bold text-primary">{formattedCurrency(auc.homologatedValue)}</TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-emerald-500">{auc.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
               </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

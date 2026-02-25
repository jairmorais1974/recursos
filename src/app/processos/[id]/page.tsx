"use client"

import * as React from "react"
import { mockProcesses, mockSources, mockAuctions, mockItems } from "@/app/lib/mock-data"
import { notFound, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  ArrowLeft, 
  FileText, 
  Save, 
  Edit3, 
  Gavel, 
  Layers, 
  History,
  AlertCircle,
  Package,
  CheckCircle2,
  XCircle,
  CreditCard
} from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

export default function ProcessDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const unwrappedParams = React.use(params as any) as { id: string }
  const processId = unwrappedParams.id
  
  const initialProcess = mockProcesses.find(p => p.id === processId)
  if (!initialProcess) notFound()

  const source = mockSources.find(s => s.id === initialProcess.sourceId)
  const auctions = mockAuctions.filter(a => a.processId === initialProcess.id)
  const items = mockItems.filter(i => i.processId === initialProcess.id)
  
  const [isEditing, setIsEditing] = React.useState(false)
  const [formData, setFormData] = React.useState({
    paeNumber: initialProcess.paeNumber,
    description: initialProcess.description,
  })

  const handleSave = () => {
    setIsEditing(false)
    toast({
      title: "Processo Atualizado",
      description: `As alterações no PAE ${formData.paeNumber} foram salvas com sucesso.`,
    })
  }

  const formattedCurrency = (val: number | undefined) => {
    if (val === undefined || val === 0) return "-"
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500 max-w-full mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white border shadow-sm" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold font-headline text-primary">
                {isEditing ? "Editando Processo" : `PAE ${initialProcess.paeNumber}`}
              </h1>
              <Badge variant="secondary" className="font-bold">
                {items.length} Itens no TR
              </Badge>
            </div>
            <p className="text-muted-foreground">Gestão detalhada do processo administrativo, itens e execução financeira.</p>
          </div>
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" className="rounded-xl" onClick={() => setIsEditing(false)}>Cancelar</Button>
              <Button className="rounded-xl gap-2 shadow-md" onClick={handleSave}>
                <Save className="h-4 w-4" /> Salvar Alterações
              </Button>
            </>
          ) : (
            <Button className="rounded-xl gap-2 shadow-md bg-accent hover:bg-accent/90" onClick={() => setIsEditing(true)}>
              <Edit3 className="h-4 w-4" /> Editar Processo
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-6">
          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-primary/5 border-b">
              <div className="flex items-center gap-2 text-primary">
                <FileText className="h-5 w-5" />
                <CardTitle className="text-lg">Informações Gerais</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Número do PAE</label>
                  {isEditing ? (
                    <Input 
                      value={formData.paeNumber} 
                      onChange={(e) => setFormData({...formData, paeNumber: e.target.value})}
                      className="rounded-xl font-bold"
                    />
                  ) : (
                    <p className="text-lg font-bold text-primary">{formData.paeNumber}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase">Fonte de Recurso</label>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-primary text-primary">{source?.type}</Badge>
                    <p className="text-sm font-semibold truncate">{source?.description}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-muted-foreground uppercase">Objeto / Descrição</label>
                {isEditing ? (
                  <Textarea 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="rounded-xl min-h-[100px]"
                  />
                ) : (
                  <p className="text-sm text-foreground/80 leading-relaxed bg-muted/30 p-4 rounded-xl border italic">
                    "{formData.description}"
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">Itens do Termo de Referência (TR)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="w-full whitespace-nowrap">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow>
                      <TableHead className="font-bold w-[60px] text-center">Item</TableHead>
                      <TableHead className="font-bold min-w-[200px]">Descrição</TableHead>
                      <TableHead className="font-bold text-center">Qtd</TableHead>
                      <TableHead className="font-bold text-right">Vl. Solic. Und</TableHead>
                      <TableHead className="font-bold text-right">Vl. Est. Und</TableHead>
                      <TableHead className="font-bold text-right">Vl. Est. Total</TableHead>
                      <TableHead className="font-bold">Pregão</TableHead>
                      <TableHead className="font-bold text-right">Vl. Hom. Und</TableHead>
                      <TableHead className="font-bold text-right">Vl. Hom. Total</TableHead>
                      <TableHead className="font-bold">Fornecedor</TableHead>
                      <TableHead className="font-bold">Contrato</TableHead>
                      <TableHead className="font-bold text-center">Pago</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => (
                      <TableRow key={item.id} className="text-xs">
                        <TableCell className="text-center font-bold text-muted-foreground">{item.itemNumber}</TableCell>
                        <TableCell className="font-medium whitespace-normal min-w-[200px]">{item.description}</TableCell>
                        <TableCell className="text-center font-semibold">{item.quantity}</TableCell>
                        <TableCell className="text-right text-muted-foreground">{formattedCurrency(item.budgetUnitValue)}</TableCell>
                        <TableCell className="text-right font-medium">{formattedCurrency(item.estimatedUnitValue)}</TableCell>
                        <TableCell className="text-right font-bold">{formattedCurrency(item.estimatedTotalValue)}</TableCell>
                        <TableCell className="font-medium">{item.auctionNumber || "-"}</TableCell>
                        <TableCell className="text-right text-primary">{formattedCurrency(item.homologatedUnitValue)}</TableCell>
                        <TableCell className="text-right font-bold text-primary">{formattedCurrency(item.homologatedTotalValue)}</TableCell>
                        <TableCell className="max-w-[120px] truncate">{item.supplier || "-"}</TableCell>
                        <TableCell className="font-mono text-[10px]">{item.contractNumber || "-"}</TableCell>
                        <TableCell className="text-center">
                          {item.paymentMade ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" />
                          ) : (
                            <XCircle className="h-4 w-4 text-muted-foreground/30 mx-auto" />
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" /> Resumo Financeiro
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Itens Totais</span>
                <span className="font-bold">{items.length}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Estimado Total</span>
                <span className="font-bold text-primary">{formattedCurrency(items.reduce((acc, i) => acc + i.estimatedTotalValue, 0))}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Homologado</span>
                <span className="font-bold text-emerald-600">{formattedCurrency(items.reduce((acc, i) => acc + (i.homologatedTotalValue || 0), 0))}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Economia</span>
                <span className="font-bold text-emerald-600">
                  {formattedCurrency(items.reduce((acc, i) => acc + (i.estimatedTotalValue - (i.homologatedTotalValue || i.estimatedTotalValue)), 0))}
                </span>
              </div>
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3 mt-4">
                <AlertCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-blue-700 leading-tight">
                  Este processo consome recursos da fonte <strong>{source?.description}</strong>.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" /> Execução
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
               <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                   <span>Itens Homologados</span>
                   <span>{items.filter(i => i.status === 'Homologado').length} / {items.length}</span>
                 </div>
                 <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div 
                    className="h-full bg-emerald-500 transition-all" 
                    style={{ width: `${(items.filter(i => i.status === 'Homologado').length / items.length) * 100}%` }} 
                   />
                 </div>
               </div>
               <div className="space-y-2">
                 <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                   <span>Pagamentos Realizados</span>
                   <span>{items.filter(i => i.paymentMade).length} / {items.length}</span>
                 </div>
                 <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div 
                    className="h-full bg-blue-500 transition-all" 
                    style={{ width: `${(items.filter(i => i.paymentMade).length / items.length) * 100}%` }} 
                   />
                 </div>
               </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <History className="h-5 w-5 text-primary" /> Histórico PAE
              </CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:w-0.5 before:bg-muted">
                 <div className="relative pl-8">
                   <div className="absolute left-0 top-1 h-5 w-5 rounded-full bg-primary border-4 border-white shadow-sm z-10" />
                   <p className="text-xs font-bold">Processo Criado</p>
                   <p className="text-[10px] text-muted-foreground">12/01/2026 - Sistema PAE</p>
                 </div>
                 <div className="relative pl-8">
                   <div className="absolute left-0 top-1 h-5 w-5 rounded-full bg-emerald-500 border-4 border-white shadow-sm z-10" />
                   <p className="text-xs font-bold text-emerald-600">Homologação de Itens</p>
                   <p className="text-[10px] text-muted-foreground">05/02/2026 - CPL</p>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

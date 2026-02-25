"use client"

import * as React from "react"
import { mockProcesses, mockSources, mockAuctions } from "@/app/lib/mock-data"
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
  AlertCircle
} from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"

export default function ProcessDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const processId = React.use(params as any).id
  
  const initialProcess = mockProcesses.find(p => p.id === processId)
  if (!initialProcess) notFound()

  const source = mockSources.find(s => s.id === initialProcess.sourceId)
  const auctions = mockAuctions.filter(a => a.processId === initialProcess.id)
  
  const [isEditing, setIsEditing] = React.useState(false)
  const [formData, setFormData] = React.useState({
    paeNumber: initialProcess.paeNumber,
    description: initialProcess.description,
  })

  const handleSave = () => {
    // Simulando persistência
    setIsEditing(false)
    toast({
      title: "Processo Atualizado",
      description: `As alterações no PAE ${formData.paeNumber} foram salvas com sucesso.`,
    })
  }

  const formattedCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500 max-w-6xl mx-auto">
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
                {initialProcess.itemCount} Itens
              </Badge>
            </div>
            <p className="text-muted-foreground">Gestão detalhada do processo administrativo e seus reflexos.</p>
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

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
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
                    className="rounded-xl min-h-[120px]"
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
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gavel className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Pregões Vinculados</CardTitle>
                </div>
                <Button size="sm" variant="outline" className="rounded-xl">Novo Pregão</Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow>
                    <TableHead className="font-bold">Número</TableHead>
                    <TableHead className="font-bold text-right">Estimado</TableHead>
                    <TableHead className="font-bold text-right">Homologado</TableHead>
                    <TableHead className="font-bold text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auctions.length > 0 ? auctions.map((auc) => (
                    <TableRow key={auc.id}>
                      <TableCell className="font-bold">{auc.auctionNumber}</TableCell>
                      <TableCell className="text-right text-xs">{formattedCurrency(auc.estimatedValue)}</TableCell>
                      <TableCell className="text-right text-xs font-bold text-primary">{formattedCurrency(auc.homologatedValue)}</TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-emerald-500">{auc.status}</Badge>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground italic">
                        Nenhum pregão gerado para este processo ainda.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" /> Resumo do PAE
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Total de Itens</span>
                <span className="font-bold">{initialProcess.itemCount}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Data de Abertura</span>
                <span className="font-bold">12/01/2024</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b pb-2">
                <span className="text-muted-foreground font-medium">Setor Responsável</span>
                <span className="font-bold text-xs">CPL / SEAP</span>
              </div>
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
                <AlertCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-blue-700 leading-tight">
                  Este processo está vinculado à fonte <strong>{source?.description}</strong>. Qualquer alteração de valor impactará o saldo remanescente desta fonte.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <History className="h-5 w-5 text-primary" /> Histórico
              </CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:w-0.5 before:bg-muted">
                 <div className="relative pl-8">
                   <div className="absolute left-0 top-1 h-5 w-5 rounded-full bg-primary border-4 border-white shadow-sm z-10" />
                   <p className="text-xs font-bold">Processo Criado</p>
                   <p className="text-[10px] text-muted-foreground">12/01/2024 - Sistema PAE</p>
                 </div>
                 <div className="relative pl-8">
                   <div className="absolute left-0 top-1 h-5 w-5 rounded-full bg-muted border-4 border-white shadow-sm z-10" />
                   <p className="text-xs font-bold text-muted-foreground">Encaminhado para CPL</p>
                   <p className="text-[10px] text-muted-foreground">15/01/2024 - Protocolo</p>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

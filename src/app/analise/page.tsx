"use client"

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BrainCircuit, Loader2, Sparkles, AlertCircle, FileText, TrendingUp, Info } from "lucide-react"
import { mockSources } from "@/app/lib/mock-data"
import { financialPerformanceInsights } from "@/ai/flows/financial-performance-insights-flow"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"

export default function AnalysisPage() {
  const [selectedSourceId, setSelectedSourceId] = React.useState<string>("")
  const [analysis, setAnalysis] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  const handleAnalyze = async () => {
    if (!selectedSourceId) return
    
    setLoading(true)
    try {
      const source = mockSources.find(s => s.id === selectedSourceId)
      if (!source) return

      const result = await financialPerformanceInsights({
        resourceSourceDescription: source.description,
        resourceAllocated: source.allocatedAmount,
        estimatedValue: source.estimatedValue,
        homologatedValue: source.homologatedValue,
        unpurchasedItemsValue: source.unpurchasedItemsValue,
        savingsFromBidding: source.savings,
        remainingBalance: source.balance,
        processDetails: `Contém ${source.processesCount} processos administrativos vinculados.`
      })

      setAnalysis(result.narrativeSummary)
    } catch (error) {
      console.error("Erro na análise IA:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-headline text-primary">Análise IA Contextual</h1>
        <p className="text-muted-foreground">Inteligência artificial analisando o desempenho financeiro e sugerindo otimizações.</p>
      </div>

      <Card className="border-none shadow-sm overflow-hidden bg-primary/5">
        <CardHeader className="bg-primary text-primary-foreground">
          <div className="flex items-center gap-3">
            <BrainCircuit className="h-6 w-6" />
            <div>
              <CardTitle>Configuração da Análise</CardTitle>
              <CardDescription className="text-primary-foreground/80">Selecione uma fonte para processar os dados financeiros.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-end gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-bold text-primary">Fonte de Recurso</label>
              <Select onValueChange={setSelectedSourceId} value={selectedSourceId}>
                <SelectTrigger className="rounded-xl border-primary/20 bg-white">
                  <SelectValue placeholder="Selecione uma fonte de recurso..." />
                </SelectTrigger>
                <SelectContent>
                  {mockSources.map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.description}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button 
              className="rounded-xl px-8 h-10 gap-2 bg-accent hover:bg-accent/90" 
              onClick={handleAnalyze}
              disabled={loading || !selectedSourceId}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Gerar Insights
            </Button>
          </div>
        </CardContent>
      </Card>

      {analysis && (
        <div className="grid gap-6 animate-in slide-in-from-top-4 duration-700">
           <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardHeader className="border-b bg-muted/30">
              <div className="flex items-center gap-2 text-primary">
                <BrainCircuit className="h-5 w-5" />
                <CardTitle className="text-lg">Relatório Analítico de Desempenho</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="prose prose-blue max-w-none">
                 <div className="flex items-start gap-4 mb-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <Info className="h-5 w-5 text-primary mt-1 shrink-0" />
                    <p className="text-sm text-primary/80 font-medium">
                      Esta análise foi gerada automaticamente considerando os valores alocados, estimados e homologados para identificar eficiências e gargalos nos processos de aquisição.
                    </p>
                 </div>
                 
                 <div className="space-y-6 whitespace-pre-wrap text-foreground/80 leading-relaxed font-medium">
                  {analysis}
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t">
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-emerald-100 bg-emerald-50/50">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                      <div>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase">Economia</p>
                        <p className="text-xs font-bold">Otimização Detectada</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-blue-100 bg-blue-50/50">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-[10px] font-bold text-blue-600 uppercase">Processos</p>
                        <p className="text-xs font-bold">Fluxo Administrativo</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-orange-100 bg-orange-50/50">
                      <AlertCircle className="h-5 w-5 text-orange-600" />
                      <div>
                        <p className="text-[10px] font-bold text-orange-600 uppercase">Saldo</p>
                        <p className="text-xs font-bold">Recurso Remanescente</p>
                      </div>
                    </div>
                 </div>
              </div>
            </CardContent>
          </Card>
          
          <Alert variant="default" className="bg-blue-50 border-blue-200">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertTitle className="text-blue-800 font-bold">Sugestão do Gestor</AlertTitle>
            <AlertDescription className="text-blue-700 text-xs">
              Baseado na análise, recomenda-se verificar a viabilidade de novos pregões para os itens não homologados utilizando o saldo remanescente, ou o remanejamento para outras prioridades da SEAP.
            </AlertDescription>
          </Alert>
        </div>
      )}

      {!analysis && !loading && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-40">
           <BrainCircuit size={80} strokeWidth={1} />
           <p className="font-medium">Aguardando seleção de fonte para análise...</p>
        </div>
      )}
    </div>
  )
}
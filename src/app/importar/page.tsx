import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Database, FileSpreadsheet, Info, CheckCircle2 } from "lucide-react"

export default function ImportPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-headline text-primary">Importação de Dados</h1>
        <p className="text-muted-foreground">Carga inicial e atualizações em lote via arquivos estruturados.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-sm bg-white hover:ring-2 ring-primary/20 transition-all cursor-pointer">
          <CardHeader>
            <div className="bg-primary/10 h-12 w-12 rounded-xl flex items-center justify-center mb-4">
              <FileSpreadsheet className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Planilha de Processos</CardTitle>
            <CardDescription>Importe múltiplos PAEs e itens vinculados de uma só vez.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full rounded-xl gap-2">
              <Upload className="h-4 w-4" /> Selecionar Arquivo
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white hover:ring-2 ring-accent/20 transition-all cursor-pointer">
          <CardHeader>
            <div className="bg-accent/10 h-12 w-12 rounded-xl flex items-center justify-center mb-4">
              <Database className="h-6 w-6 text-accent" />
            </div>
            <CardTitle>Pregões & Contratos</CardTitle>
            <CardDescription>Carga de resultados de licitações e associações de contratos.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full rounded-xl gap-2" variant="secondary">
              <Upload className="h-4 w-4" /> Selecionar Arquivo
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" /> Instruções de Formatação
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
           <p className="text-sm text-muted-foreground">Para garantir a integridade dos dados, certifique-se de que os arquivos sigam o padrão SEAP Transparência:</p>
           <ul className="space-y-2">
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Colunas obrigatórias: ID_FONTE, NUM_PAE, DESC_OBJETO, VALOR_ESTIMADO.
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Formato de arquivo aceito: .CSV ou .XLSX.
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Codificação de caracteres: UTF-8.
              </li>
           </ul>
           <div className="mt-6 p-4 bg-muted/30 rounded-xl border-dashed border-2 flex flex-col items-center justify-center text-center py-12">
             <Upload className="h-10 w-10 text-muted-foreground mb-4 opacity-30" />
             <p className="text-sm font-medium text-muted-foreground">Arraste seus arquivos aqui para iniciar o processamento em lote.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  )
}
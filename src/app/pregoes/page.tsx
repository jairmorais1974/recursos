import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Gavel, TrendingDown, ArrowDownRight, ClipboardCheck, History } from "lucide-react"
import { mockAuctions, mockProcesses } from "@/app/lib/mock-data"

export default function PregoesPage() {
  const formattedCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Pregões & Contratos</h1>
          <p className="text-muted-foreground">Resultados de licitações e contratos homologados.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-4">
           <div className="bg-emerald-500 p-3 rounded-xl">
             <TrendingDown className="h-6 w-6 text-white" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-emerald-700 uppercase">Economia Total</p>
             <p className="text-xl font-bold text-emerald-800">R$ 284.576,50</p>
           </div>
        </div>
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-center gap-4">
           <div className="bg-primary p-3 rounded-xl">
             <ClipboardCheck className="h-6 w-6 text-white" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-blue-700 uppercase">Licitações Concluídas</p>
             <p className="text-xl font-bold text-blue-800">12 Homologadas</p>
           </div>
        </div>
        <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-4">
           <div className="bg-orange-500 p-3 rounded-xl">
             <History className="h-6 w-6 text-white" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-orange-700 uppercase">Itens Pendentes</p>
             <p className="text-xl font-bold text-orange-800">03 Frustrados</p>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold">Pregão</TableHead>
              <TableHead className="font-bold">PAE Vinculado</TableHead>
              <TableHead className="font-bold text-right">Vl. Estimado</TableHead>
              <TableHead className="font-bold text-right">Vl. Homologado</TableHead>
              <TableHead className="font-bold text-right">Economia</TableHead>
              <TableHead className="font-bold text-center">Status</TableHead>
              <TableHead className="font-bold text-center">Contratos</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockAuctions.map((auc) => {
              const proc = mockProcesses.find(p => p.id === auc.processId)
              const savings = auc.estimatedValue - auc.homologatedValue
              return (
                <TableRow key={auc.id} className="hover:bg-primary/5 transition-colors">
                  <TableCell className="font-bold">
                    <div className="flex items-center gap-2">
                      <Gavel className="h-4 w-4 text-primary" />
                      {auc.auctionNumber}
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-medium text-muted-foreground">{proc?.paeNumber}</TableCell>
                  <TableCell className="text-right font-medium">{formattedCurrency(auc.estimatedValue)}</TableCell>
                  <TableCell className="text-right font-bold text-primary">{formattedCurrency(auc.homologatedValue)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1 text-emerald-600 font-bold text-xs">
                      <ArrowDownRight className="h-3 w-3" /> {formattedCurrency(savings)}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-emerald-500 font-bold text-[10px]">{auc.status}</Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className="border-primary text-primary font-bold">{auc.contractsCount}</Badge>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
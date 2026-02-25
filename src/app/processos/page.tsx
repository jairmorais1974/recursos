import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Plus, FileText, Eye } from "lucide-react"
import { mockProcesses, mockSources } from "@/app/lib/mock-data"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function ProcessosPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Processos Administrativos</h1>
          <p className="text-muted-foreground">Gestão de PAEs vinculados às fontes de recurso.</p>
        </div>
        <Button className="rounded-xl shadow-md gap-2">
          <Plus className="h-4 w-4" /> Novo Processo
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-4">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Pesquisar por número do PAE ou descrição..." className="pl-10 rounded-xl" />
        </div>

        <div className="rounded-xl border overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-bold">Número PAE</TableHead>
                <TableHead className="font-bold">Fonte Vinculada</TableHead>
                <TableHead className="font-bold">Objeto / Descrição</TableHead>
                <TableHead className="text-center font-bold">Itens</TableHead>
                <TableHead className="text-center font-bold">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockProcesses.map((proc) => {
                const source = mockSources.find(s => s.id === proc.sourceId)
                return (
                  <TableRow key={proc.id} className="hover:bg-primary/5 transition-colors">
                    <TableCell className="font-bold text-primary">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {proc.paeNumber}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold truncate max-w-[200px]">{source?.description}</span>
                        <span className="text-[10px] text-muted-foreground">{source?.type}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs font-medium text-muted-foreground max-w-xs truncate">
                      {proc.description}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="font-bold">{proc.itemCount} Itens</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="sm" className="rounded-lg gap-1 text-xs text-primary" asChild>
                        <Link href={`/processos/${proc.id}`}>
                          <Eye className="h-3 w-3" /> Detalhes
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

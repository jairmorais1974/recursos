import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Filter, MoreHorizontal, Eye } from "lucide-react"
import { mockSources } from "@/app/lib/mock-data"
import Link from "next/link"

export default function FontesPage() {
  const formattedCurrency = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Fontes de Recurso</h1>
          <p className="text-muted-foreground">Gerenciamento de convênios, fundos e tesouro.</p>
        </div>
        <Button className="rounded-xl shadow-md gap-2">
          <Plus className="h-4 w-4" /> Nova Fonte
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-4">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar por descrição ou número do convênio..." className="pl-10 rounded-xl" />
          </div>
          <Button variant="outline" className="rounded-xl gap-2">
            <Filter className="h-4 w-4" /> Filtros
          </Button>
        </div>

        <div className="rounded-xl border overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-bold">Descrição</TableHead>
                <TableHead className="font-bold">Tipo</TableHead>
                <TableHead className="font-bold text-right">Alocado</TableHead>
                <TableHead className="font-bold text-right">Homologado</TableHead>
                <TableHead className="font-bold text-right">Saldo</TableHead>
                <TableHead className="text-center font-bold">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSources.map((source) => (
                <TableRow key={source.id} className="hover:bg-primary/5 transition-colors">
                  <TableCell className="font-medium max-w-xs truncate">
                    {source.description}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`font-semibold ${source.type === 'Convênio' ? 'border-primary text-primary bg-primary/5' : source.type === 'Fundo a Fundo' ? 'border-accent text-accent bg-accent/5' : 'border-gray-500 text-gray-500'}`}>
                      {source.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-bold">{formattedCurrency(source.allocatedAmount)}</TableCell>
                  <TableCell className="text-right font-semibold text-muted-foreground">{formattedCurrency(source.homologatedValue)}</TableCell>
                  <TableCell className="text-right">
                    <span className="font-bold text-primary">{formattedCurrency(source.balance)}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" asChild>
                        <Link href={`/fontes/${source.id}`}>
                          <Eye className="h-4 w-4 text-primary" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
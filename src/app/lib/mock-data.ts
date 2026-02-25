import { ResourceSource, AdministrativeProcess, Auction, PurchaseItem } from './types';

export const mockSources: ResourceSource[] = [
  {
    id: 'src-1',
    description: 'Convênio Segurança Pará 2024',
    type: 'Convênio',
    allocatedAmount: 1000000,
    estimatedValue: 962518,
    homologatedValue: 771536.75,
    unpurchasedItemsValue: 145000,
    savings: 74576.50,
    balance: 228463.25,
    processesCount: 2
  },
  {
    id: 'src-2',
    description: 'Fundo a Fundo Saúde Penitenciária',
    type: 'Fundo a Fundo',
    allocatedAmount: 500000,
    estimatedValue: 480000,
    homologatedValue: 450000,
    unpurchasedItemsValue: 20000,
    savings: 10000,
    balance: 50000,
    processesCount: 1
  }
];

export const mockProcesses: AdministrativeProcess[] = [
  {
    id: 'pae-1',
    sourceId: 'src-1',
    paeNumber: '2026/457845',
    description: 'Aquisição de equipamentos de informática e escritório',
    itemCount: 4
  },
  {
    id: 'pae-2',
    sourceId: 'src-1',
    paeNumber: '2026/7412584',
    description: 'Aquisição de veículos e equipamentos de segurança',
    itemCount: 4
  }
];

export const mockAuctions: Auction[] = [
  {
    id: 'preg-1',
    processId: 'pae-1',
    auctionNumber: 'PE 90018/2026',
    estimatedValue: 450000,
    homologatedValue: 380000,
    status: 'Homologado',
    contractsCount: 1
  },
  {
    id: 'preg-2',
    processId: 'pae-2',
    auctionNumber: 'PE 90001/2026',
    estimatedValue: 512518,
    homologatedValue: 391536.75,
    status: 'Homologado',
    contractsCount: 1
  }
];

export const mockItems: PurchaseItem[] = [
  // Itens do Processo 2026/457845
  { 
    id: 'item-1', 
    processId: 'pae-1', 
    itemNumber: 1, 
    description: 'Abafador de ouvido', 
    quantity: 85, 
    budgetUnitValue: 3.45, 
    budgetTotalValue: 293.25, 
    estimatedUnitValue: 2.80, 
    estimatedTotalValue: 238.00,
    auctionNumber: 'PE 90018/2026',
    homologatedUnitValue: 2.55,
    homologatedTotalValue: 216.75,
    supplier: 'Empresa Max',
    contractNumber: 'CA 09/2026',
    paymentMade: false,
    status: 'Homologado'
  },
  { 
    id: 'item-2', 
    processId: 'pae-1', 
    itemNumber: 2, 
    description: 'TV Smart 55"', 
    quantity: 40, 
    budgetUnitValue: 2345.00, 
    budgetTotalValue: 93800.00, 
    estimatedUnitValue: 2280.00, 
    estimatedTotalValue: 91200.00,
    auctionNumber: 'PE 90018/2026',
    homologatedUnitValue: 2250.00,
    homologatedTotalValue: 90000.00,
    supplier: 'Empresa Max',
    contractNumber: 'CA 09/2026',
    paymentMade: false,
    status: 'Homologado'
  },
  { 
    id: 'item-3', 
    processId: 'pae-1', 
    itemNumber: 3, 
    description: 'Notebook', 
    quantity: 55, 
    budgetUnitValue: 5000.00, 
    budgetTotalValue: 275000.00, 
    estimatedUnitValue: 5000.00, 
    estimatedTotalValue: 275000.00,
    auctionNumber: 'PE 90018/2026',
    homologatedUnitValue: 4580.00,
    homologatedTotalValue: 251900.00,
    supplier: 'Empresa Max',
    contractNumber: 'CA 09/2026',
    paymentMade: false,
    status: 'Homologado'
  },
  { 
    id: 'item-4', 
    processId: 'pae-1', 
    itemNumber: 4, 
    description: 'Cortador de grama', 
    quantity: 24, 
    budgetUnitValue: 2480.00, 
    budgetTotalValue: 59520.00, 
    estimatedUnitValue: 2370.00, 
    estimatedTotalValue: 56880.00,
    auctionNumber: 'PE 90018/2026',
    homologatedUnitValue: 2180.00,
    homologatedTotalValue: 52320.00,
    supplier: 'Empresa Mitocondria',
    contractNumber: 'CA 11/2026',
    paymentMade: false,
    status: 'Homologado'
  },
  // Itens do Processo 2026/7412584
  { 
    id: 'item-5', 
    processId: 'pae-2', 
    itemNumber: 1, 
    description: 'Veículo utilitário', 
    quantity: 1, 
    budgetUnitValue: 165000.00, 
    budgetTotalValue: 153886.75, 
    estimatedUnitValue: 145000.00, 
    estimatedTotalValue: 145000.00,
    auctionNumber: 'PE 90001/2026',
    paymentMade: false,
    status: 'Não Comprado'
  },
  { 
    id: 'item-6', 
    processId: 'pae-2', 
    itemNumber: 2, 
    description: 'Ventilador 8 pás', 
    quantity: 50, 
    budgetUnitValue: 280.00, 
    budgetTotalValue: 14000.00, 
    estimatedUnitValue: 248.00, 
    estimatedTotalValue: 12400.00,
    auctionNumber: 'PE 90001/2026',
    homologatedUnitValue: 248.00,
    homologatedTotalValue: 12400.00,
    supplier: 'Empresa Mitocondria',
    contractNumber: 'CA 12/2026',
    paymentMade: false,
    status: 'Homologado'
  }
];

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
  },
  {
    id: 'src-3',
    description: 'Recursos Tesouro - Manutenção Predial',
    type: 'Tesouro Estadual',
    allocatedAmount: 2500000,
    estimatedValue: 2400000,
    homologatedValue: 2150000,
    unpurchasedItemsValue: 50000,
    savings: 200000,
    balance: 350000,
    processesCount: 4
  }
];

export const mockProcesses: AdministrativeProcess[] = [
  {
    id: 'pae-1',
    sourceId: 'src-1',
    paeNumber: '2024/0001-SEAP',
    description: 'Aquisição de equipamentos de monitoramento',
    itemCount: 4
  },
  {
    id: 'pae-2',
    sourceId: 'src-1',
    paeNumber: '2024/0002-SEAP',
    description: 'Aquisição de mobiliário administrativo',
    itemCount: 4
  }
];

export const mockAuctions: Auction[] = [
  {
    id: 'preg-1',
    processId: 'pae-1',
    auctionNumber: 'PE 001/2024',
    estimatedValue: 450000,
    homologatedValue: 380000,
    status: 'Homologado',
    contractsCount: 2
  },
  {
    id: 'preg-2',
    processId: 'pae-2',
    auctionNumber: 'PE 002/2024',
    estimatedValue: 512518,
    homologatedValue: 391536.75,
    status: 'Homologado',
    contractsCount: 3
  }
];

export const mockItems: PurchaseItem[] = [
  { id: 'item-1', auctionId: 'preg-2', description: 'Item A', estimatedPrice: 50000, homologatedPrice: 45000, status: 'Homologado' },
  { id: 'item-2', auctionId: 'preg-2', description: 'Item B (Não Comprado)', estimatedPrice: 145000, homologatedPrice: 0, status: 'Não Comprado' },
  { id: 'item-3', auctionId: 'preg-2', description: 'Item C', estimatedPrice: 200000, homologatedPrice: 180000, status: 'Homologado' }
];
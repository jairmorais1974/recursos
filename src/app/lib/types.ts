export type ResourceType = 'Convênio' | 'Fundo a Fundo' | 'Tesouro Estadual';

export interface ResourceSource {
  id: string;
  description: string;
  type: ResourceType;
  allocatedAmount: number;
  estimatedValue: number;
  homologatedValue: number;
  unpurchasedItemsValue: number;
  savings: number;
  balance: number;
  processesCount: number;
}

export interface AdministrativeProcess {
  id: string;
  sourceId: string;
  paeNumber: string;
  description: string;
  itemCount: number;
}

export interface Auction {
  id: string;
  processId: string;
  auctionNumber: string;
  estimatedValue: number;
  homologatedValue: number;
  status: 'Em Andamento' | 'Homologado' | 'Cancelado';
  contractsCount: number;
}

export interface Contract {
  id: string;
  auctionId: string;
  contractNumber: string;
  contractor: string;
  value: number;
}

export interface PurchaseItem {
  id: string;
  processId: string;
  itemNumber: number;
  description: string;
  quantity: number;
  budgetUnitValue: number;
  budgetTotalValue: number;
  estimatedUnitValue: number;
  estimatedTotalValue: number;
  auctionNumber?: string;
  homologatedUnitValue?: number;
  homologatedTotalValue?: number;
  supplier?: string;
  contractNumber?: string;
  paymentMade: boolean;
  status: 'Homologado' | 'Não Comprado' | 'Em Andamento';
}

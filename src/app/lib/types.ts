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
  auctionId: string;
  description: string;
  estimatedPrice: number;
  homologatedPrice: number;
  status: 'Homologado' | 'Não Comprado';
}
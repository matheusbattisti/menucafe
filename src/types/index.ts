export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string;
  categoria: string;
  disponivel: boolean;
}

export interface ItemCarrinho {
  produtoId: string;
  nome: string;
  preco: number;
  quantidade: number;
  observacao: string;
}

export interface Pedido {
  id: string;
  numero: number;
  mesa: number;
  itens: ItemCarrinho[];
  total: number;
  status: "novo" | "preparando" | "pronto";
  criadoEm: string;
  atualizadoEm: string;
}

export interface Config {
  nomeEstabelecimento: string;
  proximoNumeroPedido: number;
}
